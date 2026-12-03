. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# Intel vs AMD Short - retake 3: the AM5 line with the newsletter box closed (its x has no accessible name, so click it where it is drawn)
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W2 { [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c); }
"@
function Hide-Agent {
  Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'hosted-compute-agent|runner|actions' } |
    ForEach-Object { [void][W2]::ShowWindow($_.MainWindowHandle, 0) }
}
function Find-InPage([string]$Pattern) {
  # first button inside the web page (below Edge's own tab and address bars) whose name matches
  try {
    $h = [W]::GetForegroundWindow(); $root = [System.Windows.Automation.AutomationElement]::FromHandle($h)
    $all = $root.FindAll([System.Windows.Automation.TreeScope]::Descendants, [System.Windows.Automation.Condition]::TrueCondition)
    foreach ($el in $all) {
      $nm = $el.Current.Name; if (-not $nm) { continue }
      if ($el.Current.ControlType.ProgrammaticName -ne 'ControlType.Button') { continue }
      if ($nm -notmatch $Pattern) { continue }
      $b = $el.Current.BoundingRectangle
      if ($b.Width -le 0 -or $b.Y -lt 110) { continue }
      return @{ x = [int]$b.X; y = [int]$b.Y; w = [int]$b.Width; h = [int]$b.Height; name = $nm }
    }
  } catch { }
  return $null
}
function Close-Popups {
  # notification prompt, newsletter box, cookie banners: click their own close / dismiss buttons (never Edge's own)
  for ($i = 0; $i -lt 4; $i++) {
    $b = Find-InPage '^(Dismiss|No thanks|No Thanks|Close|close|Close dialog|Close modal|Not now|Maybe later|Accept|Accept all|Accept All|Accept Cookies|Got it|OK)$'
    if (-not $b) { return }
    Write-Host "closing: $($b.name) at $($b.x),$($b.y)"
    $c = Center $b; Click $c[0] $c[1]; Start-Sleep -Seconds 2
  }
}
function Find-Clean([string]$Text, [string]$Label) {
  # find the text, close any pop-up that appeared while scrolling, find it again, then shoot
  [System.Windows.Forms.SendKeys]::SendWait('^f'); Start-Sleep -Milliseconds 800
  [System.Windows.Forms.SendKeys]::SendWait('^a'); Start-Sleep -Milliseconds 200
  [System.Windows.Forms.SendKeys]::SendWait((Esc-Keys $Text)); Start-Sleep -Milliseconds 600
  [System.Windows.Forms.SendKeys]::SendWait('{ENTER}'); Start-Sleep -Milliseconds 1500
  [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Milliseconds 800
  Close-Popups
  Find-Text $Text $Label
}

function Close-Member {
  # the "Become a member" box: click its own x (any control type, left part of the page)
  try {
    $h = [W]::GetForegroundWindow(); $root = [System.Windows.Automation.AutomationElement]::FromHandle($h)
    $all = $root.FindAll([System.Windows.Automation.TreeScope]::Descendants, [System.Windows.Automation.Condition]::TrueCondition)
    foreach ($el in $all) {
      $nm = $el.Current.Name; if (-not $nm) { continue }
      if ($nm -notmatch '^(×|✕|x|X|Close|close|Close modal|Close dialog|Dismiss)$') { continue }
      $b = $el.Current.BoundingRectangle
      if ($b.Width -le 0 -or $b.Y -lt 110 -or $b.X -gt 600) { continue }
      Write-Host "member close: '$nm' $($el.Current.ControlType.ProgrammaticName) at $([int]$b.X),$([int]$b.Y)"
      Click ([int]($b.X + $b.Width / 2)) ([int]($b.Y + $b.Height / 2)); Start-Sleep -Seconds 2; return $true
    }
  } catch { }
  return $false
}

function Is-Red([int]$X, [int]$Y) {
  $bd = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
  $bmp = New-Object System.Drawing.Bitmap $bd.Width, $bd.Height; $gr = [System.Drawing.Graphics]::FromImage($bmp)
  $gr.CopyFromScreen($bd.Location, [System.Drawing.Point]::Empty, $bd.Size)
  $c = $bmp.GetPixel($X, $Y); $gr.Dispose(); $bmp.Dispose()
  Write-Host "pixel $X,$Y = $($c.R),$($c.G),$($c.B)"
  return ($c.R -gt 180 -and $c.G -lt 90 -and $c.B -lt 90)
}
Init-Capture 'cpu05' 1280 720
Set-DarkMode
Hide-Agent
Open-Web 'https://www.tomshardware.com/features/amd-vs-intel-cpus' 16
if (-not (Is-Wall)) {
  [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Milliseconds 800
  Close-Popups
  Find-Clean 'through 2027' 'toms5_a'
  for ($i = 0; $i -lt 3; $i++) {
    if (Is-Red 370 560) { Shot ('toms5_popup' + $i); Click 352 194; Start-Sleep -Seconds 2 } else { break }
  }
  Close-Popups
  Find-Text 'through 2027' 'toms5_am5'
}
Close-Edge
Save-Log
