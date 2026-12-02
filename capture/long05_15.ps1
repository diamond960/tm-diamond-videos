. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# retake of long05_05: digital planner templates on Etsy and Gumroad
Init-Capture 'long05_15' 1280 720
$null = Try-Site 'https://www.etsy.com/search?q=digital+planner+template' 'etsy' 0 3
$null = Try-Site 'https://gumroad.com/discover?query=planner' 'gumroad' 0 2
Close-Edge
Save-Log
