. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# long17 (Lenovo laptop won't power on): official public Lenovo support pages in Edge, no sign-ins
function Site([string]$Url, [string]$Label, [string[]]$Finds = @(), [int]$Pages = 1) {
  Open-Web $Url 16
  if (Is-Wall) { Shot ($Label + '_wall') @{} 'bot check shown - skipping'; return }
  [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Milliseconds 800
  Shot ($Label + '_100')
  Page-Shots $Label $Pages
  $n = 0
  foreach ($f in $Finds) { $n++; Find-Text $f ("{0}_f{1}" -f $Label, $n) }
}
Init-Capture 'long17_01' 1280 720
Site 'https://pcsupport.lenovo.com/us/en/solutions/ht510410' 'np' @('Step 1', '10%', 'power drain', 'paper clip', 'at least 10 seconds', 'brightness') 1
Site 'https://pcsupport.lenovo.com/us/en/warranty-lookup' 'wl' @('serial number') 1
Site 'https://pcsupport.lenovo.com/us/en/solutions/ht062552' 'novo' @('Novo button is') 1
Close-Edge
Save-Log
