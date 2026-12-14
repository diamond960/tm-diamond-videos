. "$PSScriptRoot/../engine/wincap.ps1"
# Short: how to manage Windows services. Real steps on the capture PC, keyboard driven:
# Run (Windows + R) > services.msc, maximize, select a row, type its name to jump to it,
# open Properties with Alt + Enter, read the description and startup type, then Escape.
# Nothing is changed.
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W2 { [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c); }
"@
function Hide-Agent {
  Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'hosted-compute-agent|runner|actions' } |
    ForEach-Object { [void][W2]::ShowWindow($_.MainWindowHandle, 0); Write-Host "hid $($_.ProcessName)" }
}

Init-Capture 'svc01' 1280 720
Set-DarkMode
Hide-Agent
Shot 'desk'

# 1) Windows + R > services.msc
Key-Combo @($VK.WIN, $VK.R); Start-Sleep -Seconds 2
Shot 'run_dialog'
[System.Windows.Forms.SendKeys]::SendWait('services.msc{ENTER}')
Start-Sleep -Seconds 6
Hide-Agent

# 2) maximize the Services window: Windows + Up arrow
Key-Combo @($VK.WIN, 0x26); Start-Sleep -Seconds 2
Shot 'services_open'

# 3) select the first row, then type the name to jump to Print Spooler
$row = Find-RectLike 'ActiveX Installer'
if ($row) { $c = Center $row; Click $c[0] $c[1]; Start-Sleep -Seconds 1 }
[System.Windows.Forms.SendKeys]::SendWait('Print Spooler')
Start-Sleep -Seconds 2
Shot 'services_find'

# 4) Alt + Enter opens Properties for the selected service
[System.Windows.Forms.SendKeys]::SendWait('%{ENTER}')
Start-Sleep -Seconds 3
Shot 'svc_props'

# 5) Escape closes Properties without changing anything
[System.Windows.Forms.SendKeys]::SendWait('{ESC}')
Start-Sleep -Seconds 2
Shot 'services_end'

Save-Log
