# OT Prototype itch.io Windows zip'ini yerelde hazırlar (exe+pck+README).
# Çıktı: <tailless-fox-ana-site>\asset-paket\ot-prototype-windows.zip (repo dışı).
# Yükleme sabah hesap adımında yapılır; bu script indirme/hesap gerektirmez.
$ErrorActionPreference = 'Stop'
$site = Resolve-Path (Join-Path $PSScriptRoot '..\..')
$root = Split-Path $site -Parent
$otDir = Get-ChildItem (Join-Path $env:USERPROFILE 'Desktop') -Directory |
  Where-Object { $_.Name -like 'Yeni*' } | Select-Object -First 1 -ExpandProperty FullName
if (-not $otDir) { throw 'OT prototip klasörü (Yeni klasör) bulunamadı.' }
$build = Join-Path $otDir 'ot-prototype\build\windows'
foreach ($f in @('OT.exe','OT.pck')) {
  if (-not (Test-Path (Join-Path $build $f))) { throw "Eksik build dosyası: $f" }
}

$stageRoot = Join-Path $root 'asset-paket\ot-itch-stage'
if (Test-Path $stageRoot) { Remove-Item $stageRoot -Recurse -Force }
New-Item -ItemType Directory -Force $stageRoot | Out-Null
Copy-Item (Join-Path $build 'OT.exe') $stageRoot
Copy-Item (Join-Path $build 'OT.pck') $stageRoot
Copy-Item (Join-Path $PSScriptRoot 'README-itch.txt') $stageRoot

$lines = @('OT Prototype — itch Windows zip MANIFEST', ('Uretim: ' + (Get-Date -Format 'yyyy-MM-dd HH:mm')), '')
$otRepo = Join-Path $otDir 'ot-prototype'
$headLine = git -C $otRepo log -1 --format="%h %ci %s" 2>$null
if ($headLine) { $lines += "OT kaynak HEAD: $headLine" }
$exeInfo = Get-Item (Join-Path $build 'OT.exe')
$lines += ('Build zamani (OT.exe): ' + $exeInfo.LastWriteTime.ToString('yyyy-MM-dd HH:mm'))
$dirty = @(git -C $otRepo status --porcelain 2>$null)
if ($dirty.Count -eq 0) { $lines += 'Calisma agaci: temiz (build bu HEADden olabilir)' }
else {
  $lines += ('Calisma agaci: KIRLI ({0} dosya) — build bu durumu icermeyebilir:' -f $dirty.Count)
  foreach ($d in $dirty) { $lines += "  $d" }
}
$lines += 'NOT: Zip, build/windows altindaki mevcut build icerir.'
$lines += 'Baslik satirlarindaki HEAD/build zamani ve kirli listesi uyumsuzsa sabah yeniden export onerilir (EXPORT-CHECKLIST.md).'
$lines += ''
$total = 0
Get-ChildItem $stageRoot -File | Sort-Object Name | ForEach-Object {
  $hash = (Get-FileHash $_.FullName -Algorithm SHA256).Hash.ToLower()
  $total += $_.Length
  $lines += ('{0,12}  {1}  {2}' -f $_.Length, $hash, $_.Name)
}
$lines += ''
$lines += ('TOPLAM (aciklamamis): {0:N2} MB' -f ($total / 1MB))
$manifestPath = Join-Path $stageRoot 'MANIFEST.txt'
$lines | Set-Content $manifestPath -Encoding utf8
# Manifest zip'in DISINDA tutulur (oyun zip'ini sisirmesin); repo kopyasi ayrica alinir.
Remove-Item $manifestPath -Force

$zip = Join-Path $root 'asset-paket\ot-prototype-windows.zip'
if (Test-Path $zip) { Remove-Item $zip -Force }
Compress-Archive -Path "$stageRoot\*" -DestinationPath $zip -CompressionLevel Optimal
# Manifest stage disina, asset-paket kokune yazilir (repo kopyasi icin)
Copy-Item $manifestPath (Join-Path $root 'asset-paket\ot-prototype-MANIFEST.txt') -Force -ErrorAction SilentlyContinue
$lines | Set-Content (Join-Path $root 'asset-paket\ot-prototype-MANIFEST.txt') -Encoding utf8
Write-Host "Zip hazir: $zip ($('{0:N2}' -f ((Get-Item $zip).Length/1MB)) MB)"
