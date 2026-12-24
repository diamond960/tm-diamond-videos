. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# Short: ASUS TUF A15 Wi-Fi disappeared (4 fixes). Windows screens on the capture PC + ASUS's own public support pages. Nothing is shut down.
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W2 { [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c); }
"@
function Hide-Agent {
  Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'hosted-compute-agent|runner|actions' } |
    ForEach-Object { [void][W2]::ShowWindow($_.MainWindowHandle, 0) }
}
function No-Cookies {
  foreach ($p in '^Reject All$', '^Reject all$', '^Reject', '^Decline', '^Only necessary', '^Necessary only', '^Do not accept', '^Close$') {
    $r = Find-Anywhere $p
    if ($r -and $r.y -gt 90 -and $r.y -lt 690) { Write-Host "cookie: $($r.name)"; $c = Center $r; Click $c[0] $c[1]; Start-Sleep -Seconds 2; return }
  }
}
Init-Capture 'asuswifi01' 1280 720
Hide-Agent

# 1. Settings > Network & internet on a PC with no Wi-Fi
Start-Process 'ms-settings:network'; Start-Sleep -Seconds 7
Shot 'net_nowifi'; Dump-Names 'net'
Get-Process SystemSettings -ErrorAction SilentlyContinue | Stop-Process -Force; Start-Sleep -Seconds 1

# 2. Start > Power (the menu is only opened, never clicked)
[System.Windows.Forms.SendKeys]::SendWait('^{ESC}'); Start-Sleep -Seconds 4
$p = Find-Anywhere '^Power'; if (-not $p) { $p = @{ x = 872; y = 611; w = 32; h = 32; name = 'Power icon' } }; Shot 'start' @{ power = $p }
if ($p) { $c = Center $p; Click $c[0] $c[1]; Start-Sleep -Seconds 2 }
Shot 'power_menu0'; $s = Find-Anywhere '^Shut down'; Shot 'power_menu' @{ power = $p; shut = $s }
[System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Milliseconds 600; [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Seconds 1

# 3. Device Manager > Network adapters
Start-Process devmgmt.msc; Start-Sleep -Seconds 5
$h = [W]::GetForegroundWindow(); [void][W2]::ShowWindow($h, 3); Start-Sleep -Seconds 1
$netr = Find-RectLike '^Network adapters$'; if ($netr) { $c = Center $netr; Click $c[0] $c[1]; Start-Sleep -Milliseconds 500; [System.Windows.Forms.SendKeys]::SendWait('{RIGHT}'); Start-Sleep -Seconds 1 }
$netr = Find-RectLike '^Network adapters$'; Shot 'devmgr' @{ net = $netr }
Get-Process mmc -ErrorAction SilentlyContinue | Stop-Process -Force; Start-Sleep -Seconds 1

# 4. Windows + R > msinfo32 > System Model
Key-Combo @($VK.WIN, $VK.R); Start-Sleep -Seconds 2
[System.Windows.Forms.SendKeys]::SendWait('^a'); [System.Windows.Forms.SendKeys]::SendWait('msinfo32'); Start-Sleep -Seconds 1; Shot 'run_msinfo'
[System.Windows.Forms.SendKeys]::SendWait('{ENTER}'); Start-Sleep -Seconds 9
$h = [W]::GetForegroundWindow(); [void][W2]::ShowWindow($h, 3); Start-Sleep -Seconds 3
$m = Find-RectLike '^System Model'; Shot 'msinfo' @{ model = $m }; Dump-Names 'msinfo'
Get-Process msinfo32 -ErrorAction SilentlyContinue | Stop-Process -Force; Start-Sleep -Seconds 1

# 5. ASUS support pages (public)
Open-Web 'https://www.asus.com/us/support/faq/1015073/' 16
if (Is-Wall) { Shot 'faq_wall' } else {
  No-Cookies; [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Seconds 1; Shot 'faq_100'; Page-Shots 'faq' 2
  Find-Text '40 seconds' 'faq_40'; Find-Text 'Shut down' 'faq_shut'; Find-Text 'Wireless connectivity problems' 'faq_wcp'; Find-Text 'System Diagnosis' 'faq_sd'; Find-Text 'Checkup' 'faq_chk'
}
Open-Web 'https://www.asus.com/us/supportonly/2021%20asus%20tuf%20gaming%20a15/helpdesk_download/' 20
if (Is-Wall) { Shot 'drv_wall' } else {
  No-Cookies; [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Seconds 2; Shot 'drv_100'; Page-Shots 'drv' 3; Dump-Names 'drv'
  Find-Text 'MediaTek WLAN' 'drv_mtk'; Find-Text 'Networking' 'drv_net'
}
Close-Edge
Save-Log
