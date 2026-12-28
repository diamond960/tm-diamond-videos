. "$PSScriptRoot/../engine/wincap.ps1"
# BSOD video: real screens for update history, Device Manager driver options, Recovery page, Memory Diagnostic, Reliability Monitor, Microsoft's own page
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W2 { [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c); [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h); }
"@
Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'hosted-compute-agent|runner|actions' } | ForEach-Object { [void][W2]::ShowWindow($_.MainWindowHandle, 0) }
function Send([string]$K, [int]$Ms = 700) { [System.Windows.Forms.SendKeys]::SendWait($K); Start-Sleep -Milliseconds $Ms }
function Focus-T([string]$P) { $q = Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match $P } | Select-Object -First 1; if ($q) { [void][W2]::SetForegroundWindow($q.MainWindowHandle); Start-Sleep -Milliseconds 700 } }
Init-Capture 'bsod01' 1280 720
Set-DarkMode
$ErrorActionPreference = 'Continue'
Shot 'desk'
# --- Settings pages
foreach ($p in @(@('windowsupdate','wu'), @('windowsupdate-history','wuh'), @('recovery','rec'))) {
  Start-Process ("ms-settings:" + $p[0]); Start-Sleep -Seconds 6; Place-Foreground 60 20 1160 640
  $r = Find-RectLike '^(Restart now|Uninstall updates|Update history|Check for updates)$'
  Shot $p[1] @{ hit = $r }; Dump-Names $p[1]
}
$u = Find-RectLike 'Restart now' 'Button'; Shot 'rec2' @{ hit = $u }
Start-Process 'ms-settings:windowsupdate-history'; Start-Sleep -Seconds 4; Send '{END}' 1200; Shot 'wuh_end'
$u = Find-RectLike '^Uninstall updates$'; if ($u) { $c = Center $u; Click $c[0] $c[1]; Start-Sleep -Seconds 4; Shot 'wu_uninstall'; Dump-Names 'wu_uninstall' }
Get-Process SystemSettings -ErrorAction SilentlyContinue | Stop-Process -Force; Start-Sleep 1
# --- Win+X, Device Manager
Key-Combo @($VK.WIN, $VK.X); Start-Sleep -Seconds 2
$d = Find-Anywhere '^Device Manager$'; Shot 'winx' @{ dm = $d }
Send '{ESC}' 600
Start-Process devmgmt.msc; Start-Sleep -Seconds 5; Focus-T 'Device Manager'; Place-Foreground 160 30 960 620; Shot 'dm'; Dump-Names 'dm'
$t = Find-RectLike 'Display adapters' 'TreeItem'
if ($t) { $c = Center $t; Click $c[0] $c[1]; Send '{RIGHT}' 1200; $r = Find-RectLike 'Video|Hyper-V|Basic Display' 'TreeItem'; Shot 'dm_open' @{ dev = $r }
  Send '{DOWN}' 700; if ($r) { $c = Center $r; Right-Click $c[0] $c[1]; Start-Sleep 1; $x = Find-Anywhere '^Update driver$'; $y = Find-Anywhere '^Uninstall device$'; Shot 'dm_menu' @{ upd = $x; uni = $y }; Send '{ESC}' 600 }
  Send '{ENTER}' 2500; Shot 'dm_prop'; Send '^{TAB}' 1500; $k = Find-Anywhere '^Roll Back Driver$'; Shot 'dm_driver' @{ roll = $k }; Dump-Names 'dm_driver'; Send '{ESC}' 700 }
Get-Process mmc -ErrorAction SilentlyContinue | Stop-Process -Force
# --- Memory Diagnostic (opened only, nothing is clicked)
Start-Process mdsched.exe; Start-Sleep -Seconds 4; Shot 'mem'; Dump-Names 'mem'; Get-Process mdsched -ErrorAction SilentlyContinue | Stop-Process -Force
# --- Reliability Monitor
Start-Process perfmon.exe '/rel'; Start-Sleep -Seconds 8; Shot 'rel'; Dump-Names 'rel'; Get-Process perfmon -ErrorAction SilentlyContinue | Stop-Process -Force
# --- Start search
Key-Combo @($VK.WIN); Start-Sleep -Seconds 2; Type-Shots 'windows memory' 'ms_type'; Start-Sleep -Seconds 3; Shot 'ms_found'; Send '{ESC}' 600; Send '{ESC}' 600
Save-Log
# --- Microsoft's page: the old and the new crash screens
. "$PSScriptRoot/../engine/long05_lib.ps1"
try {
  Open-Web 'https://support.microsoft.com/en-us/windows/troubleshooting-windows-unexpected-restarts-and-stop-code-errors-60b01860-58f2-be66-7516-5c45a66ae3c6' 14
  Shot 'ms_100'; Page-Shots 'ms' 5
  Find-Text '24H2 and later' 'ms_new'; Find-Text '23H2 and older' 'ms_old'
  Open-Web 'https://support.microsoft.com/en-us/windows/find-your-bitlocker-recovery-key-6b71ad27-0b89-ea08-f143-056f5ab347d6' 12
  Shot 'bl_100'; Find-Text 'aka.ms/myrecoverykey' 'bl_key'
  Close-Edge
} catch { Write-Host "web: $_" }
Save-Log
