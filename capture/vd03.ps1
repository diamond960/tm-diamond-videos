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
Init-Capture 'vd03' 1920 1080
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
$tv = Find-Any '^Task [Vv]iew' 'Button'
Shot 'desk' @{ tv = $tv } ("taskview button: " + ($tv | ConvertTo-Json -Compress))
# 1) open Task View: click its taskbar button (and the Windows + Tab shortcut)
if ($tv) { $c = Center $tv; Move-To $c[0] $c[1]; Start-Sleep -Milliseconds 900; Shot 'tv_btn_hover' @{ tv = $tv }; Click $c[0] $c[1]; Start-Sleep -Seconds 2; Shot 'tv_open_click'; [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Seconds 1 }
Key-Combo @($VK.WIN, $VK.TAB); Start-Sleep -Seconds 2; Shot 'tv_open'
# 2) New desktop (1 desktop: the New desktop tile sits right of Desktop 1)
Move-To 1082 946; Start-Sleep -Milliseconds 900; Shot 'tv_hover_new' @{ nd = @{ x = 973; y = 886; w = 219; h = 121 } }
Click 1082 946; Start-Sleep -Seconds 2; Shot 'tv_two'
# 3) rename Desktop 2 by clicking its name, then show the right-click menu
Click 885 868; Start-Sleep -Seconds 1; Shot 'rename_click'
[System.Windows.Forms.SendKeys]::SendWait('^a'); Start-Sleep -Milliseconds 300; [System.Windows.Forms.SendKeys]::SendWait('School'); Start-Sleep -Milliseconds 700; Shot 'rename_typed'
[System.Windows.Forms.SendKeys]::SendWait('{ENTER}'); Start-Sleep -Seconds 1; Shot 'renamed'
RClick 960 946; Shot 'ctx_desktop'
[System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Milliseconds 800
# 4) move Notepad to the School desktop: drag its thumbnail onto the School tile
$w = White-Center 420; Write-Host "notepad thumb x=$($w[0]) width=$($w[1])"
Shot 'before_drag' @{ np = @{ x = $w[0] - 150; y = 300; w = 300; h = 250 } } ("notepad thumb x=" + $w[0] + " run=" + $w[1])
if ($w[0] -gt 0) { Drag $w[0] 420 960 946 'dragging'; Shot 'after_drag'; Move-To 960 946; Start-Sleep -Seconds 1; Shot 'hover_school' }
[System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Seconds 1; Shot 'desk1_after'
# 5) switch with Windows + Ctrl + Right / Left
Key-Combo @($VK.WIN, $VK.CTRL, $K.RIGHT); Start-Sleep -Seconds 2; Shot 'on_school'
Key-Combo @($VK.WIN, $VK.CTRL, $K.LEFT); Start-Sleep -Seconds 2; Shot 'back_desk1'
# 6) Windows + Ctrl + D: another desktop at once
Key-Combo @($VK.WIN, $VK.CTRL, $K.D); Start-Sleep -Seconds 2; Shot 'win_ctrl_d'
Key-Combo @($VK.WIN, $VK.TAB); Start-Sleep -Seconds 2; Shot 'tv_three'
[System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Seconds 1
# 7) close: Windows + Ctrl + F4 closes the desktop you're on (here the empty one), then close School with Notepad still on it
Key-Combo @($VK.WIN, $VK.CTRL, $K.F4); Start-Sleep -Seconds 2; Shot 'closed_empty'
Key-Combo @($VK.WIN, $VK.TAB); Start-Sleep -Seconds 2; Shot 'tv_after_close1'
Move-To 960 946; Start-Sleep -Seconds 1; Shot 'tv_hover_tile'
[System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Seconds 1
Key-Combo @($VK.WIN, $VK.CTRL, $K.F4); Start-Sleep -Seconds 2; Shot 'closed_school'
Key-Combo @($VK.WIN, $VK.TAB); Start-Sleep -Seconds 2; Shot 'tv_final'
[System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Seconds 1
Save-Log
