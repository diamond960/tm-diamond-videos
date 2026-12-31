param([string]$CapName = 'slowpc11')
. "$PSScriptRoot/../engine/wincap.ps1"
# Remote slow-PC video: a practice PC slowed on purpose in 3 ways (CPU hog, full disk, startup apps). Real before/after.
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W2 { [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c); [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h); }
"@
function Hide-Agent { Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'hosted-compute-agent|runner|actions' } | ForEach-Object { [void][W2]::ShowWindow($_.MainWindowHandle, 0) } }
function Send([string]$K, [int]$Ms = 700) { [System.Windows.Forms.SendKeys]::SendWait($K); Start-Sleep -Milliseconds $Ms }
function Focus-T([string]$P) { $q = Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match $P } | Select-Object -First 1; if ($q) { [void][W2]::SetForegroundWindow($q.MainWindowHandle); Start-Sleep -Milliseconds 700 } }
function Btn([string]$Pat, [string]$Type = '') { $b = Find-RectLike $Pat $Type; if ($b) { $c = Center $b; Click $c[0] $c[1]; Start-Sleep -Milliseconds 1500 } else { Write-Host "no $Type $Pat" }; return $b }
function Kill-P([string]$x) { Get-Process $x -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue; Start-Sleep 1 }
Init-Capture $CapName 1280 720
Set-DarkMode; Hide-Agent
$ErrorActionPreference = 'Continue'
$logf = Join-Path (Split-Path $PSScriptRoot) "captures/$CapName/times.txt"
"os: " + (Get-CimInstance Win32_OperatingSystem).Caption + " cores: " + $env:NUMBER_OF_PROCESSORS | Set-Content $logf
$z = 'C:\Program Files\7-Zip\7z.exe'
$dl = Join-Path $env:USERPROFILE 'Downloads'; New-Item -ItemType Directory -Force $dl | Out-Null
# the small job we time: zip the same 60 files
New-Item -ItemType Directory -Force C:\job | Out-Null
Get-ChildItem C:\Windows\System32\*.dll | Sort-Object Length -Descending | Select-Object -Skip 40 -First 60 | Copy-Item -Destination C:\job -ErrorAction SilentlyContinue
Add-Type -AssemblyName System.IO.Compression.FileSystem
function Time-Job([string]$t) { 1..3 | ForEach-Object { Remove-Item C:\job.zip -Force -ErrorAction SilentlyContinue; $m = (Measure-Command { [IO.Compression.ZipFile]::CreateFromDirectory('C:\job', 'C:\job.zip') }).TotalSeconds; Add-Content $logf ("{0}: {1:N2} s" -f $t, $m) } }
Time-Job 'healthy'
Shot 'desk'
# --- startup apps (Run keys for apps that are really installed)
$rk = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'; New-Item -Force $rk -ErrorAction SilentlyContinue | Out-Null
$apps = @{ 'Google Chrome' = 'C:\Program Files\Google\Chrome\Application\chrome.exe'; 'Firefox' = 'C:\Program Files\Mozilla Firefox\firefox.exe'; 'Edge' = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'; '7-Zip' = 'C:\Program Files\7-Zip\7zFM.exe'; 'Notepad++' = 'C:\Program Files\Notepad++\notepad++.exe'; 'Paint' = 'C:\Windows\System32\mspaint.exe'; 'VLC' = 'C:\Program Files\VideoLAN\VLC\vlc.exe' }
foreach ($k in $apps.Keys) { if (Test-Path $apps[$k]) { Set-ItemProperty $rk $k ('"' + $apps[$k] + '"') } }
# --- 1) CPU hog: 7-Zip packing a huge backup
Start-Process $z -ArgumentList 'a','-mx9','-mmt=on','C:\old-backup.7z','C:\Windows\System32','C:\Program Files' -WindowStyle Hidden
Start-Sleep 8; Time-Job 'cpu hog running'
Key-Combo @($VK.WIN, $VK.X); Start-Sleep 2; $d = Find-Anywhere '^Task Manager$'; Shot 'winx' @{ tm = $d }
if ($d) { $c = Center $d; Click $c[0] $c[1] } else { Send '{ESC}'; Start-Process taskmgr }
Start-Sleep 5; Shot 'tm_small'; Key-Combo @($VK.WIN, 0x26); Start-Sleep 3; Hide-Agent
Shot 'tm0'; Dump-Names 'tm0'
Btn '^Processes$' | Out-Null; Shot 'tm_proc'
$h = Find-RectLike '^CPU' 'HeaderItem'; if (-not $h) { $h = Find-RectLike '^CPU' }
Shot 'tm_hdr' @{ cpu = $h }
if ($h) { $c = Center $h; Click $c[0] $c[1]; Start-Sleep 3 }
for ($i = 0; $i -lt 6; $i++) { Shot "tm_cpu$i"; Start-Sleep -Milliseconds 900 }
Dump-Names 'tm_cpu'
$r = Find-RectLike '7-Zip|7z' ; if ($r) { $c = Center $r; Click ($r.x + 60) $c[1]; Start-Sleep 1 }
$e = Find-RectLike '^End task$'; Shot 'tm_sel' @{ row = $r; endt = $e }
# performance view while it is busy
Btn '^Performance$' | Out-Null; Start-Sleep 12; Shot 'perf_busy'; Dump-Names 'perf_busy'
Btn '^Processes$' | Out-Null; Start-Sleep 2
$r = Find-RectLike '7-Zip|7z'; if ($r) { $c = Center $r; Click ($r.x + 60) $c[1]; Start-Sleep 1 }
$e = Btn '^End task$'; Shot 'tm_end0'
for ($i = 0; $i -lt 5; $i++) { Start-Sleep -Milliseconds 900; Shot "tm_after$i" }
Kill-P 7z
Start-Sleep 6; Shot 'tm_calm'
Btn '^Performance$' | Out-Null; Start-Sleep 6; Shot 'perf_calm0'; Start-Sleep 25; Shot 'perf_calm'
Kill-P Taskmgr
Start-Sleep 3; Time-Job 'after end task'
Remove-Item C:\old-backup.7z* -Force -ErrorAction SilentlyContinue
# --- 2) full disk
$free = (Get-PSDrive C).Free; $big = $free - 1.4GB
fsutil file createnew (Join-Path $dl 'phone-backup-2023.zip') ([int64]$big) | Out-Host
foreach ($p in 'invoice-march.pdf','class-notes.docx','family-photo.jpg') { fsutil file createnew (Join-Path $dl $p) (Get-Random -Min 200000 -Max 4000000) | Out-Null }
Add-Content $logf ("free before file: {0:N1} GB, big file {1:N1} GB, free now {2:N2} GB" -f ($free/1GB), ($big/1GB), ((Get-PSDrive C).Free/1GB))
Start-Process explorer.exe 'shell:MyComputerFolder'; Start-Sleep 5; Place-Foreground 100 40 1080 600; Start-Sleep 1; $cd = Find-RectLike '\(C:\)' 'ListItem'; Shot 'pc_red' @{ c = $cd }; Dump-Names 'pc_red'
(New-Object -ComObject Shell.Application).Windows() | ForEach-Object { try { $_.Quit() } catch { } }; Start-Sleep 1
Start-Process 'ms-settings:storagesense'; Start-Sleep 9; Place-Foreground 60 20 1160 640; Start-Sleep 5; Shot 'sto1'; Dump-Names 'sto1'; Start-Sleep 12; Shot 'sto2'; $t = Find-RectLike '^Temporary files'; Shot 'sto3' @{ tmp = $t }
if ($t) { $c = Center $t; Click $c[0] $c[1]; Start-Sleep 14; Shot 'tmpf'; Dump-Names 'tmpf' }
Kill-P SystemSettings
Start-Process explorer.exe $dl; Start-Sleep 5; Place-Foreground 100 40 1080 600; Start-Sleep 1; Shot 'dl0'
$sh = Btn '^Size$'; Start-Sleep 1; Shot 'dl_size' @{ hdr = $sh }; Dump-Names 'dl_size'
$sf = Find-RectLike 'phone-backup-2023' 'ListItem'; if (-not $sf) { $sf = Find-RectLike 'phone-backup-2023' }
if ($sf) { $c = Center $sf; Click ($sf.x + 60) $c[1]; Start-Sleep 1 }
Shot 'dl_sel' @{ f = $sf }
Send '{DELETE}' 3000; Shot 'dl_ask'; Dump-Names 'dl_ask'
$y = Find-Anywhere '^Yes$'; if ($y) { Shot 'dl_ask2' @{ yes = $y }; $c = Center $y; Click $c[0] $c[1]; Start-Sleep 5 }
Shot 'dl_done'
if (Test-Path (Join-Path $dl 'phone-backup-2023.zip')) { Remove-Item (Join-Path $dl 'phone-backup-2023.zip') -Force }
Clear-RecycleBin -Force -ErrorAction SilentlyContinue
(New-Object -ComObject Shell.Application).Windows() | ForEach-Object { try { $_.Quit() } catch { } }; Start-Sleep 1
Start-Process explorer.exe 'shell:MyComputerFolder'; Start-Sleep 5; Place-Foreground 100 40 1080 600; Start-Sleep 1; Shot 'pc_ok'
Add-Content $logf ("free after: {0:N1} GB" -f ((Get-PSDrive C).Free/1GB))
(New-Object -ComObject Shell.Application).Windows() | ForEach-Object { try { $_.Quit() } catch { } }
# --- 3) startup apps
Start-Process taskmgr; Start-Sleep 4; Key-Combo @($VK.WIN, 0x26); Start-Sleep 2; Btn '^Startup apps$' | Out-Null; Start-Sleep 2; Shot 'su0'; Dump-Names 'su0'
$k = 0; foreach ($nm in 'Firefox','Chrome','Paint','7-Zip','VLC') { $r = Find-RectLike $nm; if (-not $r) { continue }; $c = Center $r; Click ($r.x + 60) $c[1]; Start-Sleep -Milliseconds 700; $b = Find-RectLike '^Disable$'; Shot "su_sel$k" @{ row = $r; dis = $b }; if ($b) { $c = Center $b; Click $c[0] $c[1]; Start-Sleep 1; Shot "su_off$k" }; $k++ }
Shot 'su_done'
Btn '^Performance$' | Out-Null; Start-Sleep 3; Shot 'uptime'; Dump-Names 'uptime'
Btn '^Memory' | Out-Null; Start-Sleep 3; Shot 'mem'
Kill-P Taskmgr
Save-Log
# --- 4) Quick Assist (opened only)
Key-Combo @($VK.WIN); Start-Sleep 2; Send 'quick assist' 4000; Shot 'qa_search'; Send '{ESC}' 600; Send '{ESC}' 600
if (-not (Get-AppxPackage *QuickAssist* -ErrorAction SilentlyContinue)) { try { winget install --id 9P7BP5VNWKX5 --source msstore --accept-package-agreements --accept-source-agreements 2>&1 | Select-Object -Last 5 | Out-Host } catch { } }
Get-AppxPackage *QuickAssist* | Out-String | Out-Host
try { Start-Process 'ms-quick-assist:' -ErrorAction Stop } catch { Write-Host "qa: $_"; Key-Combo @(0x11, $VK.WIN, 0x51) }
Start-Sleep 14; Shot 'qa1'; Dump-Names 'qa1'; Start-Sleep 12; Shot 'qa2'; Dump-Names 'qa2'
Save-Log
. "$PSScriptRoot/../engine/long05_lib.ps1"
try { Open-Web 'https://support.microsoft.com/en-us/windows/solve-pc-problems-remotely-with-remote-assistance-and-easy-connect-cf384ff4-6269-d86e-bcfe-92d72ed55922' 12; Shot 'qs_100'; Page-Shots 'qs' 4; Find-Text '6-digit' 'qs_code'
  Open-Web 'https://learn.microsoft.com/en-us/windows/client-management/client-tools/quick-assist' 12; Shot 'ql_100'; Find-Text 'Only allow a Helper' 'ql_warn'; Close-Edge } catch { Write-Host "web $_" }
Save-Log
