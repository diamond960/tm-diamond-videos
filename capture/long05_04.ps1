. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# YouTube search: podcast clips, then sorted by upload date (way 2)
Init-Capture 'long05_04' 1280 720
Open-Web 'https://www.youtube.com/results?search_query=podcast+clips' 16
Shot 'yt_loaded'
if (-not (Is-Wall)) {
Start-Sleep -Seconds 3
Shot 'yt_results'
Page-Shots 'yt' 2
Open-Web 'https://www.youtube.com/results?search_query=podcast+clips&sp=CAI%253D' 16
Shot 'ytnew_loaded'
Start-Sleep -Seconds 3
Shot 'ytnew_results'
Page-Shots 'ytnew' 3
}
Save-Log
