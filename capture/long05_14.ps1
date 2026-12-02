. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# retake of long05_04: YouTube search podcast clips, filtered to today's uploads
Init-Capture 'long05_14' 1280 720
Open-Web 'https://www.youtube.com/results?search_query=podcast+clips' 16
Shot 'yt_loaded'
Start-Sleep -Seconds 3
Shot 'yt_results'
Open-Web 'https://www.youtube.com/results?search_query=podcast+clips&sp=EgIIAg%253D%253D' 16
Shot 'ytday_loaded'
Start-Sleep -Seconds 3
Shot 'ytday_results'
Page-Shots 'ytday' 3
Open-Web 'https://www.youtube.com/results?search_query=podcast+clips&sp=EgIIAQ%253D%253D' 16
Shot 'ythour_loaded'
Start-Sleep -Seconds 3
Shot 'ythour_results'
Page-Shots 'ythour' 2
Close-Edge
Save-Log
