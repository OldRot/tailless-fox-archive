# PC Sağlık Raporu

Argus MCP üzerinden anlık sistem sağlık raporu (Markdown) üretir: CPU/bellek/disk/GPU/batarya özeti + en çok kaynak kullanan ilk 5 süreç (CPU ve bellek).

## Önkoşul
- [Argus](https://github.com/Ray-lea/Argus) kurulu ve çalışıyor olması
- Argus içinde Settings → AI access'in **açık** olması

## Kullanım
```
python rapor.py [--argus "C:\Program Files\Argus\argus.exe"] [--cikti saglik-raporu.md]
```

## Notlar
- Salt okunur: Argus'un MCP araçları süreç sonlandırma/ayar değiştirme sunmaz.
- `ornek-rapor.md` örnek çıktıdır.
