. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# retake of long05_03 without the Edge restore bubble: YouTube Help monetization + AI disclosure
Init-Capture 'long05_13' 1280 720
Open-Web 'https://support.google.com/youtube/answer/1311392?hl=en'
Shot 'mon_loaded'
if (-not (Is-Wall)) {
Zoom-In 2
Shot 'mon_top'
Find-Text 'July 15, 2025' 'mon_july'
Find-Text 'inauthentic content' 'mon_inauth'
Find-Text 'repetitive or mass-produced' 'mon_mass'
Find-Text 'impression of mass production' 'mon_example'
Find-Text 'Image slideshows' 'mon_slides'
Find-Text 'without any substantive modifications' 'mon_reused'
}
Open-Web 'https://support.google.com/youtube/answer/14328491?hl=en'
Shot 'dis_loaded'
if (-not (Is-Wall)) {
Zoom-In 2
Shot 'dis_top'
Find-Text 'seems realistic' 'dis_real'
Find-Text 'real place' 'dis_place'
Find-Text 'thumbnail, title' 'dis_script'
Find-Text 'Caption creation' 'dis_caption'
Find-Text 'AI use' 'dis_aiuse'
}
Close-Edge
Save-Log
