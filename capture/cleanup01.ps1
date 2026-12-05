. "$PSScriptRoot/../engine/wincap.ps1"
# Short: Disk Cleanup (cleanmgr). Real screens on the capture PC. The video shows the list of
# what Disk Cleanup can remove, then presses Cancel. Nothing is deleted.
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W3 { [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c); }
"@
function Wait-For([string]$Pattern, [int]$Secs = 120) {
  for ($i = 0; $i -lt $Secs; $i += 2) { $r = Find-Anywhere $Pattern; if ($r) { return $r }; Start-Sleep -Seconds 2 }
  return $null
}
function Hide-Agent2 {
  Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'hosted-compute-agent|runner|actions' } |
    ForEach-Object { [void][W3]::ShowWindow($_.MainWindowHandle, 0); Write-Host "hid $($_.ProcessName)" }
}

Init-Capture 'cleanup02' 1920 1080
Set-DarkMode
Hide-Agent2
Shot 'desk'

# 1) Win + R, type cleanmgr
Key-Combo @($VK.WIN, $VK.R); Start-Sleep -Seconds 2
Shot 'run_open'
[System.Windows.Forms.SendKeys]::SendWait('cleanmgr')
Start-Sleep -Milliseconds 800
Shot 'run_typed'
[System.Windows.Forms.SendKeys]::SendWait('{ENTER}')

# 2) drive selection: C: is the default, press Enter
$dd = Wait-For 'Drive selection|Select the drive' 60
Start-Sleep -Seconds 2
Hide-Agent2
Dump-Names 'drive_select'
Shot 'drive_select'
[System.Windows.Forms.SendKeys]::SendWait('{ENTER}')

# 3) the scan, then the list of things Disk Cleanup can remove
$list = Wait-For 'Files to delete' 240
Start-Sleep -Seconds 3
Hide-Agent2
Dump-Names 'cleanup_list'
Shot 'cleanup_list' @{ list = $list } ("list: " + ($list | ConvertTo-Json -Compress))

# 4) show the system-files option, but do not run it: move to the button, then cancel
$sys = Find-Anywhere 'Clean up system files'
if ($sys) { $c = Center $sys; Move-To $c[0] $c[1]; Start-Sleep -Milliseconds 700; Shot 'sys_hover' @{ sys = $sys } }
Shot 'cleanup_list_end'

# 5) Cancel: nothing is deleted in this video
$cn = Find-RectLike '^Cancel$' 'Button'
if (-not $cn) { $cn = Find-Anywhere '^Cancel$' }
if ($cn) { $c = Center $cn; Move-To $c[0] $c[1]; Start-Sleep -Milliseconds 400; Click $c[0] $c[1] } else { [System.Windows.Forms.SendKeys]::SendWait('{ESC}') }
Start-Sleep -Seconds 2
Hide-Agent2
Shot 'after_cancel'
Save-Log
