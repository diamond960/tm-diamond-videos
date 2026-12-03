. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# Short: Intel vs AMD processors - find your processor (Settings > System > About, Task Manager > Performance > CPU),
# then the official Intel naming page, AMD product pages and the Tom's Hardware comparison (all public, no sign-in)
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W2 { [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c); }
"@
function Hide-Agent {
  Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'hosted-compute-agent|runner|actions' } |
    ForEach-Object { [void][W2]::ShowWindow($_.MainWindowHandle, 0); Write-Host "hid $($_.ProcessName) $($_.MainWindowTitle)" }
}
function Wheel([int]$Notches) { $d = [uint32](4294967296 - 120 * $Notches); [W]::mouse_event(0x0800, 0, 0, $d, [IntPtr]::Zero); Start-Sleep -Milliseconds 900 }
function Accept-Cookies {
  for ($i = 0; $i -lt 2; $i++) {
    $b = Find-RectLike '^(Accept|Accept all|Accept All|Accept all cookies|Accept All Cookies|Accept Cookies|Allow all|Allow all cookies|Allow All|I agree|I Agree|Agree|Got it|OK)$' 'Button'
    if (-not $b) { return }
    Write-Host "cookie button: $($b.name)"
    $c = Center $b; Click $c[0] $c[1]; Start-Sleep -Seconds 2
  }
}
function Site3([string]$Url, [string]$Label, [int]$Zoom = 0) {
  Open-Web $Url 16
  if (Is-Wall) { Shot ($Label + '_wall') @{} 'bot check shown - skipping'; return $false }
  [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Milliseconds 800
  Accept-Cookies
  [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Milliseconds 500
  if ($Zoom -gt 0) { Zoom-In $Zoom }
  Shot ($Label + '_top')
  return $true
}
$UP = 0x26

Init-Capture 'cpu01' 1280 720
Set-DarkMode
Hide-Agent
Start-Sleep -Seconds 1
Shot 'desk'

# 1) Settings (Windows + I) > System > About > Processor
Key-Combo @($VK.WIN, $VK.I); Start-Sleep -Seconds 7
Key-Combo @($VK.WIN, $UP); Start-Sleep -Seconds 2
Hide-Agent
Dump-Names 'set_open'
$sys = Find-RectLike '^System$' 'ListItem'
Shot 'set_open' @{ sys = $sys }
if ($sys) { $c = Center $sys; Click $c[0] $c[1]; Start-Sleep -Seconds 3 }
$ab = Find-RectLike '^About$'
Shot 'set_system' @{ sys = $sys; about = $ab }
for ($i = 0; $i -lt 6 -and ((-not $ab) -or (($ab.y + $ab.h) -gt 690)); $i++) { Move-To 820 430; Wheel 5; $ab = Find-RectLike '^About$' }
Shot 'set_about_seen' @{ about = $ab } ("about: " + ($ab | ConvertTo-Json -Compress))
if ($ab) { $c = Center $ab; Click $c[0] $c[1]; Start-Sleep -Seconds 4 } else { Start-Process 'ms-settings:about'; Start-Sleep -Seconds 5 }
Dump-Names 'set_about'
$pl = Find-RectLike '^Processor$'
$pv = Find-RectLike '(Intel|AMD)'
Shot 'set_about' @{ plabel = $pl; pvalue = $pv } ("processor: " + ($pv | ConvertTo-Json -Compress))
Get-Process SystemSettings -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2

# 2) Task Manager (Ctrl + Shift + Esc) > Performance > CPU
Key-Combo @($VK.CTRL, $VK.SHIFT, $VK.ESC); Start-Sleep -Seconds 6
Key-Combo @($VK.WIN, $UP); Start-Sleep -Seconds 2
Hide-Agent
Dump-Names 'tm_open'
$pf = Find-RectLike '^Performance$'
Shot 'tm_open' @{ perf = $pf }
if ($pf) { $c = Center $pf; Click $c[0] $c[1]; Start-Sleep -Seconds 5 }
Dump-Names 'tm_perf'
$cn = Find-RectLike '(Intel|AMD)'
Shot 'tm_perf' @{ perf = $pf; cpuname = $cn } ("cpu: " + ($cn | ConvertTo-Json -Compress))
Start-Sleep -Seconds 4
Shot 'tm_perf2' @{ cpuname = $cn }
Get-Process Taskmgr -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2

# 3) Intel's own page: how to read an Intel processor name
if (Site3 'https://www.intel.com/content/www/us/en/processors/processor-numbers.html' 'intel' 2) {
  Find-Text 'performance tier' 'intel_f1'
  Find-Text 'High performance, unlocked' 'intel_f2'
  Find-Text 'Requires discrete graphics' 'intel_f3'
  Find-Text 'Highest performance, all SKUs unlocked' 'intel_f4'
  Find-Text 'Power efficient' 'intel_f5'
}
# 4) AMD's own pages: the Ryzen line-up, an X3D chip and a G chip
if (Site3 'https://www.amd.com/en/products/processors/desktops/ryzen.html' 'amd' 1) {
  Find-Text 'Ryzen 9' 'amd_f1'
  Find-Text 'Ryzen 5' 'amd_f2'
}
if (Site3 'https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9800x3d.html' 'x3d' 1) {
  Find-Text '3D V-Cache' 'x3d_f1'
  Find-Text 'gaming' 'x3d_f2'
}
if (Site3 'https://www.amd.com/en/products/processors/desktops/ryzen/8000-series/amd-ryzen-7-8700g.html' 'g8700' 1) {
  Find-Text 'Radeon' 'g8700_f1'
  Find-Text 'Graphics Model' 'g8700_f2'
}
# 5) the comparison (Tom's Hardware, updated Nov 2026)
if (Site3 'https://www.tomshardware.com/features/amd-vs-intel-cpus' 'toms' 1) {
  Find-Text 'X3D chips dominate' 'toms_f1'
  Find-Text 'slightly ahead on value' 'toms_f2'
  Find-Text 'through 2027' 'toms_f3'
  Find-Text 'earns our recommendation' 'toms_f4'
}
Close-Edge
Save-Log
