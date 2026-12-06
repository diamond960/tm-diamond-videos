. "$PSScriptRoot/../engine/wincap.ps1"
# Short: how to manage Windows services. Real steps on the capture PC:
# Run (Windows + R) > services.msc, find a service, open Properties, read its
# description and startup type, then Cancel. Nothing is changed.
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W2 {
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c);
  [DllImport("user32.dll")] public static extern bool MoveWindow(IntPtr h, int x, int y, int w, int hh, bool r);
}
"@
$SW_MAXIMIZE = 3
function Hide-Agent {
  Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'hosted-compute-agent|runner|actions' } |
    ForEach-Object { [void][W2]::ShowWindow($_.MainWindowHandle, 0); Write-Host "hid $($_.ProcessName)" }
}
function Maximize-Services {
  # the Services console (mmc) window: make it fill the screen so the text is readable
  Get-Process mmc -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'Services' } |
    ForEach-Object { [void][W2]::ShowWindow($_.MainWindowHandle, $SW_MAXIMIZE); Write-Host "maximized $($_.MainWindowTitle)" }
}
function Click-Btn([string]$Pattern) {
  $b = Find-RectLike $Pattern 'Button'
  if (-not $b) { $b = Find-Anywhere $Pattern }
  if ($b) { $c = Center $b; Click $c[0] $c[1]; Start-Sleep -Seconds 2 } else { Write-Host "no button $Pattern" }
  return $b
}
# bounded wait: give up after $Secs so one stuck search cannot hold the runner
function Wait-For([string]$Pattern, [int]$Secs = 30) {
  $sw = [System.Diagnostics.Stopwatch]::StartNew()
  while ($sw.Elapsed.TotalSeconds -lt $Secs) {
    $r = Find-RectLike $Pattern
    if ($r) { return $r }
    Start-Sleep -Seconds 2
  }
  Write-Host "gave up waiting for $Pattern"
  return $null
}

Init-Capture 'svc01' 1280 720
Set-DarkMode
Hide-Agent
Shot 'desk'

# 1) Windows + R > services.msc
Key-Combo @($VK.WIN, $VK.R); Start-Sleep -Seconds 2
Shot 'run_dialog'
[System.Windows.Forms.SendKeys]::SendWait('services.msc{ENTER}')
Start-Sleep -Seconds 6
Hide-Agent
Maximize-Services
Start-Sleep -Seconds 2
Shot 'services_open'

# 2) find Print Spooler in the list and select it (bounded search, no full name dump)
$ps = Wait-For 'Print Spooler' 30
Shot 'services_find' @{ ps = $ps } ("spooler: " + ($ps | ConvertTo-Json -Compress))
if ($ps) { $c = Center $ps; Click $c[0] $c[1]; Start-Sleep -Seconds 2 }
Shot 'services_selected' @{ ps = $ps }

# 3) right-click > Properties (Shift+F10 fallback if the menu did not open)
if ($ps) {
  $c = Center $ps; Move-To $c[0] $c[1]; [W]::mouse_event(0x0008, 0, 0, 0, [IntPtr]::Zero); Start-Sleep -Milliseconds 60; [W]::mouse_event(0x0010, 0, 0, 0, [IntPtr]::Zero)
  Start-Sleep -Milliseconds 1200
}
$pr = Find-RectLike '^Properties'
if (-not $pr) { [System.Windows.Forms.SendKeys]::SendWait('+{F10}'); Start-Sleep -Milliseconds 800; $pr = Find-RectLike '^Properties' }
Shot 'ctx_service' @{ pr = $pr }
if ($pr) { $c = Center $pr; Move-To $c[0] $c[1]; Start-Sleep -Milliseconds 600; Click $c[0] $c[1] }
Start-Sleep -Seconds 3

# 4) the Properties window: name, description, startup type
Shot 'svc_props'

# 5) Cancel, so nothing is changed
Click-Btn '^Cancel$' | Out-Null
Start-Sleep -Seconds 2
Shot 'services_end'

Save-Log
