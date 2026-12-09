# Tura Servis Yardım

[yardim.turaservis.com](https://yardim.turaservis.com) sitesinin kaynağı. Site
[VitePress](https://vitepress.dev) ile üretilir ve `main` dalına her gönderimde GitHub Actions ile
GitHub Pages'e yayınlanır.

## Yerelde çalıştırma

```bash
npm ci
npm run dev       # http://localhost:5173
npm run build     # .vitepress/dist
```

## Yapı

| Klasör | İçerik |
|---|---|
| `baslangic/` | Tanıtım, kurulum, panel, ilk ayarlar, güncelleme ve yedekleme |
| `servis/` | Servis süreci: kabul, kayıt ve durumlar, kalemler, tahsilat ve teslim, fiş ve takip |
| `musteriler/` | Müşteriler, cihazlar, müşterinin gördükleri, KVKK |
| `raporlar/` | Özet, Kasa, Alacaklar |
| `ayarlar/` | Servis Tanımları, Genel Ayarlar, Tanımlamalar, Sistem Araçları, Profil |
| `eklentiler/` | Ekip, Depo, Teklif ve Garanti, Ürün Takibi, Yerinde Servis, Periyodik Bakım |
| `gelistirici/` | API ve MCP, eklenti geliştirme |

Menü `.vitepress/config.mts` dosyasındadır. Yeni sayfa eklerken oraya da ekleyin.

## Yazım kuralları

- Ekran adlarını paneldeki gibi yazın ve yolu `→` ile verin: **Ayarlar → Servis Tanımları → Fiyat Listesi**.
- Kullanıcı sayfalarında kod, tablo adı ya da teknik terim kullanmayın; bunlar `gelistirici/` bölümüne.
- Eklentiyle gelen özellikleri ilgili eklenti sayfasında anlatın; çekirdek sayfalarında yalnız
  "eklenti kuruluysa" diye bağlantı verin.
