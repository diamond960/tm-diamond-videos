. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# long14 (Upwork from zero to your first withdrawal in Nigeria): official public Upwork pages in Edge, no sign-ins, cookie boxes declined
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
Init-Capture 'long14_01' 1280 720
$S = 'https://support.upwork.com/hc/en-us/articles/'
Go 'https://www.upwork.com/' 'up' @() 1
Go ($S + '211067778') 'elig' @('18 years old', 'not permitted to register')
Go 'https://www.upwork.com/resources/upwork-for-beginners' 'beg' @('real photograph', 'At least one portfolio', 'profile title') 1
Go ($S + '360001176427') 'ver' @('photo, signature', 'seven days', 'submit proposals') 1
Go 'https://www.upwork.com/resources/is-upwork-free' 'free' @('10 Upwork Connects', '0.15 each') 1
Go ($S + '211062898') 'con' @('0.15 USD each', 'base proposal cost', 'qualifying Connects purchase', 'expires one year', 'invitation')
Go ($S + '360052511133') 'circ' @('outside communication', 'outside Upwork violates', 'permanent closure')
Go ($S + '211067668') 'safe' @('never request money upfront')
Go ($S + '211063718') 'fixed' @('fund each milestone', '14 days to approve', 'five-day security hold')
Go ($S + '211063668') 'hourly' @('10 days after', 'following Wednesday')
Go ($S + '211062538') 'fee' @('0% to 15%', 'fixed and won')
Go ($S + '211063938') 'w8' @('before you can withdraw', '30%')
Go ($S + '211060578') 'dlb' @('0.99', '5 USD or higher', 'Nigeria', 'four business days')
Go ($S + '211063888') 'dlbhow' @('Nigeria (NGN)', 'three days', 'match')
Close-Edge
Save-Log
