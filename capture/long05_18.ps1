. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# YouTube search podcast clips filtered to channels (way 2) + YouTube Help July 2025 notice lines (way 3)
Init-Capture 'long05_18' 1280 720
Open-Web 'https://www.youtube.com/results?search_query=podcast+clips' 16
Shot 'yt_loaded'
Start-Sleep -Seconds 3
Shot 'yt_results'
Page-Shots 'yt' 3
Open-Web 'https://www.youtube.com/results?search_query=podcast+clips&sp=EgIQAg%253D%253D' 16
Shot 'ytch_loaded'
Start-Sleep -Seconds 3
Shot 'ytch_results'
Page-Shots 'ytch' 3
Open-Web 'https://support.google.com/youtube/answer/1311392?hl=en'
Shot 'mon_loaded'
if (-not (Is-Wall)) {
Zoom-In 2
Shot 'mon_top'
Find-Text 'always been ineligible for monetization' 'mon_inelig'
Find-Text 'original and authentic content' 'mon_orig'
Find-Text 'reused content policy' 'mon_reused'
Find-Text 'clips, compilations' 'mon_clips'
}
Close-Edge
Save-Log
