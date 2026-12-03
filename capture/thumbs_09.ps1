. "$PSScriptRoot/../engine/wincap.ps1"
# fetch the long/09 thumbnail into the repo so it can be handed to the owner as a file
Init-Capture 'thumbs_09' 1280 720
$u = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3Jb3J2QQJTEPQKPjGfP7C3Bv1mR/139d30a0-d914-4685-a243-5b61861ed4da.jpg'
Invoke-WebRequest -UseBasicParsing -Uri $u -OutFile (Join-Path $script:Out 'Atlas_Capture_Full_Setup_thumbnail.jpg'); Write-Host 'saved thumbnail'
Save-Log
