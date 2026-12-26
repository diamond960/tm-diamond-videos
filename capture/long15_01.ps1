. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# long15 (Fiverr: how to set up a gig that gets orders): official public Fiverr help pages in Edge, no sign-ins, cookie boxes declined
function No-Cookies {
  foreach ($p in '^Reject optional$', '^Reject all$', '^Reject All$', '^Decline', '^Only (essential|necessary)', '^Accept only essential', '^Essential( cookies)? only', '^Use necessary', '^Necessary only', '^Reject', '^Deny', '^Close this dialog$', '^Close cookie', '^Close Cookie') {
    $r = Find-Anywhere $p
    if ($r -and $r.y -gt 90 -and $r.y -lt 690) { Write-Host "cookie box: $($r.name) $($r.x),$($r.y)"; $c = Center $r; Click $c[0] $c[1]; Start-Sleep -Seconds 2; return }
  }
  Write-Host 'cookie box: none found'
}
function Go([string]$Url, [string]$Label, [string[]]$Finds = @(), [int]$Pages = 0) {
  Open-Web $Url 15
  if (Is-Wall) { Shot ($Label + '_wall') @{} 'bot check shown - skipping'; return }
  No-Cookies
  [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Milliseconds 800
  Shot ($Label + '_100'); if ($Pages) { Page-Shots $Label $Pages }
  $n = 0
  foreach ($f in $Finds) { $n++; Find-Text $f ("{0}_f{1}" -f $Label, $n) }
}
Init-Capture 'long15_01' 1280 720
$S = 'https://help.fiverr.com/hc/en-us/articles/'
Go 'https://www.fiverr.com/' 'fv' @() 1
Go ($S + '360050063113') 'acct' @('at least 18 years of age', 'Become a Seller', 'one freelancer account', 'subject to approval') 1
Go ($S + '34069565843985') 'how' @('80% of the', '14-day clearing period', 'have 14 days to withdraw') 1
Go ($S + '360010451397') 'gig' @('only available on desktop', 'up to five tags', 'Basic, Standard, and Premium', 'minimum starting price is', 'at least one image', 'up to 4 Gigs', 'phone verification before publishing', '1,200 characters', 'after the Gig is published') 4
Go ($S + '360010452317') 'best' @('strong verb', 'Gigs with videos perform better', 'Keep all business communication on Fiverr', 'Do not ask clients for positive reviews') 1
Go ($S + '360010530058') 'wd' @('at least 18 years old to withdraw', 'cannot cancel or reverse', '24 hours after') 3
Go ($S + '14257019400465') 'pay' @('availability depends on your country', 'Add payout method') 2
Go ($S + '34551010553489') 'res' @('not available to citizens', 'sharing personal contact details', 'fake name') 1
Go 'https://www.payoneer.com/get-paid-by-fiverr/' 'pyf' @('1 USD fee', 'can take 72 hours') 1
Close-Edge
Save-Log
