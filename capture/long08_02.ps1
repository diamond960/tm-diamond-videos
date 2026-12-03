. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# long08 retake: accept cookie banners, open the collapsed FAQ answers before finding the facts
function Accept-Cookies {
  for ($i = 0; $i -lt 2; $i++) {
    $b = Find-RectLike '^(Accept|Accept all|Accept All|Accept all cookies|Accept All Cookies|Accept Cookies|Allow all|Allow all cookies|I agree|I Agree|Agree|Got it|Thank you|Thanks|OK)$' 'Button'
    if (-not $b) { return }
    Write-Host "cookie button: $($b.name)"
    $c = Center $b; Click $c[0] $c[1]; Start-Sleep -Seconds 2
  }
}
function Site2([string]$Url, [string]$Label, [int]$Pages = 1) {
  Open-Web $Url 14
  if (Is-Wall) { Shot ($Label + '_wall') @{} 'bot check shown - skipping'; return $false }
  [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Milliseconds 800
  Accept-Cookies
  [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Milliseconds 500
  Shot ($Label + '_100')
  Page-Shots $Label $Pages
  return $true
}
Init-Capture 'long08_02' 1280 720

if (Site2 'https://us.toluna.com/' 'toluna2' 1) { Find-Text 'points' 'toluna2_f1' }
if (Site2 'https://attapoll.com/' 'atta2' 2) { Find-Text 'surveys' 'atta2_f1' }
if (Site2 'https://yougov.com/en-us/about/panel' 'yougov2' 1) { Find-Text 'paid for surveys' 'yougov2_f1'; Find-Text 'length and complexity' 'yougov2_f2' }
if (Site2 'https://www.prolific.com/participants' 'prolific2' 1) { }
if (Site2 'https://www.prolific.com/participants-frequently-asked-questions' 'prolfaq2' 0) {
  Find-Click 'Who can participate in studies' 1 'prolfaq2_open'; Find-Text 'OECD' 'prolfaq2_f1' }
if (Site2 'https://participant-help.prolific.com/en/articles/445043-underpaying-studies' 'prolpay' 0) { Find-Text 'absolute minimum' 'prolpay_f1'; Find-Text 'recommend' 'prolpay_f2' }
if (Site2 'https://support.google.com/opinionrewards/answer/6322274?hl=en' 'gor2' 0) {
  Find-Click 'In which countries is the app currently available' 1 'gor2_open'; Find-Text 'South Africa' 'gor2_f1'; Find-Text 'over 18' 'gor2_f2' }
if (Site2 'https://support.google.com/opinionrewards/answer/7378183?hl=en' 'gorpay2' 0) {
  Find-Click 'How much' 1 'gorpay2_open'; Find-Text '2.00' 'gorpay2_f1'; Find-Text 'PayPal' 'gorpay2_f2' }
if (Site2 'https://lp.surveyjunkie.com/' 'sj2' 1) {
  Find-Click 'Who can participate' 1 'sj2_open1'; Find-Text 'at least 18' 'sj2_f1'
  Find-Click 'available rewards' 1 'sj2_open2'; Find-Text '500 points' 'sj2_f2'; Find-Text '20 million' 'sj2_f3' }
if (Site2 'https://www.ysense.com/' 'ysense2' 0) { Find-Text 'PayPal' 'ysense2_f1' }
Close-Edge
Save-Log
