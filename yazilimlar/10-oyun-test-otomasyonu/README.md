# Oyun Test Otomasyonu

Unity projesi için tek komutluk test koşucusu: proje/Unity varlığını doğrular, adımları basar;
`--calistir` ile varsa `Tools/Verify-Project.ps1`'i çalıştırır.

## Kullanım
```
python kosucu.py --proje "C:\...\proje"              # dry-run (varsayılan)
python kosucu.py --proje "C:\...\proje" --calistir    # gerçek koşu
UNITY_EXE=... python kosucu.py --proje ...
```

## Akış (tasarım)
1. EditMode + PlayMode testleri
2. Windows build
3. Build'i koşturup spawn/city/zombie kareleri (LocalLow çıktısı)
4. Özet rapor (test sonuçları + kare listesi)

Not: Bu sürüm koşucu iskeletidir; tam hat (build+ekran görüntüsü otomasyonu) proje şablonuna göre genişletilir.
