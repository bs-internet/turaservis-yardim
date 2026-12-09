# Eklenti geliştirme

Tura Servis eklentisi bir **Composer paketidir**. Çekirdeğe dokunmadan menü, ekran, rota, izin,
e-posta, API uç noktası ve MCP aracı ekler; çekirdeğin **kanca (hook) ve kayıt (registry)** sistemine
bağlanır.

## Temel kurallar {#kurallar}

- Eklenti çekirdek tablolarına kolon eklemez; kendi tablolarını kullanır ve servis kaydına, cihaza,
  müşteriye kimlikle bağlanır.
- Panel rota adı = izin adı. Her panel işinin aynı adlı bir API rotası ve bir MCP aracı olur.
- Yan etkiler (işlem kaydı, bildirim, e-posta) yalnız olay → dinleyici zinciriyle yapılır.
- Eklenti tek kullanıcıyla da çalışır, işi izne bağlar. Diğer eklentileri adıyla tanıyıp birlikte
  çalışabilir; o eklenti yoksa kendi hâline döner.
- Ön yüz çekirdeğin bileşenlerini kullanır; eklentinin kendi tasarım sistemi olmaz.

## Genişletme noktaları {#noktalar}

| Nerede | Ne eklenir |
|---|---|
| Menü, izinler, rotalar | `panel.menu.register`, `panel.permissions.register`, `panel.routes.register`, `api.routes.register` |
| Servis kaydı sayfası | Kart, sekme, akış düğmesi; kabul / kalem / teslim formlarına alan |
| Listeler | Sütun, süzgeç, kapsam (görünürlük sınırı) |
| Durum akışı | Yeni durum, geçiş ve kapanış engelleri |
| Fiş ve takip sayfası | Metin bölümü, gömülü görsel (ör. imza) |
| Pano, arama, raporlar | Sayı kartı, arama kaynağı, Raporlar sayfası |
| Örnek veri | Kurulum sihirbazının örnek verisine ek |

Kurulum: `composer require` → `php artisan turaservis:install <anahtar>` → `npm run build`. Kaldırma:
`turaservis:uninstall` (paketten önce) → `composer remove`.

Mimari ve kuralların tamamı çekirdek deposundaki **AGENTS.md** dosyasında (*Module system*); en küçük
çalışan iskelet için örnek eklenti şablonu kullanılır.
