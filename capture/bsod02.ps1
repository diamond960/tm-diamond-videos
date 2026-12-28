# bsod02: the two admin commands that need more time (chkdsk took ~6.5 min, sfc runs after it).
# Opens Command Prompt as administrator from Start search ("command prompt", so it is the best match - "cmd" matched
# Git CMD on this PC). 1280x720, Windows Terminal maximised, text enlarged.
. "$PSScriptRoot/../engine/wincap.ps1"
Init-Capture 'bsod02' 1280 720
Set-DarkMode
function Send([string]$s) { [System.Windows.Forms.SendKeys]::SendWait($s); Start-Sleep -Milliseconds 300 }
function Clear-Term { Send 'cls'; Send '{ENTER}'; Start-Sleep -Milliseconds 700 }
function Shots-Until([string]$Proc, [string]$Label, [int]$MaxSec, [int[]]$At) {
  $t0 = Get-Date; $k = 0
  while ($true) {
    Start-Sleep -Milliseconds 500
    $el = ((Get-Date) - $t0).TotalSeconds
    if ($k -lt $At.Count -and $el -ge $At[$k]) { Shot $Label @{} ("t=" + [int]$el); $k++ }
    if ($el -gt 4 -and -not (Get-Process $Proc -ErrorAction SilentlyContinue)) { break }
    if ($el -gt $MaxSec) { Write-Host "$Proc still running after $MaxSec s"; break }
  }
  Start-Sleep -Seconds 1
}

Shot 'adm_desktop'
Key-Combo @($VK.WIN)
Start-Sleep -Seconds 2
Shot 'adm_start'
Type-Shots 'command prompt' 'adm_search_type'
Start-Sleep -Seconds 3
Shot 'adm_search'
Dump-Names 'adm_search'
$runas = Find-Anywhere '^Run as administrator$'
if (-not $runas) { $runas = @{ x = 640; y = 409; w = 180; h = 26; name = 'fallback position' } }
$c = Center $runas
Move-To ($c[0] - 80) ($c[1] - 60); Start-Sleep -Milliseconds 300
Move-To $c[0] $c[1]
Shot 'adm_hover' @{ runas = $runas }
Click $c[0] $c[1]
Start-Sleep -Seconds 6
Dismiss-Popups
Key-Combo @($VK.WIN, 0x26)
Start-Sleep -Seconds 1
Shot 'adm_open_small'
Send '^{ADD}'; Send '^{ADD}'; Send '^{ADD}'
Start-Sleep -Seconds 1
Shot 'adm_open'
Save-Log
# make sure the typing goes to the terminal
$fg = Get-FgRect
if ($fg.title -notmatch 'Administrator') { Write-Host "foreground is '$($fg.title)' - stopping"; Save-Log; return }

# ---- DISM, then SFC, then a disk check that only reads
Clear-Term
Shot 'dism_clean'
Type-Shots 'DISM /Online /Cleanup-Image /RestoreHealth' 'dism_type'
Send '{ENTER}'
Shots-Until 'dism' 'dism_run' 600 @(2, 6, 12, 25, 45, 70, 100, 150, 220, 300, 400)
Shot 'dism_result'
Save-Log
if (Get-Process dism -ErrorAction SilentlyContinue) { Write-Host 'dism still running'; return }
Clear-Term
Type-Shots 'sfc /scannow' 'sfc_type'
Send '{ENTER}'
Shots-Until 'sfc' 'sfc_run' 600 @(3, 8, 20, 45, 90, 150, 240, 360, 480)
Shot 'sfc_result'
Save-Log
if (Get-Process sfc -ErrorAction SilentlyContinue) { Write-Host 'sfc still running'; return }
Clear-Term
Type-Shots 'chkdsk C: /scan' 'chk_type'
Send '{ENTER}'
Shots-Until 'chkdsk' 'chk_run' 300 @(2, 6, 12, 25, 50, 100, 200)
Shot 'chk_result'
Save-Log
