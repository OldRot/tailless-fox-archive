# TAILLESS FOX Blender asset paketini yerelde kurar + zip'ler (tekrar uretilebilir).
# Cikti: <tailless-fox-ana-site>\asset-paket\tailless-fox-blender-pack.zip
# Ucuncu taraf asset KATMAZ: yalnizca kendi Blender uretimleri secilir.
$ErrorActionPreference = 'Stop'
$site = Resolve-Path (Join-Path $PSScriptRoot '..\..')
$root = Split-Path $site -Parent
$otDir = Get-ChildItem (Join-Path $env:USERPROFILE 'Desktop') -Directory |
  Where-Object { $_.Name -like 'Yeni*' } | Select-Object -First 1 -ExpandProperty FullName
if (-not $otDir) { throw 'OT prototip klasoru (Yeni klasor) bulunamadi.' }
$ot = Join-Path $otDir 'ot-prototype'

$packRoot = Join-Path $root 'asset-paket'
$pack = Join-Path $packRoot 'tailless-fox-blender-pack'
if (Test-Path $pack) { Remove-Item $pack -Recurse -Force }
$dirs = @('bilardo','revolver','ot-vehicle','ot-trees')
foreach ($d in $dirs) { New-Item -ItemType Directory -Force (Join-Path $pack $d) | Out-Null }

function Copy-One($src, $dstDir) {
  if (-not (Test-Path $src)) { throw "Eksik kaynak: $src" }
  Copy-Item $src $dstDir -Force
}

# Bilardo
Copy-One (Join-Path $site 'games\bilardo\assets\pool-table.glb') (Join-Path $pack 'bilardo')
Copy-One (Join-Path $site 'games\bilardo\bilardo.blend') (Join-Path $pack 'bilardo')
Copy-One (Join-Path $site 'games\bilardo\blender\build_pool_table.py') (Join-Path $pack 'bilardo')
# Revolver
Copy-One (Join-Path $site 'games\rulet\assets\revolver.glb') (Join-Path $pack 'revolver')
Copy-One (Join-Path $site 'games\rulet\rulet.blend') (Join-Path $pack 'revolver')
Copy-One (Join-Path $site 'games\rulet\blender\build_revolver.py') (Join-Path $pack 'revolver')
# OT arac
foreach ($f in @('offroad_suv_body_high.glb','offroad_suv_body_lod.glb','offroad_suv_wheel.glb')) {
  Copy-One (Join-Path $ot "assets\vehicle\$f") (Join-Path $pack 'ot-vehicle')
}
Copy-One (Join-Path $ot 'tools\source_art\offroad_suv.blend') (Join-Path $pack 'ot-vehicle')
Copy-One (Join-Path $ot 'tools\build_offroad_vehicle.py') (Join-Path $pack 'ot-vehicle')
# OT agaclar
Get-ChildItem (Join-Path $ot 'assets\trees') -Filter '*.glb' | ForEach-Object { Copy-Item $_.FullName (Join-Path $pack 'ot-trees') -Force }
Copy-One (Join-Path $ot 'tools\source_art\trees.blend') (Join-Path $pack 'ot-trees')
Copy-One (Join-Path $ot 'tools\build_trees.py') (Join-Path $pack 'ot-trees')
# Kok dosyalar
Copy-One (Join-Path $PSScriptRoot 'README.txt') $pack
Copy-One (Join-Path $site 'LICENSE') (Join-Path $pack 'LICENSE.txt')

# MANIFEST (dosya listesi + boyut + SHA-256)
$lines = @('TAILLESS FOX Blender Paketi — MANIFEST', ('Uretim: ' + (Get-Date -Format 'yyyy-MM-dd HH:mm')), '')
$total = 0
Get-ChildItem $pack -Recurse -File | Sort-Object FullName | ForEach-Object {
  $rel = $_.FullName.Substring($pack.Length + 1)
  $hash = (Get-FileHash $_.FullName -Algorithm SHA256).Hash.ToLower()
  $total += $_.Length
  $lines += ('{0,10}  {1}  {2}' -f $_.Length, $hash, $rel)
}
$lines += ''
$lines += ('TOPLAM (aciklamamis): {0:N2} MB' -f ($total / 1MB))
$lines | Set-Content (Join-Path $pack 'MANIFEST.txt') -Encoding utf8

$zip = Join-Path $packRoot 'tailless-fox-blender-pack.zip'
if (Test-Path $zip) { Remove-Item $zip -Force }
Compress-Archive -Path "$pack\*" -DestinationPath $zip -CompressionLevel Optimal
Write-Host "Paket hazir: $zip ($('{0:N2}' -f ((Get-Item $zip).Length/1MB)) MB)"
