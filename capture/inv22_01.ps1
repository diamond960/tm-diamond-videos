. "$PSScriptRoot/../engine/wincap.ps1"
# "hardware and software inventory": every result is real (GitHub Windows test PC)
$ErrorActionPreference = 'Continue'
$o = 'captures/inv22_01'; New-Item -ItemType Directory -Force $o | Out-Null; $o = (Resolve-Path $o).Path
function Save($n, $sb) { $sw=[Diagnostics.Stopwatch]::StartNew(); $r = & $sb 2>&1 | Out-String -Width 160; $sw.Stop(); "[$([math]::Round($sw.Elapsed.TotalSeconds,1)) s]`r`n$r" | Out-File -Encoding utf8 "$o/$n.txt" }
Save 'systeminfo' { systeminfo }
Save 'wmic_where' { cmd /c "where wmic" }
Save 'wmic_serial' { cmd /c "wmic bios get serialnumber" }
Save 'cim_bios' { Get-CimInstance Win32_BIOS }
Save 'cim_bios_short' { Get-CimInstance Win32_BIOS | Select-Object SerialNumber }
Save 'cim_cpu' { Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores, NumberOfLogicalProcessors | Format-List }
Save 'cim_ram' { Get-CimInstance Win32_PhysicalMemory | Select-Object DeviceLocator, Capacity, Speed }
Save 'disk' { Get-PhysicalDisk | Select-Object FriendlyName, MediaType, HealthStatus, Size }
Save 'volume' { Get-Volume }
Save 'gpu' { Get-CimInstance Win32_VideoController | Select-Object Name, DriverVersion }
Save 'os' { Get-ComputerInfo OsName, OsVersion, CsModel, CsManufacturer }
Save 'winget_list_first' { cmd /c "winget list < nul" }
Save 'winget_list' { winget list --accept-source-agreements --disable-interactivity }
Save 'winget_ver' { winget --version }
$keys = 'HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*','HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*','HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*'
Save 'registry' { $r = Get-ItemProperty $keys -ErrorAction SilentlyContinue | Where-Object DisplayName | Sort-Object DisplayName | Select-Object DisplayName, DisplayVersion, Publisher, InstallDate; "COUNT $($r.Count)"; $r | Format-Table -AutoSize }
function E1035 { @(Get-WinEvent -FilterHashtable @{LogName='Application';ProviderName='MsiInstaller';Id=1035} -ErrorAction SilentlyContinue).Count }
$b = E1035
Save 'win32_product' { $r = @(Get-CimInstance Win32_Product); "COUNT $($r.Count)"; $r | Select-Object -First 15 Name, Version | Format-Table -AutoSize }
Start-Sleep 5; $a = E1035
"before $b after $a" | Out-File "$o/events1035.txt"
Get-WinEvent -FilterHashtable @{LogName='Application';ProviderName='MsiInstaller';Id=1035} -MaxEvents 3 -ErrorAction SilentlyContinue | Format-List TimeCreated, Id, Message | Out-File -Width 300 "$o/event_sample.txt"
$sw=[Diagnostics.Stopwatch]::StartNew(); Start-Process msinfo32 -ArgumentList '/report C:\Users\Public\hardware.txt' -Wait; "$($sw.Elapsed.TotalSeconds) s, $((Get-Item C:\Users\Public\hardware.txt).Length) bytes, $((Get-Content C:\Users\Public\hardware.txt).Count) lines" | Out-File "$o/msinfo_report.txt"
Get-Content C:\Users\Public\hardware.txt -TotalCount 60 | Out-File "$o/msinfo_head.txt"
# the two easy commands, typed the way a viewer does
cmd /c "cd /d C:\Users\Public & systeminfo > hw.txt & winget list > sw.txt & dir hw.txt sw.txt" | Out-File "$o/two_files.txt"
Get-ItemProperty $keys -ErrorAction SilentlyContinue | Where-Object DisplayName | Sort-Object DisplayName | Select-Object DisplayName, DisplayVersion, Publisher, InstallDate | Export-Csv C:\Users\Public\software.csv -NoTypeInformation; Copy-Item C:\Users\Public\software.csv $o
# ---- real windows
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W2 { [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c); }
"@
function Hide-Agent { Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'hosted-compute-agent|runner|actions' } | ForEach-Object { [void][W2]::ShowWindow($_.MainWindowHandle, 0) } }
Init-Capture 'inv22_01' 1280 720
Hide-Agent; Move-To 1270 700
Start-Process msinfo32; Start-Sleep 12; Key-Combo @($VK.WIN, 0x26); Start-Sleep 2; Shot 'msinfo'
Get-Process msinfo32 -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Process 'ms-settings:about'; Start-Sleep 9; Key-Combo @($VK.WIN, 0x26); Start-Sleep 2; Shot 'about'
Start-Process 'ms-settings:appsfeatures'; Start-Sleep 9; Shot 'apps'
Get-Process SystemSettings -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Process taskmgr; Start-Sleep 7; Key-Combo @($VK.WIN, 0x26); Start-Sleep 2; Shot 'taskmgr'
Get-Process taskmgr -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Process notepad C:\Users\Public\hw.txt; Start-Sleep 5; Key-Combo @($VK.WIN, 0x26); Start-Sleep 1; Shot 'hwtxt'
Save-Log
