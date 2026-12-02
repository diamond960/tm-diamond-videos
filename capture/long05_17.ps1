. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# YouTube Help monetization page: open the collapsed 'Content that violates this guideline' sections, then show the examples
Init-Capture 'long05_17' 1280 720
Open-Web 'https://support.google.com/youtube/answer/1311392?hl=en'
Shot 'mon_loaded'
if (-not (Is-Wall)) {
Zoom-In 2
Shot 'mon_top'
Find-Text 'Generic or Repetitive Content' 'generic_head'
Find-Click 'Content that violates this guideline' 1 'generic_violates'
Find-Text 'Image slideshows' 'slides'
Find-Text 'impression of mass production' 'example'
Find-Click 'Content that violates this guideline' 2 'reused_violates'
Find-Text 'without any substantive modifications' 'reused'
}
Close-Edge
Save-Log
