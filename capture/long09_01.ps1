. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# long09 (Atlas Capture: real or fake, full setup): official public pages in Edge, no sign-ins, no accounts
function Accept-Cookies {
  for ($i = 0; $i -lt 2; $i++) {
    $b = Find-RectLike '^(Accept|Accept all|Accept All|Accept all cookies|Accept All Cookies|Accept Cookies|Allow all|Allow all cookies|I agree|I Agree|Agree|Got it|OK)$' 'Button'
    if (-not $b) { return }
    Write-Host "cookie button: $($b.name)"
    $c = Center $b; Click $c[0] $c[1]; Start-Sleep -Seconds 2
  }
}
function Site2([string]$Url, [string]$Label, [int]$Pages = 1) {
  Open-Web $Url 15
  if (Is-Wall) { Shot ($Label + '_wall') @{} 'bot check shown - skipping'; return $false }
  [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Milliseconds 800
  Accept-Cookies
  [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Milliseconds 500
  Shot ($Label + '_100')
  Page-Shots $Label $Pages
  return $true
}
Init-Capture 'long09_01' 1280 720

if (Site2 'https://www.atlascapture.io/' 'atlas' 6) {
  Find-Text 'chores' 'atlas_f1'; Find-Text 'iPhone' 'atlas_f2'; Find-Text 'headstrap' 'atlas_f3'
  Find-Text 'approved hour' 'atlas_f4'; Find-Text '$10' 'atlas_f5'; Find-Text 'withdraw' 'atlas_f6'
  Find-Click 'withdraw' 1 'atlas_q1'; Find-Text '5 approved' 'atlas_f7'
  Find-Click 'Android' 1 'atlas_q2'; Find-Text 'Android' 'atlas_f8'
}
if (Site2 'https://www.atlascapture.io/vision-program' 'vision' 5) {
  Find-Text 'iPhone 11' 'vision_f1'; Find-Text 'ultra' 'vision_f2'; Find-Text 'SE' 'vision_f3'
  Find-Text 'verify' 'vision_f4'; Find-Text 'headstrap' 'vision_f5'; Find-Text 'approved' 'vision_f6'
}
if (Site2 'https://apps.apple.com/us/app/atlas-capture-earn-money/id6755671397' 'appstore' 6) {
  Find-Text 'Only for iPhone' 'appstore_f1'; Find-Text '18+' 'appstore_f2'; Find-Text 'payout' 'appstore_f3'
  Find-Text 'head' 'appstore_f4'; Find-Text 'Ratings' 'appstore_f5'; Find-Text 'Requires iOS' 'appstore_f6'
}
if (Site2 'https://origindatapartners.com/physical-ai/is-atlas-capture-legit' 'origin' 6) {
  Find-Text '2.86' 'origin_f1'; Find-Text 'Nigeria' 'origin_f2'; Find-Text 'Monday' 'origin_f3'
  Find-Text 'VPN' 'origin_f4'; Find-Text '30 days' 'origin_f5'; Find-Text 'most countries' 'origin_f6'; Find-Text 'Trustpilot' 'origin_f7'
}
if (Site2 'https://www.trustpilot.com/review/atlascapture.io' 'trust' 2) { Find-Text 'TrustScore' 'trust_f1' }
if (Site2 'https://www.atlascapture.io/privacy' 'privacy' 2) { Find-Text 'biometric' 'privacy_f1'; Find-Text 'delet' 'privacy_f2' }
Close-Edge
Save-Log
