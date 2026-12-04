. "$PSScriptRoot/../engine/wincap.ps1"
# Short: create a new partition without any software - Disk Management (Windows + X), Shrink Volume on C:,
# New Simple Volume wizard, the new drive in This PC. Real steps on the capture PC.
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W2 { [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c); }
"@
function Hide-Agent {
  Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'hosted-compute-agent|runner|actions' } |
    ForEach-Object { [void][W2]::ShowWindow($_.MainWindowHandle, 0); Write-Host "hid $($_.ProcessName)" }
}
function RClick([int]$X, [int]$Y) { Move-To $X $Y; [W]::mouse_event(0x0008, 0, 0, 0, [IntPtr]::Zero); Start-Sleep -Milliseconds 60; [W]::mouse_event(0x0010, 0, 0, 0, [IntPtr]::Zero); Start-Sleep -Milliseconds 1200 }
function Wait-For([string]$Pattern, [int]$Secs = 120) {
  for ($i = 0; $i -lt $Secs; $i += 2) { $r = Find-RectLike $Pattern; if ($r) { return $r }; if ($i % 20 -eq 0) { $r = Find-Anywhere $Pattern; if ($r) { return $r } }; Start-Sleep -Seconds 2 }
  return $null
}
function Find-Black {
  # the black header bar Disk Management draws over unallocated space (lower, graphical pane)
  $bd = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
  $bmp = New-Object System.Drawing.Bitmap $bd.Width, $bd.Height; $gr = [System.Drawing.Graphics]::FromImage($bmp)
  $gr.CopyFromScreen($bd.Location, [System.Drawing.Point]::Empty, $bd.Size)
  $best = $null
  for ($y = [int]($bd.Height * 0.40); $y -lt $bd.Height - 60; $y += 2) {
    $run = 0; $x0 = 0
    for ($x = 150; $x -lt $bd.Width - 10; $x += 2) {
      $c = $bmp.GetPixel($x, $y)
      if ($c.R -lt 25 -and $c.G -lt 25 -and $c.B -lt 25) { if ($run -eq 0) { $x0 = $x }; $run += 2 } else {
        if ($run -ge 60 -and (-not $best -or $run -gt $best.w)) { $best = @{ x = $x0; y = $y; w = $run } }
        $run = 0 }
    }
    if ($run -ge 60 -and (-not $best -or $run -gt $best.w)) { $best = @{ x = $x0; y = $y; w = $run } }
    if ($best) { break }
  }
  $gr.Dispose(); $bmp.Dispose()
  return $best
}
function Click-Btn([string]$Pattern) {
  $b = Find-RectLike $Pattern 'Button'
  if (-not $b) { $b = Find-Anywhere $Pattern }
  if ($b) { $c = Center $b; Click $c[0] $c[1]; Start-Sleep -Seconds 2 } else { Write-Host "no button $Pattern" }
  return $b
}


