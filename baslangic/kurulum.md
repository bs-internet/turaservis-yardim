# Kurulum

## Gereksinimler {#gereksinimler}

- PHP 8.4 ya da üzeri ve Composer
- MySQL 8+ ya da MariaDB 10.6+ (boş bir veritabanı, `utf8mb4`)
- Node.js 22 LTS (en az 20.19) — ön yüzü derlemek için
- Cron (zamanlanmış görevler ve e-posta kuyruğu)

## Komut satırından (önerilen) {#komut-satiri}

```bash
git clone https://github.com/bs-internet/turaservis.git
cd turaservis
composer install --no-dev --optimize-autoloader
npm ci && npm run build
php artisan turaservis:setup
```

`turaservis:setup` veritabanı bilgilerini, site adresini ve işletme sahibinin hesabını sorar;
`.env` dosyasını yazar, tabloları kurar ve sistemi canlı kipe alır.

## Tarayıcıdan {#tarayici}

Bağımlılıkları kurulmuş ve ön yüzü derlenmiş dosyaları (`vendor/` ve `public/build/` dahil) sunucuya
yükleyip site adresini açın. **Kurulum sihirbazı** (`/kurulum`) gereksinimleri denetler, veritabanı
bilgilerini ve işletme sahibinin hesabını alır. Kurulum bitince sihirbaz kapanır; dosyaları
yükledikten sonra kurulumu bekletmeden tamamlayın.

Sihirbaz iki seçenek sunar:

- **Boş yükle:** yalnız temel veriler (ülke, il, ilçe, para birimi, vergi oranları).
- **Örnek verileri yükle:** cihaz kategorileri, markalar, müşteriler ve farklı durumlarda servis
  kayıtları. Sistemi tanımak için uygundur; o sırada kurulu eklentilerin örnek verileri de gelir.

## Zamanlanmış görevler {#cron}

Gece yedeği, e-posta kuyruğu ve eklentilerin zamanlanmış işleri (teklif hatırlatması, bakım işi
gibi) zamanlayıcıyla çalışır. Sunucunun cron'una ekleyin:

```
* * * * * cd /yol/turaservis && php artisan schedule:run >> /dev/null 2>&1
```

Paylaşımlı hostingde yalnız bu cron yeter: zamanlayıcı e-posta kuyruğunu da her dakika boşaltır.
VPS'te isterseniz Supervisor gibi bir süreç yöneticisiyle sürekli bir kuyruk işleyicisi
(`php artisan queue:work --tries=3`) çalıştırabilirsiniz.

## Canlı ortam ayarları {#canli}

`.env` dosyasında:

| Ayar | Ne işe yarar |
|---|---|
| `MAIL_*` | E-posta gönderimi (SMTP sunucusu, kullanıcı, şifre, gönderen adresi) |
| `TRUSTED_PROXIES=cloudflare` | Sunucu Cloudflare ya da bir ters proxy arkasındaysa (gerçek IP adresleri için) |
| `TURASERVIS_ERROR_ALERTS_TO` | Hataların bildirileceği ek e-posta adresleri |
| `TURASERVIS_BACKUP_DISK` | Gece yedeğinin kopyalanacağı uzak disk (S3, FTP, SFTP) |
| `TURASERVIS_API_ENABLED=false` | REST API ve MCP'yi tamamen kapatır |

Kurulumdan sonra: [İlk ayarlar](/baslangic/ilk-ayarlar).
