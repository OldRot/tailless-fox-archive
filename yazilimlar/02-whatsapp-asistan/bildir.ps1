# Bildirim penceresi (toast) + ses. Windows PowerShell 5.1 ile calistirilir.
# Calisan yol: ToastText01 + 'Vesper' AppId (test3'te kanitlandi). Hero/banner gorseli bu makinede
# WpnService tarafindan sessizce reddedildi; gorseller vesper-icon.png / vesper-banner.png'de duruyor.
param(
  [string]$Title = "WhatsApp",
  [string]$Body = ""
)
try {
  [Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType=WindowsRuntime] | Out-Null
  $t = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent([Windows.UI.Notifications.ToastTemplateType]::ToastText01)
  $tx = $t.GetElementsByTagName('text')
  $tx.Item(0).AppendChild($t.CreateTextNode($Body)) | Out-Null
  $toast = [Windows.UI.Notifications.ToastNotification]::new($t)
  $n = [Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier('Vesper')
  $n.Show($toast)
} catch {
  $_ | Out-String | Add-Content (Join-Path $PSScriptRoot "bildir-hata.log")
}
[console]::beep(880, 220)
