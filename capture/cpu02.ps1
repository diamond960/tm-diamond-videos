. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# Intel vs AMD Short - retake: AMD's own spec table (Ryzen 9 / 7 / 5 rows) and Tom's Hardware with its pop-ups closed
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W2 { [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c); }
"@
function Hide-Agent {
  Get-Process | Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'hosted-compute-agent|runner|actions' } |
    ForEach-Object { [void][W2]::ShowWindow($_.MainWindowHandle, 0) }
}
function Find-InPage([string]$Pattern) {
  # first button inside the web page (below Edge's own tab and address bars) whose name matches
  try {
    $h = [W]::GetForegroundWindow(); $root = [System.Windows.Automation.AutomationElement]::FromHandle($h)
    $all = $root.FindAll([System.Windows.Automation.TreeScope]::Descendants, [System.Windows.Automation.Condition]::TrueCondition)
    foreach ($el in $all) {
      $nm = $el.Current.Name; if (-not $nm) { continue }
      if ($el.Current.ControlType.ProgrammaticName -ne 'ControlType.Button') { continue }
      if ($nm -notmatch $Pattern) { continue }
      $b = $el.Current.BoundingRectangle
      if ($b.Width -le 0 -or $b.Y -lt 110) { continue }
      return @{ x = [int]$b.X; y = [int]$b.Y; w = [int]$b.Width; h = [int]$b.Height; name = $nm }
    }
  } catch { }
  return $null
}
function Close-Popups {
  # notification prompt, newsletter box, cookie banners: click their own close / dismiss buttons (never Edge's own)
  for ($i = 0; $i -lt 4; $i++) {
    $b = Find-InPage '^(Dismiss|No thanks|No Thanks|Close|close|Close dialog|Close modal|Not now|Maybe later|Accept|Accept all|Accept All|Got it|OK)$'
    if (-not $b) { return }
    Write-Host "closing: $($b.name) at $($b.x),$($b.y)"
    $c = Center $b; Click $c[0] $c[1]; Start-Sleep -Seconds 2
  }
}
function Find-Clean([string]$Text, [string]$Label) {
  # find the text, close any pop-up that appeared while scrolling, find it again, then shoot
  [System.Windows.Forms.SendKeys]::SendWait('^f'); Start-Sleep -Milliseconds 800
  [System.Windows.Forms.SendKeys]::SendWait('^a'); Start-Sleep -Milliseconds 200
  [System.Windows.Forms.SendKeys]::SendWait((Esc-Keys $Text)); Start-Sleep -Milliseconds 600
  [System.Windows.Forms.SendKeys]::SendWait('{ENTER}'); Start-Sleep -Milliseconds 1500
  [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep -Milliseconds 800
  Close-Popups
  Find-Text $Text $Label
}
Init-Capture 'cpu02' 1280 720
Set-DarkMode
Hide-Agent

# AMD's own Ryzen page: the spec table lists Ryzen 9, Ryzen 7 and Ryzen 5 chips of one series
Open-Web 'https://www.amd.com/en/products/processors/desktops/ryzen.html' 16
if (-not (Is-Wall)) {
  [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Milliseconds 800
  Close-Popups
  Find-Clean '9800X3D' 'amdt_f1'
  Find-Clean '9600X' 'amdt_f2'
  Zoom-In 2
  Find-Clean '9700X' 'amdt_f3'
}
# Tom's Hardware comparison (updated Nov 2026)
Open-Web 'https://www.tomshardware.com/features/amd-vs-intel-cpus' 16
if (-not (Is-Wall)) {
  [System.Windows.Forms.SendKeys]::SendWait('^0'); Start-Sleep -Milliseconds 800
  Close-Popups
  Shot 'toms2_top'
  Find-Clean 'X3D chips dominate' 'toms2_f1'
  Find-Clean 'slightly ahead on value' 'toms2_f2'
  Find-Clean 'through 2027' 'toms2_f3'
  Close-Popups
  Shot 'toms2_f3_after'
}
Close-Edge
Save-Log
