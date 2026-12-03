. "$PSScriptRoot/../engine/wincap.ps1"
# fetch the finished long-video thumbnails into the repo so they can be handed to the owner as files
Init-Capture 'thumbs_money' 1280 720
$base = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3Jb3J2QQJTEPQKPjGfP7C3Bv1mR/'
$t = @{ 'Part1_Make_Money_With_No_Money_thumbnail.jpg' = 'e424466f-f031-4225-9e54-f7ee4bb4be90.jpg';
        'Part2_Make_Money_With_AI_thumbnail.jpg' = 'ec1d91aa-5548-4207-98b6-dd7871b30183.jpg';
        'Part3_Survey_Apps_That_Pay_thumbnail.jpg' = 'fb4568b6-5232-4816-8acd-66eeaef7ae6f.jpg' }
foreach ($k in $t.Keys) { Invoke-WebRequest -UseBasicParsing -Uri ($base + $t[$k]) -OutFile (Join-Path $script:Out $k); Write-Host "saved $k" }
Save-Log
