. "$PSScriptRoot/../engine/wincap.ps1"
# Short: automate daily IT maintenance - one .bat file (clear temp, update + scan with Defender, disk space, log) + Task Scheduler.
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W2 { [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c); [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h); }
"@
function Hide-Agent {
  Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'hosted-compute-agent|runner|actions' } |
    ForEach-Object { [void][W2]::ShowWindow($_.MainWindowHandle, 0) }
}
function Send([string]$K, [int]$Ms = 700) { [System.Windows.Forms.SendKeys]::SendWait($K); Start-Sleep -Milliseconds $Ms }
function Focus-P([string]$P) { $q = Get-Process $P -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1; if ($q) { [void][W2]::SetForegroundWindow($q.MainWindowHandle); Start-Sleep -Milliseconds 700 } }
function Btn([string]$Pat, [string]$Type = 'Button') {
  $b = Find-RectLike $Pat $Type
  if ($b) { $c = Center $b; Click $c[0] $c[1]; Start-Sleep -Milliseconds 1500 } else { Write-Host "no $Type $Pat" }
  return $b
}
function Note($r) { return ($r | ConvertTo-Json -Compress) }

Init-Capture 'itauto01' 1280 720
Set-DarkMode
Hide-Agent
New-Item -ItemType Directory -Force -Path 'C:\IT' | Out-Null
Remove-Item 'C:\IT\*' -Force -ErrorAction SilentlyContinue
$bat = @'
@echo off
echo ==== %date% %time% ==== >> C:\IT\log.txt

rem 1. Clear temp files
del /q /f /s "%TEMP%\*" >nul 2>&1

rem 2. Update the antivirus, then quick scan
cd /d "%ProgramFiles%\Windows Defender"
MpCmdRun.exe -SignatureUpdate >> C:\IT\log.txt
MpCmdRun.exe -Scan -ScanType 1 >> C:\IT\log.txt

rem 3. Write down the free space
fsutil volume diskfree C: >> C:\IT\log.txt
'@
Get-Service WinDefend -ErrorAction SilentlyContinue | Format-List Name, Status, StartType | Out-String | Write-Host
(Get-MpComputerStatus -ErrorAction SilentlyContinue | Select-Object AMServiceEnabled, AntivirusEnabled, RealTimeProtectionEnabled, AntivirusSignatureLastUpdated | Format-List | Out-String) | Write-Host

# 1) Notepad: paste the file, save as maintenance.bat (All files)
Start-Process notepad; Start-Sleep -Seconds 4
Focus-P notepad; Place-Foreground 60 30 1100 620
[System.Windows.Forms.Clipboard]::SetText($bat); Send '^v' 1500
Send '^{HOME}' 500
Shot 'np_text'
Send '^s' 3000
Dump-Names 'saveas'; Shot 'saveas'
Send '^a' 300; Send 'C:\IT\maintenance.bat' 600
$t = Find-RectLike 'Save as type' 'ComboBox'
Send '%t' 700; Send 'a' 500; Send '{ENTER}' 700
Shot 'saveas_all' @{ type = $t } (Note $t)
Dump-Names 'saveas_all'
$sv = Btn '^Save$'; Start-Sleep -Seconds 2
Shot 'np_saved'
Get-ChildItem C:\IT | Out-String | Write-Host
if (-not (Test-Path 'C:\IT\maintenance.bat')) { Write-Host 'SAVE FAILED - writing the same file'; Set-Content -Path 'C:\IT\maintenance.bat' -Value $bat -Encoding ascii; Send '{ESC}' }
Get-Process notepad -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Process explorer.exe 'C:\IT'; Start-Sleep -Seconds 4; Place-Foreground 120 40 1000 600; Start-Sleep -Seconds 1; Shot 'folder'
(New-Object -ComObject Shell.Application).Windows() | ForEach-Object { try { $_.Quit() } catch { } }

