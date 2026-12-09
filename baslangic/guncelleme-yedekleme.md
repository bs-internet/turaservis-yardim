# Güncelleme ve yedekleme

## Güncelleme {#guncelleme}

Yeni sürümün dosyalarını alın (`git pull` ya da yüklenen paket), ardından:

```bash
composer install --no-dev --optimize-autoloader
php artisan turaservis:update --build
```

`turaservis:update` siteyi bakıma alır, veritabanı yedeği alır, tabloları günceller, yetkileri
tamamlar, eklentilerin kurulum adımlarını çalıştırır ve önbelleği temizler. Komut satırı olmayan
sunucularda panelde çıkan **Güncellemeyi tamamla** düğmesi aynı işi yapar.

## Gece yedeği {#yedek}

Sistem her gece 03:30'da veritabanının yedeğini sunucuda saklar (en yeni 14 yedek). Sunucu kaybına
karşı yedeğin başka bir yere de gitmesi gerekir; iki yol var:

- **E-posta:** **Ayarlar → Genel Ayarlar → Yedekleme** ekranında adresleri ve zip şifresini
  girin; yedek her gece şifreli zip olarak gönderilir. Şifre girilmezse e-posta gitmez.
- **Uzak disk:** sunucu yöneticiniz `.env` dosyasında S3, FTP ya da SFTP diski tanımlar.

## Neyi yedeklemelisiniz? {#neler}

| Ne | Nerede | İçinde |
|---|---|---|
| **Veritabanı** | MySQL / MariaDB | Bütün kayıtlar ve ayarlar (gece yedeği bunu alır) |
| **Yüklenen dosyalar** | `storage/app` klasörü | Servis fotoğrafları, logolar, imzalar |
| **`.env` dosyası** | Proje klasörü | Veritabanı ve e-posta bilgileri, uygulama anahtarı (`APP_KEY`) |

::: danger APP_KEY'i kaybetmeyin
`APP_KEY`, iki adımlı doğrulama gibi şifrelenmiş verileri açan anahtardır. `.env` dosyasını
yedekle birlikte, güvenli bir yerde saklayın.
:::
