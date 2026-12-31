param([string]$CapName = 'slowpc04')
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

function Tm-Front { Start-Process taskmgr; Start-Sleep 4; Focus-T '^Task Manager'; Key-Combo @($VK.WIN, 0x26); Start-Sleep 2; Focus-T '^Task Manager' }
New-Item -ItemType Directory -Force C:\Old-Photos | Out-Null
robocopy C:\Windows\System32 C:\Old-Photos *.dll *.exe /S /R:0 /W:0 /NFL /NDL /NJH /NP /MT:8 | Out-Null
Write-Host ("folder GB: " + ((Get-ChildItem C:\Old-Photos -Recurse -File | Measure-Object Length -Sum).Sum/1GB))
function Hog { Remove-Item C:\old-backup.7z* -Force -ErrorAction SilentlyContinue; $q = 'cmd /c exit'; $cl = '"' + $z + '" a -mx9 -mmt=12 C:\old-backup.7z C:\Old-Photos'; $su = ([wmiclass]'Win32_ProcessStartup').CreateInstance(); $su.ShowWindow = 0; (([wmiclass]'Win32_Process').Create($cl, 'C:\', $su) | Select-Object ReturnValue, ProcessId | Out-Host)
  Start-Sleep 12; if (-not (Get-Process 7z -ErrorAction SilentlyContinue)) { Get-Content C:\hog.txt, C:\hogerr.txt | Out-Host; Write-Host 'HOG FALLBACK'; Start-Process $z -ArgumentList 'b','500','-mmt16','-md26' -WindowStyle Hidden; Start-Sleep 8 } }
Hog
(Get-Counter '\Processor(_Total)\% Processor Time' -SampleInterval 2 -MaxSamples 3).CounterSamples.CookedValue | Out-Host
Time-Job 'cpu hog running'
Tm-Front; Shot 'tm0'
Btn '^Processes$' 'ListItem' | Out-Null; Start-Sleep 2; Shot 'tm_proc'; Dump-Names 'tm_proc'
$h = $null; foreach ($ty in 'HeaderItem','Button','Text','') { if (-not $h) { $h = Find-RectLike '^CPU|CPU$' $ty } }
Shot 'tm_hdr' @{ cpu = $h }
Write-Host ($h | ConvertTo-Json -Compress)
if ($h) { $c = Center $h; Click $c[0] $c[1]; Start-Sleep 3; Shot 'tm_click1' }
$g = Find-RectLike '7-Zip|7z'; if ($g -and $g.y -gt 300) { Click $c[0] $c[1]; Start-Sleep 3 }
for ($i = 0; $i -lt 6; $i++) { Shot "tm_cpu$i"; Start-Sleep -Milliseconds 900 }
Dump-Names 'tm_cpu'
$r = Find-RectLike '7-Zip|7z'; if ($r) { $c = Center $r; Click ($r.x + 70) ($r.y + 10); Start-Sleep 1 }
$e = Find-RectLike '^End task$'; Shot 'tm_sel' @{ row = $r; endt = $e }
Btn '^Performance$' 'ListItem' | Out-Null; Start-Sleep 25; Shot 'perf_busy'; Start-Sleep 30; Shot 'perf_busy2'
Btn '^Processes$' 'ListItem' | Out-Null; Start-Sleep 4; Dump-Names 'sel2'
$r = Find-RectLike '7-Zip|7z'; if ($r) { Click ($r.x + 70) ($r.y + 10); Start-Sleep 1 }
Shot 'tm_sel2'; $e = Btn '^End task$'; Shot 'tm_end0'
for ($i = 0; $i -lt 6; $i++) { Start-Sleep -Milliseconds 700; Shot "tm_after$i" }
Kill-P 7z; Start-Sleep 5; Shot 'tm_calm'
Btn '^Performance$' 'ListItem' | Out-Null; Start-Sleep 5; Shot 'perf_drop'; Start-Sleep 12; Shot 'perf_drop2'; Start-Sleep 30; Shot 'perf_calm'
Kill-P Taskmgr; Start-Sleep 3; Time-Job 'after end task'
Save-Log
