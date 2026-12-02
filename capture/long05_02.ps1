. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# freelance marketplaces: AI video editing services (way 1); first one without a bot check is used
Init-Capture 'long05_02' 1280 720
$null = Try-Site 'https://www.fiverr.com/search/gigs?query=ai%20video%20editing' 'fiverr' 0 2
$null = Try-Site 'https://www.fiverr.com/search/gigs?query=video%20captions' 'fiverrcap' 0 1
$null = Try-Site 'https://www.upwork.com/freelance-jobs/video-editing/' 'upworkjobs' 0 2
$null = Try-Site 'https://www.upwork.com/hire/video-editors/' 'upworkhire' 0 2
$null = Try-Site 'https://www.freelancer.com/jobs/video-editing/' 'freelancer' 0 2
$null = Try-Site 'https://www.peopleperhour.com/hire-freelancers/video/video-editing' 'pph' 0 2
Save-Log
