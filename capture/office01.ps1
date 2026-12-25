. "$PSScriptRoot/../engine/wincap.ps1"
# Short: office keyboard shortcuts. Real LibreOffice (free): Ctrl+D, Alt+=, Ctrl+;, Ctrl+1 in a sheet; Ctrl+H, Shift+F3, Ctrl+K, Ctrl+Enter in a document.
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W2 { [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c); [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h); }
"@
$ErrorActionPreference = 'Continue'
choco install libreoffice-fresh -y --no-progress | Select-Object -Last 4
$so = 'C:\Program Files\LibreOffice\program\soffice.exe'
Write-Host "soffice $(Test-Path $so)"
$ud = "$env:APPDATA\LibreOffice\4\user"; New-Item -ItemType Directory -Force $ud | Out-Null
@'
<?xml version="1.0" encoding="UTF-8"?>
<oor:items xmlns:oor="http://openoffice.org/2001/registry" xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
<item oor:path="/org.openoffice.Office.Common/Misc"><prop oor:name="ShowTipOfTheDay" oor:op="fuse"><value>false</value></prop></item>
<item oor:path="/org.openoffice.Office.Common/Misc"><prop oor:name="FirstRun" oor:op="fuse"><value>false</value></prop></item>
<item oor:path="/org.openoffice.Office.UI.ToolbarMode"><prop oor:name="ActiveWriter" oor:op="fuse"><value>Default</value></prop></item>
<item oor:path="/org.openoffice.Setup/Office"><prop oor:name="ooSetupInstCompleted" oor:op="fuse"><value>true</value></prop></item>
</oor:items>
'@ | Set-Content -Encoding utf8 "$ud\registrymodifications.xcu"
Init-Capture 'office01' 1280 720
Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'hosted-compute-agent|runner|actions' } | ForEach-Object { [void][W2]::ShowWindow($_.MainWindowHandle, 0) }
function K([string]$s, [int]$ms = 700) { [System.Windows.Forms.SendKeys]::SendWait($s); Start-Sleep -Milliseconds $ms }
function Open-Doc([string]$f, [string]$pat) {
  Start-Process $so -ArgumentList '--norestore', '--nologo', "`"$f`""
  for ($i = 0; $i -lt 60; $i++) { Start-Sleep 2; $p = Get-Process soffice.bin -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowTitle -match $pat }; if ($p) { break } }
  Start-Sleep 4; $h = $p.MainWindowHandle; [void][W2]::ShowWindow($h, 3); [void][W2]::SetForegroundWindow($h); Start-Sleep 3
  Write-Host "opened $($p.MainWindowTitle)"; return
}
Copy-Item "$PSScriptRoot/office/*" $env:USERPROFILE\Documents -Force
Open-Doc "$env:USERPROFILE\Documents\orders.fods" 'orders'
Click 700 400; K '^{HOME}'
Shot 'sheet'
K '{RIGHT 3}{DOWN}'; Shot 'd2'
K '+{DOWN 7}'; Shot 'd_sel'
K '^d' 1200; Shot 'd_done'
K '^{HOME}{RIGHT 3}{DOWN 9}'; Shot 'sum_cell'
K '%=' 1200; Shot 'sum_formula'
K '{ENTER}' 900; Shot 'sum_done'
K '^{HOME}{RIGHT}{DOWN 11}'; Shot 'date_cell'
K '^;' 1200; Shot 'date_typed'
K '{ENTER}' 900; Shot 'date_done'
K '^{HOME}{RIGHT 3}{DOWN}'; K '+{DOWN 8}'; Shot 'fmt_sel'
K '^1' 2500; Shot 'fmt_dialog'; Dump-Names 'fmt'
$cur = Find-Anywhere '^Currency$'
if ($cur) { Click ([int]($cur.x + $cur.w / 2)) ([int]($cur.y + $cur.h / 2)); Start-Sleep 1 }
Shot 'fmt_currency'
K '{ENTER}' 1500; Shot 'fmt_done'
K '^{HOME}'; Shot 'sheet_final'
K '^s' 1500; K '{ENTER}' 1500; Get-Process soffice* -ErrorAction SilentlyContinue | Stop-Process -Force; Start-Sleep 3
Open-Doc "$env:USERPROFILE\Documents\report.fodt" 'report'
Click 640 420; K '^{HOME}'
Shot 'doc'
K '^h' 2500; Shot 'rep_open'
K 'Jonson' 700; K '{TAB}' 400; Shot 'rep_find'; Dump-Names 'rep'
$rw = Find-Anywhere '^Replace:?$'
Shot 'rep_names'
$ed = $null
try { $root = [System.Windows.Automation.AutomationElement]::FromHandle([W]::GetForegroundWindow())
  $eds = $root.FindAll([System.Windows.Automation.TreeScope]::Descendants, (New-Object System.Windows.Automation.PropertyCondition([System.Windows.Automation.AutomationElement]::ControlTypeProperty, [System.Windows.Automation.ControlType]::Edit)))
  $eds | ForEach-Object { $b = $_.Current.BoundingRectangle; Write-Host "edit $($_.Current.Name) $($b.X),$($b.Y),$($b.Width)" }
  $vis = @($eds | Where-Object { $_.Current.BoundingRectangle.Width -gt 60 } | Sort-Object { $_.Current.BoundingRectangle.Y })
  if ($vis.Count -ge 2) { $b = $vis[1].Current.BoundingRectangle; Click ([int]($b.X + 40)) ([int]($b.Y + $b.Height / 2)) } } catch { Write-Host $_ }
K 'Johnson' 800; Shot 'rep_typed'
$ra = Find-Anywhere '^Replace All$'; if ($ra) { Click ([int]($ra.x + $ra.w / 2)) ([int]($ra.y + $ra.h / 2)) }
Start-Sleep 2; Shot 'rep_done'
K '{ESC}' 1200; Shot 'rep_closed'
K '^{HOME}'; K '+{END}'; Shot 'case_sel'
K '+{F3}' 1000; Shot 'case1'; K '+{F3}' 1000; Shot 'case2'; K '+{F3}' 1000; Shot 'case3'
K '^{HOME}{DOWN 4}{HOME}' ; Shot 'link_line'
K '^f' 1200; K 'price list{ENTER}' 900; K '{ESC}' 900; Shot 'link_sel'
K '^k' 2500; Shot 'link_dialog'; Dump-Names 'link'
K 'https://example.com/prices' 900; Shot 'link_typed'
K '{ENTER}' 1500; Shot 'link_done'
K '^{END}{HOME}' ; Shot 'brk_cur'
K '^{ENTER}' 1500; Shot 'brk_done'
K '^{HOME}'; Shot 'doc_final'
Save-Log
