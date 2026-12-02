# long05 (make money with AI): public web pages in Edge on the capture PC (no sign-ins). Dot-source after wincap.ps1.
function Close-Edge {
  # close Edge cleanly so the next start shows no "Restore pages - Microsoft Edge closed unexpectedly" bubble
  Get-Process msedge -ErrorAction SilentlyContinue | ForEach-Object { try { [void]$_.CloseMainWindow() } catch { } }
  Start-Sleep -Seconds 3
  Get-Process msedge -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
  Start-Sleep -Seconds 1
  $pf = Join-Path $env:LOCALAPPDATA 'Microsoft\Edge\User Data\Default\Preferences'
  if (Test-Path $pf) {
    $t = [IO.File]::ReadAllText($pf)
    $t = $t -replace '"exit_type":"Crashed"', '"exit_type":"Normal"' -replace '"exited_cleanly":false', '"exited_cleanly":true'
    [IO.File]::WriteAllText($pf, $t)
  }
}
function Open-Web([string]$Url, [int]$Wait = 14) {
  Close-Edge
  Start-Process 'msedge.exe' -ArgumentList '--no-first-run','--no-default-browser-check','--hide-crash-restore-bubble','--start-maximized',$Url
  Start-Sleep -Seconds $Wait
  Dismiss-Popups
}
function Is-Wall {
  $w = Find-Anywhere '(verify you are human|are you a robot|security check|just a moment|unusual traffic|press & hold|press and hold|access denied|captcha|human verification|checking your browser)'
  if ($w) { Write-Host "WALL: $($w.name)"; return $true }
  return $false
}
function Zoom-In([int]$Times = 2) {
  for ($i = 0; $i -lt $Times; $i++) { [System.Windows.Forms.SendKeys]::SendWait('^{ADD}'); Start-Sleep -Milliseconds 400 }
  Start-Sleep -Seconds 2
}
function Esc-Keys([string]$t) {
  $o = ''
  foreach ($ch in $t.ToCharArray()) { $k = [string]$ch; if ('+^%~(){}[]'.Contains($k)) { $k = '{' + $k + '}' }; $o += $k }
  return $o
}
function Find-Text([string]$Text, [string]$Label) {
  # Edge find bar: jumps to the text and highlights it on the real page
  [System.Windows.Forms.SendKeys]::SendWait('^f'); Start-Sleep -Milliseconds 800
  [System.Windows.Forms.SendKeys]::SendWait('^a'); Start-Sleep -Milliseconds 200
  [System.Windows.Forms.SendKeys]::SendWait((Esc-Keys $Text)); Start-Sleep -Milliseconds 600
  [System.Windows.Forms.SendKeys]::SendWait('{ENTER}'); Start-Sleep -Milliseconds 1200
  Shot $Label @{} "find:$Text"
  [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Milliseconds 700
  Shot ($Label + '_clean')
}
function Page-Shots([string]$Label, [int]$Count = 3) {
  for ($i = 1; $i -le $Count; $i++) { [System.Windows.Forms.SendKeys]::SendWait('{PGDN}'); Start-Sleep -Seconds 2; Shot ("{0}_pg{1}" -f $Label, $i) }
  [System.Windows.Forms.SendKeys]::SendWait('^{HOME}'); Start-Sleep -Seconds 1
}
function Try-Site([string]$Url, [string]$Label, [int]$Zoom = 0, [int]$Pages = 2) {
  Open-Web $Url
  Shot ($Label + '_loaded')
  if (Is-Wall) { Shot ($Label + '_wall') @{} 'bot check shown - stopping this site'; return $false }
  Start-Sleep -Seconds 3
  Shot ($Label + '_100')
  if ($Zoom -gt 0) { Zoom-In $Zoom; Shot ($Label + '_zoom') }
  Page-Shots $Label $Pages
  return $true
}
function Hl-Center {
  # centre of Edge's orange find highlight on the real screen (or $null)
  $bd = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
  $bmp = New-Object System.Drawing.Bitmap $bd.Width, $bd.Height
  $gr = [System.Drawing.Graphics]::FromImage($bmp)
  $gr.CopyFromScreen($bd.Location, [System.Drawing.Point]::Empty, $bd.Size)
  $sx = 0; $sy = 0; $cnt = 0
  for ($yy = 110; $yy -lt $bd.Height - 60; $yy += 3) {
    for ($xx = 0; $xx -lt $bd.Width; $xx += 3) {
      $c = $bmp.GetPixel($xx, $yy)
      if ($c.R -ge 248 -and $c.G -ge 138 -and $c.G -le 162 -and $c.B -ge 30 -and $c.B -le 66) { $sx += $xx; $sy += $yy; $cnt++ }
    }
  }
  $gr.Dispose(); $bmp.Dispose()
  if ($cnt -lt 5) { Write-Host 'no highlight found'; return $null }
  return @([int]($sx / $cnt), [int]($sy / $cnt))
}
function Find-Click([string]$Text, [int]$Nth, [string]$Label) {
  # find the Nth match, then click it (opens a collapsed section on Google Help pages)
  [System.Windows.Forms.SendKeys]::SendWait('^f'); Start-Sleep -Milliseconds 800
  [System.Windows.Forms.SendKeys]::SendWait('^a'); Start-Sleep -Milliseconds 200
  [System.Windows.Forms.SendKeys]::SendWait((Esc-Keys $Text)); Start-Sleep -Milliseconds 600
  for ($i = 0; $i -lt $Nth; $i++) { [System.Windows.Forms.SendKeys]::SendWait('{ENTER}'); Start-Sleep -Milliseconds 900 }
  Start-Sleep -Milliseconds 600
  Shot $Label @{} "find:$Text #$Nth"
  $pt = Hl-Center
  [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Milliseconds 700
  if ($pt) { Click $pt[0] $pt[1]; Start-Sleep -Seconds 2; Shot ($Label + '_open') @{ click = @{ x = $pt[0]; y = $pt[1] } } }
}
