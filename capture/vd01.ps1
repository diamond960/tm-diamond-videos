. "$PSScriptRoot/../engine/wincap.ps1"
# Short: how to create multiple virtual desktops (Task View, New desktop, rename, background, move a window, switch, close, settings)
function RClick([int]$X, [int]$Y) { Move-To $X $Y; [W]::mouse_event(0x0008, 0, 0, 0, [IntPtr]::Zero); Start-Sleep -Milliseconds 60; [W]::mouse_event(0x0010, 0, 0, 0, [IntPtr]::Zero); Start-Sleep -Milliseconds 900 }
function Drag([int]$X1, [int]$Y1, [int]$X2, [int]$Y2) {
  Move-To $X1 $Y1; [W]::mouse_event(0x0002, 0, 0, 0, [IntPtr]::Zero); Start-Sleep -Milliseconds 400
  for ($i = 1; $i -le 25; $i++) { Move-To ([int]($X1 + ($X2 - $X1) * $i / 25)) ([int]($Y1 + ($Y2 - $Y1) * $i / 25)); Start-Sleep -Milliseconds 35 }
  Start-Sleep -Milliseconds 400; [W]::mouse_event(0x0004, 0, 0, 0, [IntPtr]::Zero); Start-Sleep -Milliseconds 1200
}
function Find-Any([string]$Pattern, [string]$Type = '') {
  # like Find-RectLike but over every top-level window (taskbar included)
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
Init-Capture 'vd01' 1920 1080
Set-DarkMode
Start-Process notepad; Start-Sleep -Seconds 3; [System.Windows.Forms.SendKeys]::SendWait('My work notes{ENTER}- reply to emails{ENTER}- finish the report'); Start-Sleep -Seconds 1
Start-Process explorer.exe; Start-Sleep -Seconds 4
Shot 'desk'
$tv = Find-Any '^Task [Vv]iew' 'Button'
Shot 'taskbar_tv' @{ tv = $tv } ("taskview button: " + ($tv | ConvertTo-Json -Compress))
# 1) open Task View with Windows + Tab
Key-Combo @($VK.WIN, $VK.TAB); Start-Sleep -Seconds 2
Dump-Names 'tv_open'
$nd = Find-RectLike '^New desktop' ''
Shot 'tv_open' @{ nd = $nd } ("new desktop: " + ($nd | ConvertTo-Json -Compress))
# 2) New desktop
if ($nd) { $c = Center $nd; Move-To $c[0] $c[1]; Start-Sleep -Milliseconds 700; Shot 'tv_hover_new' @{ nd = $nd }; Click $c[0] $c[1]; Start-Sleep -Seconds 2 }
Dump-Names 'tv_two'
$d2 = Find-RectLike '^Desktop 2' ''
Shot 'tv_two' @{ d2 = $d2 } ("desktop 2: " + ($d2 | ConvertTo-Json -Compress))
# 3) rename: right-click Desktop 2 -> Rename
if ($d2) {
  $c = Center $d2; RClick $c[0] $c[1]
  Dump-Names 'ctx_desktop'
  $rn = Find-Any '^Rename$' 'MenuItem'; $bg = Find-Any '^Choose background' 'MenuItem'
  Shot 'ctx_desktop' @{ rn = $rn; bg = $bg }
  if ($rn) { $c2 = Center $rn; Click $c2[0] $c2[1]; Start-Sleep -Seconds 1; [System.Windows.Forms.SendKeys]::SendWait('^a'); Start-Sleep -Milliseconds 300; [System.Windows.Forms.SendKeys]::SendWait('School'); Start-Sleep -Milliseconds 600; Shot 'rename_typing'; [System.Windows.Forms.SendKeys]::SendWait('{ENTER}'); Start-Sleep -Seconds 1; Shot 'renamed' }
}
# 4) move a window: drag Notepad's thumbnail onto the second desktop, then right-click a window for "Move to"
$np = Find-RectLike 'Notepad' ''
$d2 = Find-RectLike '^(School|Desktop 2)' ''
Shot 'before_move' @{ np = $np; d2 = $d2 } ("notepad: " + ($np | ConvertTo-Json -Compress))
$ex = Find-RectLike '(File Explorer|Home|This PC)' ''
if ($ex) { $c = Center $ex; RClick $c[0] $c[1]; Dump-Names 'ctx_window'; $mv = Find-Any '^Move to' 'MenuItem'; Shot 'ctx_window' @{ mv = $mv }; if ($mv) { $c3 = Center $mv; Move-To $c3[0] $c3[1]; Start-Sleep -Seconds 1; Shot 'ctx_moveto' } ; [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Milliseconds 600; [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Milliseconds 600 }
$np = Find-RectLike 'Notepad' ''; $d2 = Find-RectLike '^(School|Desktop 2)' ''
if ($np -and $d2) { $a = Center $np; $b = Center $d2; Drag $a[0] $a[1] $b[0] $b[1]; Shot 'after_drag' }
# 5) switch with the keyboard
[System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Seconds 1; Shot 'desk1_after'
Key-Combo @($VK.WIN, $VK.CTRL, $K.RIGHT); Start-Sleep -Seconds 2; Shot 'switched_right'
Key-Combo @($VK.WIN, $VK.CTRL, $K.LEFT); Start-Sleep -Seconds 2; Shot 'switched_left'
# 6) Windows + Ctrl + D makes another desktop at once
Key-Combo @($VK.WIN, $VK.CTRL, $K.D); Start-Sleep -Seconds 2; Shot 'win_ctrl_d'
Key-Combo @($VK.WIN, $VK.TAB); Start-Sleep -Seconds 2; Shot 'tv_three'
[System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Seconds 1
# 7) close the desktop you're on: Windows + Ctrl + F4 (its windows are not closed)
Key-Combo @($VK.WIN, $VK.CTRL, $K.F4); Start-Sleep -Seconds 2; Shot 'closed'
Key-Combo @($VK.WIN, $VK.TAB); Start-Sleep -Seconds 2; Shot 'tv_after_close'; Dump-Names 'tv_after_close'
[System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Seconds 1
# 8) settings: System > Multitasking > Desktops
Start-Process 'ms-settings:multitasking'; Start-Sleep -Seconds 5
Dump-Names 'settings'
$ds = Find-RectLike '^Desktops' ''
Shot 'settings' @{ ds = $ds }
if ($ds) { $c = Center $ds; Click $c[0] $c[1]; Start-Sleep -Seconds 2; Shot 'settings_desktops' }
Save-Log
