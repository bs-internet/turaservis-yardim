# Profil ve güvenlik

Sağ üstteki profil menüsünden açılır; her kullanıcı yalnız kendi profilini görür.

| Sayfa | İçinde |
|---|---|
| **Bilgilerim** | Ad, e-posta (değiştirmek mevcut şifreyi ister; eski adrese bilgi e-postası gider) |
| **Bildirimler** | Uygulama içi bildirimler |
| **Oturum Kayıtları** | Girişleriniz ve açık oturumlarınız; diğer cihazlardaki oturumları kapatma |
| **Güvenlik** | Şifre değiştirme, iki adımlı doğrulama (doğrulama uygulamasıyla), kurtarma kodları |
| **Tercihler** | Açık / koyu görünüm |
| **API Anahtarları** | REST API ve MCP için anahtarlar |

## İki adımlı doğrulama {#2fa}

**Güvenlik**'te açılır: doğrulama uygulamasıyla (Google Authenticator, Microsoft Authenticator…) QR
kod okutulur, uygulamadaki kod girilir. Kurtarma kodlarını güvenli bir yerde saklayın; telefon
kaybolursa bu kodlarla girilir. Yeni bir cihazdan giriş yapıldığında e-posta gelir.

## API anahtarları {#api}

**API Anahtarları**'ndan anahtar oluşturulur: ad, yetki (*Yalnız okuma* ya da *Okuma ve yazma*) ve
geçerlilik (30 gün, 90 gün, 1 yıl, süresiz). Anahtarın düz metni yalnız oluşturulduğu anda bir kez
gösterilir. Anahtar sizin izinlerinizle çalışır; silinince hemen durur.

Anahtarın kullanımı: [API ve MCP](/gelistirici/).
