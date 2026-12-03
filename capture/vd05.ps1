. "$PSScriptRoot/../engine/wincap.ps1"
# Short: multiple virtual desktops - retake with fixed positions (Task View parts have no accessible names on this PC)
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W2 { [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c); }
"@
function RClick([int]$X, [int]$Y) { Move-To $X $Y; [W]::mouse_event(0x0008, 0, 0, 0, [IntPtr]::Zero); Start-Sleep -Milliseconds 60; [W]::mouse_event(0x0010, 0, 0, 0, [IntPtr]::Zero); Start-Sleep -Milliseconds 1000 }
function Drag([int]$X1, [int]$Y1, [int]$X2, [int]$Y2, [string]$MidLabel) {
  Move-To $X1 $Y1; [W]::mouse_event(0x0002, 0, 0, 0, [IntPtr]::Zero); Start-Sleep -Milliseconds 500
  for ($i = 1; $i -le 30; $i++) { Move-To ([int]($X1 + ($X2 - $X1) * $i / 30)) ([int]($Y1 + ($Y2 - $Y1) * $i / 30)); Start-Sleep -Milliseconds 40; if ($i -eq 24 -and $MidLabel) { Shot $MidLabel } }
  Start-Sleep -Milliseconds 500; [W]::mouse_event(0x0004, 0, 0, 0, [IntPtr]::Zero); Start-Sleep -Milliseconds 1500
}
function White-Center([int]$Y) {
  # x centre of the widest bright run on row Y (the white Notepad thumbnail in Task View)
  $b = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
  $bmp = New-Object System.Drawing.Bitmap $b.Width, $b.Height; $g = [System.Drawing.Graphics]::FromImage($bmp); $g.CopyFromScreen($b.Location, [System.Drawing.Point]::Empty, $b.Size)
  $best = 0; $bx = -1; $run = 0
  for ($x = 0; $x -lt $b.Width; $x += 2) { $p = $bmp.GetPixel($x, $Y); if ($p.R -gt 235 -and $p.G -gt 235 -and $p.B -gt 235) { $run += 2; if ($run -gt $best) { $best = $run; $bx = $x - $run / 2 } } else { $run = 0 } }
  $g.Dispose(); $bmp.Dispose(); return @([int]$bx, $best)
}
function Find-Any([string]$Pattern, [string]$Type = '') {
  try {
    $root = [System.Windows.Automation.AutomationElement]::RootElement
    $all = $root.FindAll([System.Windows.Automation.TreeScope]::Descendants, [System.Windows.Automation.Condition]::TrueCondition)
    foreach ($el in $all) {
      $n = $el.Current.Name; if (-not $n) { continue }
      if ($Type -and $el.Current.ControlType.ProgrammaticName -ne "ControlType.$Type") { continue }
      if ($n -match $Pattern) { $b = $el.Current.BoundingRectangle; if ($b.Width -le 0) { continue }; return @{ x = [int]$b.X; y = [int]$b.Y; w = [int]$b.Width; h = [int]$b.Height; name = $n } }
    }
  } catch { }
  return $null
}
$K = @{ D = 0x44; LEFT = 0x25; RIGHT = 0x27; F4 = 0x73 }
Init-Capture 'vd05' 1920 1080
Set-DarkMode
# hide the capture PC's own agent console so it never shows up in Task View
Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'hosted-compute-agent|runner|actions' } | ForEach-Object { [void][W2]::ShowWindow($_.MainWindowHandle, 0); Write-Host "hid $($_.ProcessName) $($_.MainWindowTitle)" }
Start-Process explorer.exe; Start-Sleep -Seconds 4
Start-Process notepad; Start-Sleep -Seconds 3; [System.Windows.Forms.SendKeys]::SendWait('My school notes{ENTER}- maths homework{ENTER}- read chapter 4'); Start-Sleep -Seconds 1
# two tidy windows side by side
$ex = Get-Process explorer | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1
$np = Get-Process notepad | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1
if ($ex) { [void][W]::MoveWindow($ex.MainWindowHandle, 150, 120, 880, 620, $true) }
if ($np) { [void][W]::MoveWindow($np.MainWindowHandle, 1080, 170, 700, 520, $true); [void][W]::SetForegroundWindow($np.MainWindowHandle) }
Start-Sleep -Seconds 1
Key-Combo @($VK.WIN, $VK.TAB); Start-Sleep -Seconds 2
Click 1082 946; Start-Sleep -Seconds 2
Click 885 868; Start-Sleep -Seconds 1; [System.Windows.Forms.SendKeys]::SendWait('^a'); Start-Sleep -Milliseconds 300; [System.Windows.Forms.SendKeys]::SendWait('School{ENTER}'); Start-Sleep -Seconds 1
Shot 'school_made'
# back to Desktop 1 (click its tile), then Task View there shows Notepad + File Explorer
Click 710 946; Start-Sleep -Seconds 2; Shot 'desk1'
Key-Combo @($VK.WIN, $VK.TAB); Start-Sleep -Seconds 2
$w = White-Center 420
Shot 'tv_desk1' @{} ("notepad thumb x=" + $w[0] + " run=" + $w[1])
function Dump-Menu([string]$Tag) {
  $out = @(); try { $root = [System.Windows.Automation.AutomationElement]::RootElement
    $all = $root.FindAll([System.Windows.Automation.TreeScope]::Descendants, (New-Object System.Windows.Automation.PropertyCondition([System.Windows.Automation.AutomationElement]::ControlTypeProperty, [System.Windows.Automation.ControlType]::MenuItem)))
    foreach ($el in $all) { $b = $el.Current.BoundingRectangle; $out += ("{0} | {1},{2},{3},{4}" -f $el.Current.Name, [int]$b.X, [int]$b.Y, [int]$b.Width, [int]$b.Height) } } catch { $out += "ERR $_" }
  $out | Set-Content -Encoding utf8 (Join-Path $script:Out ("menu_" + $Tag + ".txt")) }
