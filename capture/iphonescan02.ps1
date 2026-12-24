. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
Init-Capture 'iphonescan02' 1280 720
Open-Web 'https://support.apple.com/guide/iphone/send-files-from-the-files-app-iphf2746307f/ios' 14
[System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Seconds 1; Shot 'send_100'
Find-Text 'Touch and hold the file' 'send_f1'
Find-Text 'Scan Documents' 'send_f2'
Close-Edge
Save-Log