Add-Type @"
using System; using System.Runtime.InteropServices;
public class W3 { [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h); }
"@
function Find-Menu([string]$Pattern) {
  # popup menus are top-level windows: search only those (fast), never the whole desktop tree
  try {
    $root = [System.Windows.Automation.AutomationElement]::RootElement
    $kids = $root.FindAll([System.Windows.Automation.TreeScope]::Children, [System.Windows.Automation.Condition]::TrueCondition)
    foreach ($k in $kids) {
      $ct = $k.Current.ControlType.ProgrammaticName
      if ($k.Current.ClassName -ne '#32768' -and $ct -ne 'ControlType.Menu') { continue }
      $all = $k.FindAll([System.Windows.Automation.TreeScope]::Descendants, [System.Windows.Automation.Condition]::TrueCondition)
      foreach ($el in $all) {
        $nm = $el.Current.Name
        if ($nm -and $nm -match $Pattern) { $b = $el.Current.BoundingRectangle; if ($b.Width -gt 0) { return @{ x = [int]$b.X; y = [int]$b.Y; w = [int]$b.Width; h = [int]$b.Height; name = $nm } } }
      }
    }
  } catch { }
  return $null
}
function Focus-Mmc {
  $p = Get-Process mmc -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1
  if ($p) { [void][W3]::SetForegroundWindow($p.MainWindowHandle); Start-Sleep -Milliseconds 800 }
}
function Select-Row([string]$Pattern) {
  try {
    $h = [W]::GetForegroundWindow(); $root = [System.Windows.Automation.AutomationElement]::FromHandle($h)
    $all = $root.FindAll([System.Windows.Automation.TreeScope]::Descendants, [System.Windows.Automation.Condition]::TrueCondition)
    foreach ($el in $all) {
      if ($el.Current.ControlType.ProgrammaticName -ne 'ControlType.DataItem') { continue }
      if ($el.Current.Name -notmatch $Pattern) { continue }
      try { $el.GetCurrentPattern([System.Windows.Automation.SelectionItemPattern]::Pattern).Select() } catch { Write-Host "select failed: $_" }
      try { $el.SetFocus() } catch { }
      $b = $el.Current.BoundingRectangle
      return @{ x = [int]$b.X; y = [int]$b.Y; w = [int]$b.Width; h = [int]$b.Height; name = $el.Current.Name }
    }
  } catch { }
  return $null
}
function Edit-Values {
  # every edit box in the foreground dialog with its current value (for the shrink amounts)
  $out = @()
  try {
    $h = [W]::GetForegroundWindow(); $root = [System.Windows.Automation.AutomationElement]::FromHandle($h)
    $all = $root.FindAll([System.Windows.Automation.TreeScope]::Descendants, [System.Windows.Automation.Condition]::TrueCondition)
    foreach ($el in $all) {
      if ($el.Current.ControlType.ProgrammaticName -ne 'ControlType.Edit') { continue }
      $v = ''; try { $v = $el.GetCurrentPattern([System.Windows.Automation.ValuePattern]::Pattern).Current.Value } catch { }
      $b = $el.Current.BoundingRectangle
      $out += @{ name = $el.Current.Name; value = $v; x = [int]$b.X; y = [int]$b.Y; w = [int]$b.Width; h = [int]$b.Height }
    }
  } catch { }
  return $out
}

Init-Capture 'part02' 1280 720
Set-DarkMode
Hide-Agent
Shot 'desk'