# 2) Start > Task Scheduler
Key-Combo @($VK.WIN); Start-Sleep -Seconds 2; Send 'task scheduler' 4000; Shot 'start_ts'
Send '{ESC}' 700; Send '{ESC}' 500
Start-Process taskschd.msc; Start-Sleep -Seconds 12; Hide-Agent
Focus-P mmc; Key-Combo @($VK.WIN, 0x26); Start-Sleep -Seconds 3; Focus-P mmc
Dump-Names 'ts'
$cb = Find-RectLike 'Create Basic Task'
Shot 'ts' @{ cb = $cb } (Note $cb)
if ($cb) { $c = Center $cb; Click $c[0] $c[1]; Start-Sleep -Seconds 3 }
if (-not (Find-RectLike '^Next' 'Button')) { Write-Host 'menu fallback'; Focus-P mmc; Send '%a' 800; Shot 'ts_menu'; Send 'b' 3000 }
Dump-Names 'w1'; Shot 'w1'
Send 'Daily maintenance' 700; Shot 'w1_named'
Btn '^Next' | Out-Null; Dump-Names 'w2'; Shot 'w2'
Btn '^Daily$' 'RadioButton' | Out-Null; Shot 'w2_daily'
Btn '^Next' | Out-Null; Dump-Names 'w3'; Shot 'w3'
# time 1:00 PM: hour, minute, second, AM/PM in the time picker
$tp = Find-RectLike '^Start|time' 'Pane'
Btn '^Next' | Out-Null; Dump-Names 'w4'; Shot 'w4'
Btn '^Start a program$' 'RadioButton' | Out-Null
Btn '^Next' | Out-Null; Dump-Names 'w5'; Shot 'w5'
$ed = Find-RectLike 'Program/script' 'Edit'
if ($ed) { $c = Center $ed; Click $c[0] $c[1] }
Send 'C:\IT\maintenance.bat' 700; Shot 'w5_path' @{ ed = $ed } (Note $ed)
Btn '^Next' | Out-Null; Dump-Names 'w6'
$op = Btn 'Open the Properties' 'CheckBox'
$fn = Find-RectLike '^Finish$' 'Button'
Shot 'w6_open' @{ op = $op; fin = $fn } (Note $op)
Btn '^Finish$' | Out-Null; Start-Sleep -Seconds 3

# 3) Properties: highest privileges, Conditions (AC power), Settings (missed start)
Dump-Names 'p_general'; Shot 'p_general'
$hp = Btn 'highest privileges' 'CheckBox'; Shot 'p_general_hp' @{ hp = $hp } (Note $hp)
Btn '^Triggers$' 'TabItem' | Out-Null; Shot 'p_triggers'
Btn '^Conditions$' 'TabItem' | Out-Null; Dump-Names 'p_cond'
$ac = Find-RectLike 'only if the computer is on AC' 'CheckBox'
Shot 'p_cond' @{ ac = $ac } (Note $ac)
Btn 'only if the computer is on AC' 'CheckBox' | Out-Null; Shot 'p_cond_off' @{ ac = $ac } (Note $ac)
Btn '^Settings$' 'TabItem' | Out-Null; Dump-Names 'p_set'
$ms = Find-RectLike 'as soon as possible after' 'CheckBox'
Shot 'p_set' @{ ms = $ms } (Note $ms)
Btn 'as soon as possible after' 'CheckBox' | Out-Null; Shot 'p_set_on' @{ ms = $ms } (Note $ms)
Btn '^OK$' | Out-Null; Start-Sleep -Seconds 3
Shot 'p_ok'; Dump-Names 'p_ok'
(Get-ScheduledTask -TaskName 'Daily maintenance' -ErrorAction SilentlyContinue | Select-Object TaskName, State, @{n='rl';e={$_.Principal.RunLevel}}, @{n='bat';e={$_.Settings.DisallowStartIfOnBatteries}}, @{n='missed';e={$_.Settings.StartWhenAvailable}} | Format-List | Out-String) | Write-Host

# 4) Task Scheduler Library > Daily maintenance > Run
Focus-P mmc
$lib = Btn 'Task Scheduler Library' 'TreeItem'; Start-Sleep -Seconds 3
Dump-Names 'lib'; Shot 'lib'
$row = Find-RectLike '^Daily maintenance' 
if ($row) { $c = Center $row; Click $c[0] $c[1]; Start-Sleep -Seconds 1; Right-Click $c[0] $c[1]; Start-Sleep -Seconds 1 }
$rn = Find-Anywhere '^R(&)?un$'
Shot 'lib_ctx' @{ row = $row; run = $rn } (Note $rn)
if ($rn) { $c = Center $rn; Click $c[0] $c[1] } else { Send '{ESC}'; Start-ScheduledTask -TaskName 'Daily maintenance' }
Start-Sleep -Seconds 4; Shot 'running'
for ($i = 0; $i -lt 420; $i += 5) { if ((Get-ScheduledTask -TaskName 'Daily maintenance' -ErrorAction SilentlyContinue).State -ne 'Running') { break }; Start-Sleep -Seconds 5 }
Write-Host "finished after $i s"; (Get-ScheduledTaskInfo -TaskName 'Daily maintenance' -ErrorAction SilentlyContinue | Out-String) | Write-Host
Focus-P mmc; Send '{F5}' 4000; Shot 'lib_after'; Dump-Names 'lib_after'
Get-Content C:\IT\log.txt -ErrorAction SilentlyContinue | Tee-Object -FilePath (Join-Path $script:Out 'log_copy.txt') | Write-Host
Get-Process mmc -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Process notepad 'C:\IT\log.txt'; Start-Sleep -Seconds 4; Focus-P notepad; Place-Foreground 60 30 1100 620; Shot 'log'
Get-Process notepad -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Process explorer.exe 'C:\IT'; Start-Sleep -Seconds 4; Place-Foreground 120 40 1000 600; Start-Sleep -Seconds 1; Shot 'folder_after'
Save-Log
