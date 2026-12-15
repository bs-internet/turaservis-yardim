# Eklentiler

Tura Servis'in çekirdeği ücretsizdir ve tek kişinin çalıştığı bir servisin bütün işini yürütür. Ek
özellikler eklentilerle gelir:

| Eklenti | Ne ekler |
|---|---|
| [Ekip](/eklentiler/ekip) | Kullanıcılar, görevler ve yetkiler; teknisyen ataması, teknisyen raporu, hakediş |
| [Depo](/eklentiler/depo) | Parça kataloğu, depolar, stok hareketi, alış, sayım, serviste parça kullanımı ve talebi |
| [Teklif ve Garanti](/eklentiler/teklif-garanti) | Fiyat teklifi ve müşteri onayı, kabulde garanti beyanı, garanti dışı kararı |
| [Ürün Takibi](/eklentiler/urun-takibi) | Ürün kataloğu ve garanti süresi, satılan seri kaydı, cihaz değişimi, yedek cihaz |
| [Yerinde Servis](/eklentiler/yerinde-servis) ve [Periyodik Bakım](/eklentiler/bakim) | Adreste servis, ziyaretler, takvim ve rota; bakım sözleşmeleri ve kendiliğinden açılan bakım işi (tek eklenti) |

Eklenti listesi: [turaservis.com/eklentiler.html](https://turaservis.com/eklentiler.html)

## Birlikte çalışma {#birlikte}

Eklentiler birbirini tanır; biri kurulu değilse diğeri kendi başına çalışır. Örneğin:

- Ekip kuruluysa görev şablonları diğer eklentilerin izinlerini de taşır; teknisyen yalnız kendi
  işlerini görecek biçimde sınırlanırsa bu sınır parça taleplerinde, yerinde ziyaretlerde ve
  raporlarda da geçerlidir.
- Teklif reddedilince kaldırılan parça kalemleri Depo'ya döner.
- Ürün Takibi'nin satış kaydı, Teklif ve Garanti'de garanti beyanını doldurur.
- Yerinde Servis'in biten ziyaretleri Ekip'in hakedişine eklenir.

Her eklenti tek kullanıcıyla da çalışır: ekranlar ve işlemler izinle açılır, hiçbir görevin
doldurulması gerekmez.

## Kurulum ve kaldırma {#kurulum}

Eklentiyi sunucu yöneticisi kurar:

```bash
composer require bsinternet/turaservis-<eklenti>
php artisan turaservis:install <eklenti>     # tablolar, izinler (Sahip görevine verilir)
npm run build
```

Kaldırırken sıra önemlidir; `turaservis:uninstall` paketi silmeden **önce** çalışır:

```bash
php artisan turaservis:uninstall <eklenti>   # verileri silmek için: --purge-data
composer remove bsinternet/turaservis-<eklenti>
npm run build
```

Geçici olarak kapatmak için **Ayarlar → Sistem Araçları → Eklentiler** yeter; veri silinmez.
