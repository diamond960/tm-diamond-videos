. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# long13 (How to get a remote job, step by step, without paying anyone): official public pages in Edge, no sign-ins
function Site([string]$Url, [string]$Label, [string[]]$Finds = @(), [int]$Pages = 1) {
  Open-Web $Url 14
  if (Is-Wall) { Shot ($Label + '_wall') @{} 'bot check shown - skipping'; return }
  [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Milliseconds 800
  Shot ($Label + '_100')
  Page-Shots $Label $Pages
  $n = 0
  foreach ($f in $Finds) { $n++; Find-Text $f ("{0}_f{1}" -f $Label, $n) }
}
Init-Capture 'long13_01' 1280 720

Site 'https://weworkremotely.com/' 'wwr' @() 2
Site 'https://weworkremotely.com/categories/remote-customer-support-jobs' 'wwrcs' @('Anywhere in the World') 2
Site 'https://weworkremotely.com/frequently-asked-questions' 'wwrfaq' @('Anywhere in the World', '14.95', 'confidential information', 'two weeks') 1
Site 'https://support.weworkremotely.com/do-i-have-to-pay-to-use-we-work-remotely' 'wwrfree' @('always be free') 0
Site 'https://himalayas.app/' 'him' @() 2
Site 'https://himalayas.app/docs/what-is-himalayas' 'himwhat' @('completely free', 'never need to pay') 1
Site 'https://himalayas.app/docs/getting-started-job-seekers' 'himstart' @('authorized to work', 'timezone matching') 1
Site 'https://himalayas.app/jobs/countries/nigeria' 'himng' @() 2
Site 'https://himalayas.app/jobs/worldwide' 'himww' @() 1
Site 'https://himalayas.app/plus' 'himplus' @('9') 0
Site 'https://remotive.com/' 'rm' @() 2
Site 'https://support.remotive.com/en/article/frequently-asked-questions-180nrek/' 'rmfaq' @('a scam', 'never contact candidates') 1
Site 'https://consumer.ftc.gov/articles/job-scams' 'ftc' @('never ask you to pay', 'depositing a check', 'starter kits') 1
Close-Edge
Save-Log
