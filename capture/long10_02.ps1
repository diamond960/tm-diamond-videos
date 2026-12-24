. "$PSScriptRoot/../engine/wincap.ps1"
# long/10 "First day on the IT help desk: 12 tickets, 12 commands" - every command really runs on the capture PC.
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
# ---- demo files and a demo user (the "office")
$H = 'C:\HelpDesk'; New-Item -ItemType Directory -Force $H, "$H\Shared", "$H\OldPC\Photos", "$H\OldPC\Work", "$H\NewPC", 'C:\Users\Public\Documents\Old\2024' | Out-Null
'x' * 4000 | Set-Content 'C:\Users\Public\Documents\Old\2024\budget_final_v2.xlsx'
'x' * 3000 | Set-Content "$H\Shared\payroll.xlsx"
1..6 | ForEach-Object { 'p' * 20000 | Set-Content "$H\OldPC\Photos\photo$_.jpg" }
'report.docx','clients.xlsx','notes.txt' | ForEach-Object { 'w' * 9000 | Set-Content "$H\OldPC\Work\$_" }
$rows = 1..400 | ForEach-Object { $t = (Get-Date '2026-12-21 08:00').AddSeconds($_ * 21).ToString('HH:mm:ss')
  if ($_ -eq 118) { "$t ERROR Database connection lost" } elseif ($_ -eq 263) { "$t ERROR Disk is full on drive D:" } elseif ($_ -eq 391) { "$t Error Backup did not finish" } else { "$t INFO Request $_ completed" } }
$rows | Set-Content -Encoding ascii "$H\server.log"
$pw = ConvertTo-SecureString ('Tm!' + [guid]::NewGuid().ToString('N').Substring(0, 14)) -AsPlainText -Force
New-LocalUser -Name sarah -Password $pw -FullName 'Sarah' -ErrorAction SilentlyContinue | Out-Null
Disable-LocalUser sarah
icacls "$H\Shared\payroll.xlsx" /inheritance:r /grant 'Administrators:F' | Out-Null
$py = (Get-Command python).Source; $pyDir = Split-Path $py
cmd /c "mklink /J C:\Python `"$pyDir`"" | Out-Null
$srv = Start-Process C:\Python\python.exe -ArgumentList '-m http.server 8080' -WorkingDirectory $H -WindowStyle Hidden -PassThru
Set-Service Spooler -StartupType Automatic -ErrorAction SilentlyContinue; Start-Service Spooler -ErrorAction SilentlyContinue
# ---- big readable console
New-Item 'HKCU:\Console' -Force -ErrorAction SilentlyContinue | Out-Null
Set-ItemProperty 'HKCU:\Console' FaceName 'Consolas'; Set-ItemProperty 'HKCU:\Console' FontFamily 54 -Type DWord
Set-ItemProperty 'HKCU:\Console' FontSize 0x001C0000 -Type DWord; Set-ItemProperty 'HKCU:\Console' FontWeight 400 -Type DWord

Init-Capture 'long10_02' 1280 720
try { Set-DarkMode } catch { Write-Host $_ }
Hide-Agent
$p = Start-Process conhost.exe -ArgumentList 'cmd.exe /k "title Command Prompt & cd /d C:\HelpDesk & set PATH=C:\Windows\System32;C:\Windows & cls"' -PassThru
Start-Sleep -Seconds 4
Key-Combo @($VK.WIN, 0x26); Start-Sleep -Seconds 2
Hide-Agent
Move-To 1270 400
Shot 'blank'
# 1 boot time
Run 'systeminfo | find "Boot Time"' 't1' 15
# 2 who / where
Run 'hostname' 't2a' 2
Run 'whoami' 't2b' 2 $false
# 3 printer
Run 'net stop spooler' 't3a' 6
Run 'net start spooler' 't3b' 6 $false
# 4 login
Run 'net user sarah | more' 't4a' 3
[System.Windows.Forms.SendKeys]::SendWait(' '); Start-Sleep 1; [System.Windows.Forms.SendKeys]::SendWait(' '); Start-Sleep 1
Run 'net user sarah /active:yes' 't4b' 3
Run 'net user sarah | find "active"' 't4c' 3 $false
# 5 site down?
Run 'curl -I https://www.microsoft.com' 't5a' 5
Run 'curl -I https://www.my-broken-shop.com' 't5b' 6 $false
# 6 dns
Run 'nslookup youtube.com' 't6a' 5
Run 'nslookup youtube.com 8.8.8.8' 't6b' 5
# 7 lost file
Run 'dir C:\Users\*budget* /s /b' 't7' 80
# 8 port in use
Run 'netstat -ano | findstr :8080' 't8a' 5
$own = (Get-NetTCPConnection -LocalPort 8080 -State Listen | Select-Object -First 1).OwningProcess
Run "tasklist /fi `"PID eq $own`"" 't8b' 4 $false
Run "taskkill /pid $own /f" 't8c' 3 $false
# 9 access denied
Run 'icacls Shared\payroll.xlsx' 't9a' 3
Run 'icacls Shared\payroll.xlsx /grant sarah:R' 't9b' 3 $false
Run 'icacls Shared\payroll.xlsx' 't9c' 3 $false
# 10 not recognized
Run 'python --version' 't10a' 3
Run 'where python' 't10b' 3 $false
Run 'set PATH=%PATH%;C:\Python' 't10c' 2 $false
Run 'where python' 't10d' 3 $false
Run 'python --version' 't10e' 3 $false
# 11 log
Run 'type server.log' 't11a' 5
Run 'findstr /n /i "error" server.log' 't11b' 3
# 12 robocopy
Run 'robocopy OldPC NewPC /E' 't12a' 5
'my resume' | Set-Content "$H\NewPC\resume.docx"
Run 'robocopy OldPC NewPC /MIR /L /NJH' 't12b' 5
Run 'robocopy OldPC NewPC /MIR /L /NJH /NJS' 't12c' 4
# bonus
Run 'ipconfig /all | clip' 'b1' 4
Start-Process notepad; Start-Sleep -Seconds 5; Key-Combo @($VK.WIN, 0x26); Start-Sleep 1
[System.Windows.Forms.SendKeys]::SendWait('^v'); Start-Sleep -Seconds 2; [System.Windows.Forms.SendKeys]::SendWait('^{HOME}'); Start-Sleep 1
Shot 'b1_paste'
Save-Log
