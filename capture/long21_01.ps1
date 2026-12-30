. "$PSScriptRoot/../engine/wincap.ps1"
# long/21 "ipconfig: who broke the internet?" - every result is real. "Test Cable" is a real isolated switch with no DHCP server, so Windows gives it a real 169.254 address.
$ErrorActionPreference = 'Continue'
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W2 { [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c); }
"@
function Hide-Agent {
  Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'hosted-compute-agent|runner|actions' } | ForEach-Object { [void][W2]::ShowWindow($_.MainWindowHandle, 0) }
}
function Send-Text([string]$T) {
  $sb = ''
  foreach ($ch in $T.ToCharArray()) { $k = [string]$ch; if ('+^%~(){}[]'.Contains($k)) { $k = '{' + $k + '}' }; $sb += $k }
  [System.Windows.Forms.SendKeys]::SendWait($sb); Start-Sleep -Milliseconds 500
}
function Enter-Key { [System.Windows.Forms.SendKeys]::SendWait('{ENTER}') }
function Clear-Con { Send-Text 'cls'; Enter-Key; Start-Sleep -Milliseconds 700 }
function Run([string]$Cmd, [string]$Label, [int]$Wait = 3, [bool]$Clear = $true) {
  if ($Clear) { Clear-Con }
  $half = [Math]::Max(3, [int]($Cmd.Length / 2))
  Send-Text $Cmd.Substring(0, $half); Shot "${Label}_h"
  Send-Text $Cmd.Substring($half); Shot "${Label}_t"
  Enter-Key; Start-Sleep -Seconds $Wait
  Shot "${Label}_r"
}

# ---- a network port that nobody answers
try { Import-Module Hyper-V -ErrorAction Stop } catch { Write-Host "HV module: $_"; try { Install-WindowsFeature Hyper-V-PowerShell | Out-Null; Import-Module Hyper-V } catch { Write-Host $_ } }
$ok = $false
try { New-VMSwitch -Name 'Test' -SwitchType Internal -ErrorAction Stop | Out-Null; Start-Sleep 5; Get-NetAdapter | Where-Object Name -like '*(Test)*' | Rename-NetAdapter -NewName 'Test Cable'; $ok = $true } catch { Write-Host "switch: $_" }
Write-Host "TEST ADAPTER: $ok"
Get-NetAdapter | Format-Table Name, Status, InterfaceDescription | Out-String | Write-Host
New-Item 'HKCU:\Console' -Force -ErrorAction SilentlyContinue | Out-Null
Set-ItemProperty 'HKCU:\Console' FaceName 'Consolas'; Set-ItemProperty 'HKCU:\Console' FontFamily 54 -Type DWord
Set-ItemProperty 'HKCU:\Console' FontSize 0x001A0000 -Type DWord; Set-ItemProperty 'HKCU:\Console' FontWeight 400 -Type DWord
Set-ItemProperty 'HKCU:\Console' ScreenBufferSize 0x232800C8 -Type DWord
Init-Capture 'long21_01' 1280 720
try { Set-DarkMode } catch { Write-Host $_ }
Hide-Agent
New-Item -ItemType Directory -Force captures/long21_01 | Out-Null
ipconfig | Out-File -Encoding utf8 captures/long21_01/ipconfig.txt
ipconfig /all | Out-File -Encoding utf8 captures/long21_01/ipconfig_all.txt
# open it the way a viewer does
Move-To 900 300
Shot 'desk'
Key-Combo @($VK.WIN); Start-Sleep -Seconds 3; Shot 'start'
Send-Text 'cm'; Start-Sleep 1; Send-Text 'd'; Start-Sleep -Seconds 4; Shot 'start_cmd'
[System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep 1; [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep 1
$p = Start-Process conhost.exe -ArgumentList 'cmd.exe /k "title Command Prompt & cd /d C:\Users\Public & prompt C:\$G & cls"' -PassThru
Start-Sleep -Seconds 4
Key-Combo @($VK.WIN, 0x26); Start-Sleep -Seconds 2
Hide-Agent
Move-To 1270 400
Shot 'blank'
Run 'ip config' 'typo' 2
Run 'ipconfig' 'main' 4
Run 'ipconfig | findstr Gateway' 'gw' 3
Run 'ipconfig /all | findstr DNS' 'dns' 3
Run 'ipconfig /all | clip' 'clip' 4
Run 'ipconfig /flushdns' 'flush' 3
Run 'ipconfig /renew "Test Cable"' 'renew' 75
Run 'ipconfig /all' 'all' 4
1..4 | ForEach-Object { [System.Windows.Forms.SendKeys]::SendWait('^{UP}'); }
Start-Process notepad; Start-Sleep -Seconds 5; Key-Combo @($VK.WIN, 0x26); Start-Sleep 1
ipconfig /all | clip; Start-Sleep 1
[System.Windows.Forms.SendKeys]::SendWait('^v'); Start-Sleep -Seconds 2; Shot 'paste_end'
[System.Windows.Forms.SendKeys]::SendWait('^{HOME}'); Start-Sleep 1; Shot 'paste_top'
1..5 | ForEach-Object { [System.Windows.Forms.SendKeys]::SendWait('{PGDN}'); Start-Sleep 1; Shot "paste_$_" }
Save-Log
