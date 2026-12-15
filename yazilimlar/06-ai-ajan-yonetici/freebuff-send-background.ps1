param(
  [Parameter(Mandatory=$true)][string]$PromptFile,
  [string]$VerifyMarker = "DUSK-NOT"
)
# Freebuff (Electron) arka-plan gonderimi:
# - Onceki on plan penceresini kaydeder
# - Freebuff'u anlik one alir, odak + yapistir, degeri dogrular, Enter basar
# - Eski on plan penceresini geri getirir (ekran kisacik surede eski haline doner)
# - Kanit: UIA sohbet metni dokumu (pencere one alinmadan okunabilir)
Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes, System.Windows.Forms, System.Drawing
Add-Type -TypeDefinition 'using System; using System.Runtime.InteropServices; public static class WFB { [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow(); [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h,out uint p); [DllImport("user32.dll")] public static extern bool AttachThreadInput(uint a,uint b,bool f); [DllImport("kernel32.dll")] public static extern uint GetCurrentThreadId(); [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h); [DllImport("user32.dll")] public static extern bool BringWindowToTop(IntPtr h); [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h,int c); [DllImport("user32.dll")] public static extern bool IsWindow(IntPtr h); }'
function FgInfo($hwnd){
  $procId=[uint32]0
  [WFB]::GetWindowThreadProcessId($hwnd,[ref]$procId) | Out-Null
  return $procId
}
function Set-Fg($targetHwnd){
  $fgH=[WFB]::GetForegroundWindow()
  if($fgH -eq $targetHwnd){ return $true }
  $fgTid=[WFB]::GetWindowThreadProcessId($fgH,[ref]([uint32]0))
  $myTid=[WFB]::GetCurrentThreadId()
  [WFB]::AttachThreadInput($myTid,$fgTid,$true) | Out-Null
  [WFB]::ShowWindow($targetHwnd,9) | Out-Null
  [WFB]::BringWindowToTop($targetHwnd) | Out-Null
  $ok=[WFB]::SetForegroundWindow($targetHwnd)
  [WFB]::AttachThreadInput($myTid,$fgTid,$false) | Out-Null
  return $ok
}

$prevHwnd=[WFB]::GetForegroundWindow()
$prevPid=FgInfo $prevHwnd
Write-Output "onceki_fg_pid=$prevPid hwnd=$prevHwnd"

$p=Get-Process Freebuff | Where-Object { $_.MainWindowTitle -like 'Freebuff*' } | Select-Object -First 1
if(-not $p){ Write-Output "ERR Freebuff penceresi yok"; exit 1 }
$targetPid=$p.Id
$h=$p.MainWindowHandle
Write-Output "freebuff_pid=$targetPid"

$null=Set-Fg $h
Start-Sleep -Milliseconds 800

$root=[System.Windows.Automation.AutomationElement]::RootElement
$cond=New-Object System.Windows.Automation.PropertyCondition([System.Windows.Automation.AutomationElement]::ProcessIdProperty,$targetPid)
$win=$root.FindFirst([System.Windows.Automation.TreeScope]::Children,$cond)
$all=$win.FindAll([System.Windows.Automation.TreeScope]::Descendants,[System.Windows.Automation.Condition]::TrueCondition)
$edit=$null
foreach($e in $all){ if($e.Current.ControlType.ProgrammaticName -match 'Edit' -and $e.Current.Name -match 'Message Freebuff'){ $edit=$e; break } }
if(-not $edit){ Write-Output "ERR edit bulunamadi"; if($prevPid -ne $targetPid){ $null=Set-Fg $prevHwnd }; exit 1 }

$edit.SetFocus()
Start-Sleep -Milliseconds 500
[System.Windows.Forms.SendKeys]::SendWait("^a")
Start-Sleep -Milliseconds 250
$prompt=(Get-Content $PromptFile -Raw -Encoding UTF8).Trim()
[System.Windows.Forms.Clipboard]::SetText($prompt)
[System.Windows.Forms.SendKeys]::SendWait("^v")
Start-Sleep -Milliseconds 1000

$val=""
try { $vp=$edit.GetCurrentPattern([System.Windows.Automation.ValuePattern]::Pattern); $val=$vp.Current.Value } catch { Write-Output "vp hata: $($_.Exception.Message)" }
Write-Output "VALUE_LEN=$($val.Length)"
$verified=($val -match [regex]::Escape($VerifyMarker))
Write-Output "VERIFIED=$verified fgp=$((FgInfo ([WFB]::GetForegroundWindow())))"

if($verified){
  [System.Windows.Forms.SendKeys]::SendWait("{ENTER}")
  Start-Sleep -Milliseconds 1800
  Write-Output "ENTER_SENT"
} else {
  Write-Output "NOT_VERIFIED enter basilmadi"
}

# Eski pencereyi geri getir
if($prevPid -ne $targetPid -and [WFB]::IsWindow($prevHwnd)){
  $null=Set-Fg $prevHwnd
  Start-Sleep -Milliseconds 700
  Write-Output "restore_fg_pid=$((FgInfo ([WFB]::GetForegroundWindow())))"
}

# Kanit: arka planda UIA sohbet dokumu
$all2=$win.FindAll([System.Windows.Automation.TreeScope]::Descendants,[System.Windows.Automation.Condition]::TrueCondition)
$texts=@()
foreach($e in $all2){ if($e.Current.ControlType.ProgrammaticName -match 'Text' -and $e.Current.Name){ $texts += $e.Current.Name } }
Write-Output "---son sohbet metinleri---"
$texts | Select-Object -Last 12 | ForEach-Object { if($_.Length -gt 300){ $_.Substring(0,300)+'...' } else { $_ } }
