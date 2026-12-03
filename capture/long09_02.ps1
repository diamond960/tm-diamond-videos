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
Init-Capture 'long09_02' 1280 720
if (Site2 'https://www.atlascapture.io/support' 'support' 2) {
  Find-Click 'How do I get paid' 1 'support_q1'; Find-Click 'Where can I work' 1 'support_q2'; Find-Click 'What equipment do I need' 1 'support_q3'
}
if (Site2 'https://www.atlascapture.io/safety' 'safety' 2) { Find-Text 'varies by country' 'safety_f1'; Find-Text 'consent' 'safety_f2' }
if (Site2 'https://www.atlascapture.io/' 'faqh' 0) {
  Find-Click 'Where is Atlas available' 1 'faqh_q1'; Find-Click 'How do I get paid' 1 'faqh_q2'; Find-Click 'How much can I earn' 1 'faqh_q3'
}
if (Site2 'https://www.atlascapture.io/terms' 'terms' 1) { Find-Text 'VPN' 'terms_f1'; Find-Text '18' 'terms_f2'; Find-Text 'one account' 'terms_f3' }
Close-Edge
Save-Log
