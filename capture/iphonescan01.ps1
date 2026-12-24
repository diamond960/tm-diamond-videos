. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# Short: scan documents to PDF on iPhone with no app. Apple's own public support pages (their iPhone pictures and steps).
Init-Capture 'iphonescan01' 1280 720
function Go([string]$Url, [string]$Label, [string[]]$Finds = @(), [int]$Pages = 0) {
  Open-Web $Url 14
  if (Is-Wall) { Shot ($Label + '_wall'); return }
  [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Seconds 1
  Shot ($Label + '_100'); if ($Pages) { Page-Shots $Label $Pages }
  $i = 0; foreach ($f in $Finds) { $i++; Find-Text $f ("{0}_f{1}" -f $Label, $i) }
}
Go 'https://support.apple.com/en-us/108963' 'main' @('Use Files to scan', 'In the Files app', 'Auto mode', 'Keep Scan', 'Choose a location', 'Attachment button') 7
Go 'https://support.apple.com/guide/iphone/scan-text-and-documents-iphd81075862/ios' 'prev' @('Tap Scan Documents', 'as a PDF', 'additional pages') 2
Go 'https://support.apple.com/guide/iphone/scan-text-and-documents-iph653f28965/ios' 'notes' @('Scan a document into a note', 'saved as a PDF') 3
Go 'https://support.apple.com/guide/iphone/share-files-and-folders-in-icloud-drive-iph71eef6f69/ios' 'share' @('touch and hold') 1
Close-Edge
Save-Log
