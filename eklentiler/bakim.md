# Periyodik Bakım

Müşterisine periyodik bakım satan işletme için: bakım sözleşmeleri, kapsanan cihazlar ve bakım
planları; bakım günü gelince kendiliğinden açılan iş, kontrol listesi ve bakım tutanağı. Yerinde
Servis eklentisinin parçasıdır; **Servis Ayarları → Yerinde Servis → Periyodik bakım** ile açılıp
kapatılır (kapalıyken menü ve kartlar gizlenir, veri kalır).

## Bakım sözleşmeleri {#sozlesmeler}

**Yerinde Servis → Bakım Sözleşmeleri** (ya da müşteri kartının **Bakım** sekmesinden **Sözleşme
ekle**):

| Alan | Açıklama |
|---|---|
| **Müşteri** | Sonradan değişmez |
| **Ad, numara** | Numara kendiliğinden verilir (BK-2026-0001) |
| **Başlangıç / bitiş** | Bitiş boşsa süresiz |
| **Durum** | Taslak, yürürlükte, iptal. Bitişe 30 gün kala "Yakında bitiyor", bitişten sonra "Sona erdi" görünür |
| **Bedel** | Bilgi amaçlı; fatura kesilmez |
| **Bakım adresi** | Boşsa müşterinin kayıtlı adresi |

## Kapsanan cihazlar ve bakım planı {#plan}

Sözleşme sayfasında **Cihaz ekle**: müşterinin cihazı, bakım aralığı (her N gün / ay), ilk bakım
günü ve kontrol listesi.

- **Sıradaki bakım günü** önce ilk bakım günüdür, sonra her dönemden bir aralık sonrasıdır.
- Gün sözleşme bitişinden sonraya düşerse ya da sözleşme iptal edilirse plan durur.
- Cihaz kartında **Periyodik bakım** bölümü görünür.

## Bakım Tanımları {#tanimlar}

**Servis Tanımları → Bakım Tanımları**: cihaz kategorisine göre varsayılan bakım aralığı ve kontrol
listesi ("Kombi: her 12 ayda bir; brülör temizliği, baca gazı ölçümü…"). Alt kategori, kendi tanımı
yoksa üst kategorinin tanımını kullanır. Cihaz sözleşmeye eklenirken aralık buradan dolar; planın
kendi kontrol listesi boşsa kategorininki geçerlidir.

## Kendiliğinden açılan bakım işi {#bakim-isi}

Her sabah, bakım günü yaklaşan (varsayılan 7 gün kala) her plan için:

1. **Servis kaydı** açılır: yerinde, sözleşmenin bakım adresiyle, "Periyodik bakım (BK-…)".
2. Bakım gününe saatsiz bir **ziyaret** eklenir (tek teknisyen varsa ona; yoksa takvimden atanır);
   müşteriye randevu e-postası gider.
3. Plan bir sonraki döneme geçer. Aynı dönem iki kez açılmaz.

Bunun için sunucuda zamanlayıcının çalışması gerekir. **Yerinde Servis → Bakım Takvimi**:

- **Açılacak:** önümüzdeki 60 gün (gecikenler başta); **Şimdi aç** ile beklemeden açılır.
- **Açık bakım işleri** ve **son 30 günde bitenler** (sorunlu madde sayısıyla).

## Kontrol listesi ve bakım tutanağı {#tutanak}

Teknisyen bakım ziyaretini **Bitti** ile kapatırken kontrol listesini işaretler; işareti kaldırılan
madde "sorunlu" yazılır ve not eklenir. Sonuçlar **Bakım tutanağı** olarak fişte, takip sayfasında ve
üye alanında görünür; müşteri imzası teslim fişinde basılır.

## Hatırlatma ve uyarılar {#uyarilar}

- Bakım gününden önce müşteriye **hatırlatma** e-postası (varsayılan 2 gün önce).
- Sözleşme bitişinden önce, sözleşmeyi düzenleyebilen personele **yenileme uyarısı** (varsayılan 30
  gün önce; uygulama içi ve e-posta).
- İkisi de yalnız bir kez gider. Panoda **Açık bakım işi** ve **Yenilenecek sözleşme** kartları.

Gün sayıları **Servis Ayarları → Yerinde Servis**'ten değişir.
