. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# long07 retake: ways 2-5 with Edge zoom reset first (Edge remembers zoom per site, so long07_01 kept zooming in)
function Ask-GPT([string]$Prompt, [string]$Label) {
  Open-Web 'https://chatgpt.com/' 15
  if (Is-Wall) { Shot ($Label + '_wall') @{} 'bot check shown - skipping'; return }
  [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Milliseconds 600
  Zoom-In 2
  Shot ($Label + '_empty')
  [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Milliseconds 300
  $i = 0
  while ($i -lt $Prompt.Length) {
    $chunk = $Prompt.Substring($i, [Math]::Min(6, $Prompt.Length - $i)); $i += 6
    [System.Windows.Forms.SendKeys]::SendWait((Esc-Keys $chunk)); Start-Sleep -Milliseconds 120
    Shot ($Label + '_typed')
  }
  [System.Windows.Forms.SendKeys]::SendWait('{ENTER}')
  foreach ($s in 1, 2, 3, 4, 6, 8, 11, 15) { Start-Sleep -Seconds 1; Shot ($Label + "_ans$s") }
}
Init-Capture 'long07_02' 1280 720

Ask-GPT 'Write 3 short hooks for a 30 second video clip about saving money' 'hooks'
Ask-GPT 'Write the text for a one page flyer: Glow Salon Christmas discount, 20 percent off braids' 'flyer'
Ask-GPT 'Rewrite this CV summary to sound professional: I am a hardworking graduate looking for a sales job' 'cv'
Ask-GPT 'Make an outline for a simple 30 day budget planner I can sell as a printable PDF' 'planner'
Close-Edge
Save-Log
