. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# ASUS TUF A15 driver page: Networking > See All Downloads > MediaTek WLAN Driver
Init-Capture 'asuswifi02' 1280 720
Open-Web 'https://www.asus.com/us/supportonly/2021%20asus%20tuf%20gaming%20a15/helpdesk_download/' 22
[System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Seconds 2
Find-Click 'See All Downloads' 1 'all'
Start-Sleep -Seconds 3; Shot 'after'
Find-Text 'MediaTek WLAN' 'mtk'
Find-Text 'Wi-Fi Controller' 'wfc'
Close-Edge
Save-Log
