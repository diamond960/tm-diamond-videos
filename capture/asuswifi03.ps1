. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# ASUS TUF A15 driver page: Networking > See All Downloads (the first one) > MediaTek WLAN Driver
Init-Capture 'asuswifi03' 1280 720
Open-Web 'https://www.asus.com/us/supportonly/2021%20asus%20tuf%20gaming%20a15/helpdesk_download/' 24
$r = Find-Anywhere '^Reject All$'; if ($r) { $c = Center $r; Click $c[0] $c[1]; Start-Sleep -Seconds 3 }
[System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Seconds 1; Shot 'top'
[System.Windows.Forms.SendKeys]::SendWait('^f'); Start-Sleep -Milliseconds 900
[System.Windows.Forms.SendKeys]::SendWait('^a'); [System.Windows.Forms.SendKeys]::SendWait('See All Downloads'); Start-Sleep -Seconds 2
Shot 'all'
$pt = Hl-Center
[System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Milliseconds 800; Shot 'all_clean'
if ($pt) { Click $pt[0] $pt[1]; Start-Sleep -Seconds 4 }
Shot 'after'
Find-Text 'MediaTek WLAN' 'mtk'
Close-Edge
Save-Log
