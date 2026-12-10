# Servis kaydı ve durumlar

Servis listesinden bir kayda tıklayınca kayıt sayfası açılır. Üstte durum ve akış düğmeleri,
altında sekmeler vardır.

## Sekmeler {#sekmeler}

| Sekme | İçinde |
|---|---|
| **Genel** | Müşteri ve cihaz, şikâyet, arıza tespiti, fotoğraflar, tutarlar; eklentilerin kartları |
| **Servis İşlemleri** | İşçilik ve parça kalemleri |
| **Ödemeler** | Tahsilatlar (kayıt Hazır olduğunda ya da teslimden sonra görünür) |
| **Notlar** | Yalnız panelde görünen iç notlar |
| **Geçmiş** | Durum değişiklikleri ve kayıtta yapılan her iş, kim ve ne zaman |

## Durum akışı {#akis}

| Durum | Gidilebilen | Kural |
|---|---|---|
| **Kabul edildi** | İşlemde | "İşleme al" düğmesi. Kayıt bilgileri (şikâyet, arızalar, aksesuarlar, not) yalnız bu durumda düzenlenir |
| **İşlemde** | Hazır, ara durumlar | Kalemler ve arıza tespiti bu durumda girilir. Ayara göre arıza tespiti girilmeden Hazır'a geçilmez |
| **Hazır** | Teslim edildi, İşlemde (geri) | Teslim öncesi kontrol maddeleri işaretlenir; müşteriye "cihazınız hazır" e-postası gider. Kalem ve arıza tespiti değişmez; değiştirmek için kaydı İşlemde'ye alın |
| **Teslim edildi** | — | Kayıt kapanır |

Açık her adımdan **İptal** edilebilir; iptal nedeni zorunludur, kapanan kayıtta değişiklik
yapılmaz.

## Teslim öncesi kontrol {#kontrol}

**Servis Tanımları → Teslim Öncesi Kontrol**'de madde tanımladıysanız ("test çalıştırması
yapıldı", "cihaz temizlendi"…), kayıt Hazır'a geçerken cihazın kategorisine uyan maddelerin hepsi
işaretlenir. Her geçiş kayda yazılır; kayıt İşlemde'ye dönüp yeniden Hazır olursa yeni kontrol
yapılır.

## Fotoğraflar ve notlar {#fotograf}

Kayda en çok 30 fotoğraf eklenir; telefondan çekilen fotoğraf küçültülür ve konum bilgisi silinir.
Fotoğraflar ve notlar müşteriye gösterilmez.
