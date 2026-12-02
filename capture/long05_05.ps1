. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# digital products marketplace: planner templates (way 4); first one without a bot check is used
Init-Capture 'long05_05' 1280 720
$null = Try-Site 'https://www.etsy.com/search?q=digital+planner+template' 'etsy' 0 2
$null = Try-Site 'https://gumroad.com/discover?query=planner' 'gumroad' 0 2
$null = Try-Site 'https://creativemarket.com/search?q=planner%20template' 'cmarket' 0 2
$null = Try-Site 'https://www.canva.com/templates/?query=planner' 'canva' 0 2
Save-Log
