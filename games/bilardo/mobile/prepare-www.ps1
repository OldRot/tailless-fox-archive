# Bilardo web kurulumunu Capacitor www/ altina kopyalar (tekrar uretilebilir).
$game = Resolve-Path (Join-Path $PSScriptRoot "..")
$www  = Join-Path $PSScriptRoot "www"
New-Item -ItemType Directory -Force $www | Out-Null
@("index.html","style.css","game.js","sw.js","manifest.webmanifest","icon.svg","icon-512.png") |
  ForEach-Object { Copy-Item (Join-Path $game $_) $www -Force }
Copy-Item (Join-Path $game "assets") (Join-Path $www "assets") -Recurse -Force
Copy-Item (Join-Path $game "vendor") (Join-Path $www "vendor") -Recurse -Force
Write-Host "www hazir: $www"
