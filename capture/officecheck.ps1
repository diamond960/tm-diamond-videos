. "$PSScriptRoot/../engine/wincap.ps1"
# Is real Microsoft Office on the filming PC? (look only: no install, no activation)
Init-Capture 'officecheck'
$x = Get-ChildItem 'C:\Program Files\Microsoft Office','C:\Program Files (x86)\Microsoft Office' -Recurse -Include EXCEL.EXE,WINWORD.EXE,OUTLOOK.EXE -ErrorAction SilentlyContinue | Select-Object -Expand FullName
$k = Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\excel.exe','HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\winword.exe' -ErrorAction SilentlyContinue | Select-Object -Expand '(default)'
$a = Get-AppxPackage -AllUsers -ErrorAction SilentlyContinue | Where-Object Name -match 'Office|Outlook|Teams' | Select-Object -Expand Name
$o = (Get-CimInstance Win32_OperatingSystem).Caption
Shot 'done' @{} ("OS=$o | exe=" + ($x -join ';') + " | apppaths=" + ($k -join ';') + " | appx=" + ($a -join ';'))
Save-Log
