. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# long08 (money series Part 3: 9 legit survey apps): official public pages in Edge, no sign-ins
function Site([string]$Url, [string]$Label, [string[]]$Finds = @(), [int]$Pages = 1) {
  Open-Web $Url 14
  if (Is-Wall) { Shot ($Label + '_wall') @{} 'bot check shown - skipping'; return }
  [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Milliseconds 800
  Shot ($Label + '_100')
  Page-Shots $Label $Pages
  $n = 0
  foreach ($f in $Finds) { $n++; Find-Text $f ("{0}_f{1}" -f $Label, $n) }
}
Init-Capture 'long08_01' 1280 720

Site 'https://www.toluna.com/' 'toluna' @('points') 2
Site 'https://tolunacorporate.com/wp-content/uploads/2026/08/Global-Community-Panel-Book-2026_v2_20260825.pdf' 'tolpdf' @('Nigeria', 'Kenya') 0
Site 'https://attapoll.com/' 'atta' @('cash out') 2
Site 'https://freecash.com/' 'freecash' @() 1
Site 'https://freecash.com/academy/en/articles/10071942-which-countries-can-i-cashout-to-paypal-from-freecash' 'fcpp' @('Nigeria') 0
Site 'https://freecash.com/academy/en/support/withdrawal/issues/withdrawal-limits' 'fclim' @('from $5') 0
Site 'https://pollpay.app/' 'pollpay' @() 2
Site 'https://www.ysense.com/' 'ysense' @() 2
Site 'https://yougov.com/en-us/about/panel' 'yougov' @('points') 1
Site 'https://www.prolific.com/participants' 'prolific' @() 2
Site 'https://www.prolific.com/participants-frequently-asked-questions' 'prolfaq' @('OECD') 0
Site 'https://support.google.com/opinionrewards/answer/6322274?hl=en' 'gor' @('South Africa', 'over 18') 0
Site 'https://support.google.com/opinionrewards/answer/7378183?hl=en' 'gorpay' @('2.00') 0
Site 'https://lp.surveyjunkie.com/' 'sj' @('at least 18', '500 points') 1
Close-Edge
Save-Log
