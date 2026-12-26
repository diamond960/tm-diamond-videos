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
function Open-Find([string]$Url, [string]$Label, [string]$Tab, [string[]]$Finds, [int]$Nth = 1) {
  Open-Web $Url 15
  if (Is-Wall) { Shot ($Label + '_wall') @{} 'bot check shown - skipping'; return }
  No-Cookies
  [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Milliseconds 800
  if ($Tab) { Find-Click $Tab $Nth ($Label + '_tab') }
  $n = 0
  foreach ($f in $Finds) { $n++; Find-Text $f ("{0}_f{1}" -f $Label, $n) }
}
Init-Capture 'long15_02' 1280 720
$S = 'https://help.fiverr.com/hc/en-us/articles/'
Open-Web ($S + '34069565843985') 15; No-Cookies; Shot 'how_top'; Page-Shots 'how' 7
$G = $S + '360010451397'
Open-Find $G 'tags' 'Tags' @('five tags', 'five words')
Open-Find $G 'cat' 'Category type' @('change the category', 'after the Gig is published')
Open-Find $G 'price' 'Price' @('minimum starting price', '$5')
Open-Find $G 'pub' 'Step 6: Publish' @('phone verification', 'before publishing') 2
Open-Web $G 15; No-Cookies; Shot 'gig_top'; Page-Shots 'gig' 9
$B = $S + '360010452317'
Open-Find $B 'title' 'Gig title' @('strong verb', 'relevant keyword')
Open-Find $B 'comm' 'Communicate professionally' @('business communication', 'positive reviews')
Open-Find $B 'price2' 'Pricing your Gig' @('80%') 2
$R = $S + '47982844549905'
Open-Find $R 'off' 'Off-platform communication, payment' @('contact details', 'outside')
Open-Find $R 'img' 'Contact info/URL in Gig images' @('contact', 'images')
Open-Find $R 'fake' 'Fake identity' @('fake name', 'location')
Open-Web ($S + '34551010553489') 15; No-Cookies; Shot 'res_top'; Page-Shots 'res' 4
Open-Find ($S + '360010530058') 'wdx' '' @('reverse', 'PayPal')
Close-Edge
Save-Log
