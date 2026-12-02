. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# retake of long05_02 without the Edge restore bubble: freelance marketplaces that load without a bot check
Init-Capture 'long05_12' 1280 720
$null = Try-Site 'https://www.peopleperhour.com/hire-freelancers/video/video-editing' 'pph' 0 2
$null = Try-Site 'https://www.peopleperhour.com/hire-freelancers?keywords=ai%20video%20editing' 'pphai' 0 2
$null = Try-Site 'https://www.freelancer.com/jobs/video-editing/' 'freelancer' 0 2
Close-Edge
Save-Log
