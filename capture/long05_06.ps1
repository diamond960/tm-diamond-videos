. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# ChatGPT (no account), recipe from capture/aitest03.ps1: bakery Instagram captions (way 5)
Init-Capture 'long05_06' 1280 720
Open-Web 'https://chatgpt.com/' 15
Shot 'loaded_100'
if (Is-Wall) { Shot 'verify_wall' @{} 'bot check shown - stopping'; Save-Log; return }
Zoom-In 2
Shot 'loaded_125'
[System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Milliseconds 300
Type-Shots 'Write 3 short Instagram captions for a small bakery selling fresh bread' 'typed'
[System.Windows.Forms.SendKeys]::SendWait('{ENTER}')
foreach ($s in 1, 2, 3, 4, 5, 6, 8, 10, 12) { Start-Sleep -Seconds 1; Shot "answer_$s" }
[System.Windows.Forms.SendKeys]::SendWait('{PGDN}'); Start-Sleep -Seconds 1; Shot 'answer_pgdn'
Save-Log
