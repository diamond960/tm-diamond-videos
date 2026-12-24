. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# long11 (How to make money online in 2027: 8 websites, one is a trap): official public pages in Edge, no sign-ins
function Site([string]$Url, [string]$Label, [string[]]$Finds = @(), [int]$Pages = 1) {
  Open-Web $Url 14
  if (Is-Wall) { Shot ($Label + '_wall') @{} 'bot check shown - skipping'; return }
  [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Milliseconds 800
  Shot ($Label + '_100')
  Page-Shots $Label $Pages
  $n = 0
  foreach ($f in $Finds) { $n++; Find-Text $f ("{0}_f{1}" -f $Label, $n) }
}
Init-Capture 'long11_01' 1280 720

Site 'https://www.oneforma.com/how-oneforma-works/' 'of' @('Fixed rates', 'No platform fees') 2
Site 'https://www.oneforma.com/help-center/general-inquiries/how-payments-work-on-oneforma/' 'ofpay' @('Payoneer', 'Pay cycle') 1
Site 'https://gotranscript.com/transcription-jobs' 'gt' @('waitlist', 'not accepting') 2
Site 'https://gotranscript.com/yoruba-transcription-job' 'gty' @('every Friday', 'anywhere') 2
Site 'https://www.usertesting.com/get-paid-to-test' 'ut' @('PayPal') 2
Site 'https://testersupport.usertesting.com/hc/en-us/articles/360002074171-How-much-do-I-get-paid-' 'utpay' @('10 USD') 0
Site 'https://help.usertesting.com/hc/en-us/articles/11880389286429-Which-countries-can-I-test-in' 'utc' @('Nigeria') 0
Site 'https://preply.com/en/teach' 'pr' @() 2
Site 'https://help.preply.com/en/articles/4175138-register-to-teach-on-preply' 'prreg' @('Become a tutor', '18') 1
Site 'https://help.preply.com/en/articles/4171383-preply-commission-model' 'prcom' @('33%') 1
Site 'https://submit.shutterstock.com/' 'ss' @() 2
Site 'https://submit.shutterstock.com/help/en/articles/10617495-how-do-i-sell-my-work-on-shutterstock' 'sshow' @('18 years old') 1
Site 'https://submit.shutterstock.com/help/en/articles/10594653-contributor-earnings-structure-faq' 'ssfaq' @('15%') 0
Site 'https://submit.shutterstock.com/help/en/articles/10594632-how-do-i-change-my-payment-settings' 'sspay' @('$25') 0
Site 'https://www.fiverr.com/start_selling' 'fv' @() 2
Site 'https://help.fiverr.com/hc/en-us/articles/34069565843985-How-Fiverr-works-for-freelancers' 'fvhow' @('80%', '14-day') 0
Site 'https://help.fiverr.com/hc/en-us/articles/360010530058-Withdrawing-your-earnings-managing-payout-methods' 'fvpay' @('Bank Transfer') 0
Site 'https://www.upwork.com/i/how-it-works/freelancer/' 'up' @('0%-15%') 2
Site 'https://www.upwork.com/resources/how-to-get-free-connects' 'upcon' @('10 free Connects') 0
Site 'https://consumer.ftc.gov/consumer-alerts/2025/08/how-spot-avoid-task-scams' 'ftc' @('product boosting', 'Never pay anyone') 1
Site 'https://www.payoneer.com/freelancer/' 'pay' @('local bank') 1
Close-Edge
Save-Log
