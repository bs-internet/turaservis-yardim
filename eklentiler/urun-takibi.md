# Ürün Takibi

Sattığı ürüne servis veren işletme için: ürün kataloğu ve garanti süresi, satılan seri kaydı, servis
kabulde seriden garantiyi bulma ve cihaz yaşam döngüsü. Menüde **Ürünler** grubu: **Ürün Kataloğu**,
**Satılan Ürünler**, **Yedek Cihazlar**.

## Ürün kataloğu {#katalog}

Katalogda **model** durur, tek tek cihaz değil: ad, ürün kodu (model / stok kodu; seri no değil),
cihaz kategorisi ve markası, model ve **garanti süresi (ay)**, yeni üründe 24 ay. Kategori ve marka
çekirdeğin cihaz tanımlarıdır: satılan ürün servise cihaz olarak gelir. Fiyat burada tutulmaz. Ürünü
açınca o modelden satılan ürünlerin son seri numaraları ve garanti durumları görünür; **Tümünü gör**
Satılan Ürünler'i o ürünle süzer.

## Satılan ürünler {#satislar}

Her satır satılan bir ürün: seri no, ürün, satış tarihi, garanti bitişi, belge no ve müşteri (bayi
satışında boş kalabilir). Garanti bitişi ürünün süresinden hesaplanır, elle değiştirilebilir. Aynı seri numaralı
cihaz satışa kendiliğinden bağlanır. Liste garantide / dolmuş / garantisiz süzülür.

## Toplu içe aktarma {#ice-aktarma}

Ürünler ve satılan ürünler Excel (.xlsx), CSV ya da Excel'den kopyalanan satırlarla toplu eklenir. Önce
**önizleme**: her satırın ne olacağı (eklenecek / güncellenecek / atlanacak / hatalı) ve hata nedeni;
sonra **içe aktar**. Hatalı satırlar yazılmaz. Bir seferde en çok 5.000 satır.

- Ürün sütunları: Kod, Ad, Kategori, Marka, Model, Garanti (ay). Bulunamayan kategori ve marka eklenir.
- Satılan ürün sütunları: Seri no, Ürün kodu, Satış tarihi, Garanti bitişi, Belge no, Müşteri (e-posta,
  telefon ya da müşteri kodu).

## Servis kabulde {#kabul}

Yeni cihazın seri numarası bir satışla eşleşirse kategori, marka ve model dolar ve **Satış kaydı
bulundu** notu garanti durumunu gösterir; Teklif ve Garanti açıksa kabuldeki **Garanti durumu** da
satıştan dolar. Kabul anındaki satış garantisi kayda dondurulur; kayıt
sayfasında **Satış garantisi** kartı, servis listesinde süzgeci vardır. Fişte ve takip sayfasında
ürün ve satış tarihi yazar.

**Onarım süresi garantiye eklenir** (Servis Ayarları → Ürün Takibi, varsayılan açık): garanti içinde
gelen cihazın serviste geçen günleri satışın garanti bitişine bir kez eklenir.

## Cihazın yaşam döngüsü {#yasam}

- **Cihaz durumu:** cihaz kartındaki **Cihaz durumu** kartından *Kullanım dışı* (geri alınabilir) ya
  da *İmha edildi* (belge no ile, geri alınmaz). Böyle bir cihazla servis kaydı açılmaz.
- **Cihaz değişimi:** iş süren (Hazır olmamış, açık) servis kaydında **Cihaz değişimi → Değiştir**: yeni seri aynı müşteriye
  açılır, eskisi kullanım dışına alınır. Garanti ayara göre eskisinin bitişiyle sürer ya da değişim
  gününden yeniden başlar.
- **Yedek cihaz:** **Yedek Cihazlar** havuzu (rafta / emanette / kullanım dışı). Servis kaydından
  **Yedek cihaz → Ver** ile emanet verilir (Hazır kayıtta verilmez), **İade al** ile geri alınır. Emanetteki cihaz iade
  alınmadan kayıt teslim edilmez.

## Raporlar → Ürünler {#rapor}

Dönemde ürün başına satılan adet, servise gelen kayıt, garanti içinde gelen, değişimle verilen
cihaz, servise gelme oranı ve sık arızalar.
