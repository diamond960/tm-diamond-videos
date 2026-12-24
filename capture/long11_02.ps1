. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# long11: retakes with the cookie boxes declined/closed, plus the pay pages that were folded away
function No-Cookies {
  foreach ($p in '^Reject optional$', '^Reject all$', '^Reject All$', '^Decline', '^Only (essential|necessary)', '^Accept only essential', '^Essential( cookies)? only', '^Use necessary', '^Necessary only', '^Reject', '^Deny', '^Close this dialog$', '^Close cookie', '^Close Cookie') {
    $r = Find-Anywhere $p
    if ($r -and $r.y -gt 90 -and $r.y -lt 690) { Write-Host "cookie box: $($r.name) $($r.x),$($r.y)"; $c = Center $r; Click $c[0] $c[1]; Start-Sleep -Seconds 2; return }
  }
  Write-Host 'cookie box: none found'
}
function Go([string]$Url, [string]$Label, [string[]]$Finds = @(), [int]$Pages = 0) {
  Open-Web $Url 14
  if (Is-Wall) { Shot ($Label + '_wall') @{} 'bot check shown - skipping'; return }
  No-Cookies
  [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Milliseconds 800
  Shot ($Label + '_100'); if ($Pages) { Page-Shots $Label $Pages }
  $n = 0
  foreach ($f in $Finds) { $n++; Find-Text $f ("{0}_f{1}" -f $Label, $n) }
}
Init-Capture 'long11_02' 1280 720
Go 'https://www.oneforma.com/how-oneforma-works/' 'of' @('Fixed rates') 1
Go 'https://www.oneforma.com/help-center/general-inquiries/how-payments-work-on-oneforma/' 'ofpay' @('Settlement Rules')
Go 'https://www.usertesting.com/get-paid-to-test' 'ut' @()
Dump-Names 'ut'
Move-To 640 400; Click 392 367; Start-Sleep -Seconds 2; Shot 'ut_x'
Go 'https://participant-support.usertesting.com/hc/en-us/articles/37632390552339-How-much-do-tests-pay' 'utpay' @('exactly how much')
Go 'https://participant-support.usertesting.com/hc/en-us/articles/38814220821523-FAQ-Payments' 'utfaq' @('14 days')
Go 'https://participant-support.usertesting.com/hc/en-us/articles/38745458217235-How-can-I-join-the-UserTesting-Network' 'utjoin' @('practice test')
Go 'https://help.usertesting.com/hc/en-us/articles/11880389286429-Which-countries-can-I-test-in' 'utc' @('Nigeria')
Go 'https://preply.com/en/teach' 'pr' @() 1
Dump-Names 'pr'
Go 'https://gotranscript.com/yoruba-transcription-job' 'gty' @('How much do Yoruba')
$h = Hl-Center; if ($h) { Click $h[0] $h[1]; Start-Sleep -Seconds 2; Shot 'gty_open' }
Find-Text 'audio minute' 'gty_rate'
Find-Text 'Payouts are' 'gty_fri'
Find-Text 'weekly' 'gty_week'
Go 'https://help.fiverr.com/hc/en-us/articles/34069565843985-How-Fiverr-works-for-freelancers' 'fvhow' @('80', 'clearing', 'Gigs')
Close-Edge
Save-Log
