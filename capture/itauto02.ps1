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

Init-Capture 'itauto02' 1280 720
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

Start-Process notepad; Start-Sleep -Seconds 4
Focus-P notepad; Place-Foreground 60 30 1100 620
[System.Windows.Forms.Clipboard]::SetText($bat); Send '^v' 1500
Send '^{HOME}' 500
Send '^s' 3000
Send '^a' 300; Send 'C:\IT\' 300; Send '{ENTER}' 2500
Shot 'saveas_it'
Send '^a' 300; Send 'maintenance.bat' 700; Shot 'saveas_name'
$t = Find-RectLike 'Save as type' 'ComboBox'
if ($t) { $c = Center $t; Click $c[0] $c[1]; Start-Sleep -Milliseconds 900 } else { Send '%t' 500; Send '%{DOWN}' 800 }
Shot 'saveas_list' @{ type = $t } (Note $t)
Send '{DOWN}' 500; Send '{ENTER}' 900
Shot 'saveas_all'
Send '%n' 400; Shot 'saveas_all2'
Dump-Names 'saveas_all'
Send '%s' 2500; Shot 'np_saved'
Get-ChildItem C:\IT | Out-String | Write-Host
Get-Process notepad -ErrorAction SilentlyContinue | Stop-Process -Force
Save-Log
