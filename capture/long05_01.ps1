. "$PSScriptRoot/../engine/wincap.ps1"
. "$PSScriptRoot/../engine/long05_lib.ps1"
# FTC Operation AI Comply press release (hook + scams section)
Init-Capture 'long05_01' 1280 720
Open-Web 'https://www.ftc.gov/news-events/news/press-releases/2024/09/ftc-announces-crackdown-deceptive-ai-claims-schemes'
Shot 'loaded'
if (Is-Wall) { Shot 'wall'; Save-Log; return }
Zoom-In 2
Shot 'top'
Find-Text 'Operation AI Comply' 'op'
Find-Text 'Ascend Ecom' 'ascend'
Find-Text 'passive income' 'passive'
Find-Text '25 million' 'loss25'
Find-Text '7-figure' 'sevenfig'
Find-Text '15.9 million' 'loss159'
Find-Text 'no AI exemption' 'khan'
Page-Shots 'scroll' 4
Save-Log