function Find-Menu([string]$Pattern) {
  try { $root = [System.Windows.Automation.AutomationElement]::RootElement
    $all = $root.FindAll([System.Windows.Automation.TreeScope]::Descendants, (New-Object System.Windows.Automation.PropertyCondition([System.Windows.Automation.AutomationElement]::ControlTypeProperty, [System.Windows.Automation.ControlType]::MenuItem)))
    foreach ($el in $all) { if ($el.Current.Name -match $Pattern) { $b = $el.Current.BoundingRectangle; if ($b.Width -gt 0) { return @{ x = [int]$b.X; y = [int]$b.Y; w = [int]$b.Width; h = [int]$b.Height; name = $el.Current.Name } } } } } catch { }
  return $null }
if ($w[0] -gt 0) {
  RClick $w[0] 420; Dump-Menu 'win'
  $mv = Find-Menu '^Move to'
  Shot 'ctx_window' @{ mv = $mv } ("move to: " + ($mv | ConvertTo-Json -Compress))
  if ($mv) { $c = Center $mv; Move-To $c[0] $c[1]; Start-Sleep -Seconds 1; Click $c[0] $c[1]; Start-Sleep -Seconds 1; Dump-Menu 'sub'
    $sc = Find-Menu '^School'
    Shot 'ctx_moveto' @{ mv = $mv; sc = $sc } ("school: " + ($sc | ConvertTo-Json -Compress))
    if ($sc) { $c = Center $sc; Move-To $c[0] $c[1]; Start-Sleep -Milliseconds 800; Shot 'ctx_school_hover' @{ sc = $sc }; Click $c[0] $c[1]; Start-Sleep -Seconds 2; Shot 'after_move' } }
  else { [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Milliseconds 800
    # slow drag fallback
    Move-To $w[0] 420; [W]::mouse_event(0x0002, 0, 0, 0, [IntPtr]::Zero); Start-Sleep -Milliseconds 700
    for ($i = 1; $i -le 10; $i++) { Move-To ($w[0] + $i) (420 + 2 * $i); Start-Sleep -Milliseconds 60 }
    for ($i = 1; $i -le 40; $i++) { Move-To ([int]($w[0] + 10 + (950 - $w[0]) * $i / 40)) ([int](440 + (946 - 440) * $i / 40)); Start-Sleep -Milliseconds 50; if ($i -eq 32) { Shot 'dragging' } }
    Start-Sleep -Milliseconds 800; [W]::mouse_event(0x0004, 0, 0, 0, [IntPtr]::Zero); Start-Sleep -Seconds 2; Shot 'after_move' }
}
Move-To 960 946; Start-Sleep -Seconds 1; Shot 'hover_school'
[System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Seconds 1; Shot 'desk1_without_np'
Key-Combo @($VK.WIN, $VK.CTRL, $K.RIGHT); Start-Sleep -Seconds 2; Shot 'on_school'
Key-Combo @($VK.WIN, $VK.CTRL, $K.LEFT); Start-Sleep -Seconds 2; Shot 'back_desk1'
Key-Combo @($VK.WIN, $VK.CTRL, $K.RIGHT); Start-Sleep -Seconds 2
Key-Combo @($VK.WIN, $VK.TAB); Start-Sleep -Seconds 2; Shot 'tv_on_school'
[System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Seconds 1
Key-Combo @($VK.WIN, $VK.CTRL, $K.F4); Start-Sleep -Seconds 2; Shot 'closed_school'
Key-Combo @($VK.WIN, $VK.TAB); Start-Sleep -Seconds 2; Shot 'tv_final'
[System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Seconds 1
Save-Log