# 1) Windows + X > Disk Management
Key-Combo @($VK.WIN, $VK.X); Start-Sleep -Seconds 2
$dm = Find-Menu '^Disk Management$'
if (-not $dm) { $dm = @{ x = 380; y = 304; w = 186; h = 22; name = 'Disk Management (fixed)' } }
Shot 'winx' @{ dm = $dm } ("dm: " + ($dm | ConvertTo-Json -Compress))
$c = Center $dm; Move-To $c[0] $c[1]; Start-Sleep -Milliseconds 700; Shot 'winx_hover' @{ dm = $dm }; Click $c[0] $c[1]
Start-Sleep -Seconds 6
if (-not (Get-Process mmc -ErrorAction SilentlyContinue)) { Write-Host 'menu click missed - opening diskmgmt.msc'; [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Process 'diskmgmt.msc' }
Start-Sleep -Seconds 8
Hide-Agent
Focus-Mmc
Key-Combo @($VK.WIN, 0x26); Start-Sleep -Seconds 3
Focus-Mmc
Dump-Names 'dm_open'
Shot 'dm_open'

# 2) right-click C: > Shrink Volume
$cv = Select-Row '\(C:\)'
Shot 'dm_c' @{ c = $cv } ("c: " + ($cv | ConvertTo-Json -Compress))
if ($cv) { $c = Center $cv; Click $c[0] $c[1]; Start-Sleep -Milliseconds 800; RClick $c[0] $c[1] }
$sh = Find-Menu '^Shrink Volume'
if (-not $sh) { Write-Host 'no menu after right-click - Shift+F10'; [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Focus-Mmc; Select-Row '\(C:\)' | Out-Null; [System.Windows.Forms.SendKeys]::SendWait('+{F10}'); Start-Sleep -Seconds 1; $sh = Find-Menu '^Shrink Volume' }
Shot 'ctx_c' @{ shrink = $sh } ("shrink: " + ($sh | ConvertTo-Json -Compress))
if ($sh) { $c = Center $sh; Move-To $c[0] $c[1]; Start-Sleep -Milliseconds 600; Shot 'ctx_c_hover' @{ shrink = $sh }; Click $c[0] $c[1] }
Start-Sleep -Seconds 2
Shot 'querying'
$amt = Wait-For 'Enter the amount of space to shrink' 240
Start-Sleep -Seconds 2
Dump-Names 'shrink_dlg'
$ev = Edit-Values
Write-Host ("edits: " + ($ev | ConvertTo-Json -Compress))
Shot 'shrink_dlg' @{ amt = $amt } ("edits: " + ($ev | ConvertTo-Json -Compress))
$want = 10240
$avail = ($ev | Where-Object { $_.name -match 'available shrink' } | Select-Object -First 1)
if ($avail -and $avail.value -match '^\d+$' -and [int]$avail.value -lt 11264) { $want = [int]$avail.value - 1024 }
$ed = $ev | Where-Object { $_.name -match 'amount of space to shrink' } | Select-Object -First 1
if ($ed) {
  $c = Center $ed; Click $c[0] $c[1]; Start-Sleep -Milliseconds 400
  [System.Windows.Forms.SendKeys]::SendWait('^a'); Start-Sleep -Milliseconds 300
  [System.Windows.Forms.SendKeys]::SendWait([string]$want); Start-Sleep -Milliseconds 400
  [System.Windows.Forms.SendKeys]::SendWait('{TAB}'); Start-Sleep -Milliseconds 800
}
Write-Host "shrink by $want MB"
$sb = Find-RectLike '^Shrink$' 'Button'
Shot 'shrink_typed' @{ edit = $ed; btn = $sb } ("want: $want " + ((Edit-Values) | ConvertTo-Json -Compress))
if ($sb) { $c = Center $sb; Move-To $c[0] $c[1]; Start-Sleep -Milliseconds 500; Click $c[0] $c[1] }
Start-Sleep -Seconds 20
Focus-Mmc
Shot 'dm_unalloc'

# 3) right-click the unallocated space > New Simple Volume
$bk = Find-Black
Write-Host ("black bar: " + ($bk | ConvertTo-Json -Compress))
if ($bk) {
  $ux = [int]($bk.x + $bk.w / 2); $uy = [int]($bk.y + 30)
  Shot 'dm_unalloc2' @{ un = @{ x = $bk.x; y = $bk.y - 4; w = $bk.w; h = 60 } } ("unalloc at $ux,$uy")
  Focus-Mmc
  Click $ux $uy; Start-Sleep -Milliseconds 800; RClick $ux $uy
  $nv = Find-Menu '^New Simple Volume'
  Shot 'ctx_un' @{ nsv = $nv } ("nsv: " + ($nv | ConvertTo-Json -Compress))
  if ($nv) { $c = Center $nv; Move-To $c[0] $c[1]; Start-Sleep -Milliseconds 600; Shot 'ctx_un_hover' @{ nsv = $nv }; Click $c[0] $c[1] }
  Start-Sleep -Seconds 4
  # 4) the wizard: Next, size, letter, format + name, Finish
  Dump-Names 'wiz1'; Shot 'wiz1'
  Click-Btn '^Next' | Out-Null; Start-Sleep -Seconds 2
  Dump-Names 'wiz2'; Shot 'wiz2'
  Click-Btn '^Next' | Out-Null; Start-Sleep -Seconds 2
  Dump-Names 'wiz3'; Shot 'wiz3'
  Click-Btn '^Next' | Out-Null; Start-Sleep -Seconds 2
  Dump-Names 'wiz4'; Shot 'wiz4'
  $lb = Find-RectLike 'Volume label' 'Edit'
  if ($lb) { $c = Center $lb; Click $c[0] $c[1]; Start-Sleep -Milliseconds 300; [System.Windows.Forms.SendKeys]::SendWait('^a'); Start-Sleep -Milliseconds 200; [System.Windows.Forms.SendKeys]::SendWait('My Files'); Start-Sleep -Milliseconds 600 }
  Shot 'wiz4_named' @{ label = $lb }
  Click-Btn '^Next' | Out-Null; Start-Sleep -Seconds 2
  Dump-Names 'wiz5'; Shot 'wiz5'
  $fn = Click-Btn '^Finish$'
  Start-Sleep -Seconds 20
  Hide-Agent
  Shot 'dm_done'
  Dump-Names 'dm_done'
  $mf = Find-RectLike 'My Files'
  Shot 'dm_done2' @{ mf = $mf } ("myfiles: " + ($mf | ConvertTo-Json -Compress))
}
# 5) the new drive in File Explorer > This PC
Get-Process mmc -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2
Start-Process explorer.exe 'shell:MyComputerFolder'; Start-Sleep -Seconds 6
Key-Combo @($VK.WIN, 0x26); Start-Sleep -Seconds 2
Hide-Agent
Dump-Names 'thispc'
$mf2 = Find-RectLike 'My Files'
Shot 'thispc' @{ mf = $mf2 } ("myfiles: " + ($mf2 | ConvertTo-Json -Compress))
Save-Log
