# Servis Tanımları

**Ayarlar → Servis Tanımları** servis akışının tanımlarını toplar. Bölümün ilk sayfası her tanımın
durumunu (kaç kayıt, eksik ayar) özetler.

## Servis Ayarları {#servis-ayarlari}

- **Servis numarası:** önek, yıl ve sıra hanesi (ör. `SRV-2026-0001`).
- **Arıza tespiti:** açıksa arıza tespiti girilmeden kayıt Hazır'a geçmez (varsayılan kapalı).

Kurulu eklentiler bu sayfanın altına kendi ayar bölümlerini ekler (Depo, Teklif ve Garanti, Ekip,
Ürün Takibi, Yerinde Servis).

## Fiyat Listesi {#fiyat-listesi}

Parça ve işçilik fiyatlarının tek kaynağıdır: ad, kod, tür (işçilik / parça), birim fiyat (KDV hariç)
ve KDV oranı. Kalem eklerken listeden seçilen fiyat ve KDV kaleme kopyalanır; fiyat sonra değişse de
geçmiş kayıtlar değişmez.

## Tanımlı Arızalar ve Tanımlı Hasarlar {#arizalar}

- **Tanımlı arızalar:** kabulde tıklanarak seçilen sık arızalar ("Açılmıyor", "Ekran kırık"…).
- **Tanımlı hasarlar:** kabulde cihazın hâli ("Ekran çizik", "Kasa ezik"…); fişte yazar.

İkisi de kategoriye özel olabilir: bir maddeye kategori verilirse yalnız o kategorideki (ve alt
kategorilerindeki) cihazlarda çıkar; kategorisiz madde her cihazda çıkar.

## Teslim Öncesi Kontrol {#kontrol}

Kayıt Hazır'a geçerken işaretlenen maddeler ("Test çalıştırması yapıldı", "Cihaz temizlendi"…).
Kategoriye özel olabilir; madde tanımlı değilse hiçbir şey sorulmaz.

## Özel Alanlar {#ozel-alanlar}

Müşteri, cihaz ve servis kaydı formlarına kendi alanlarınızı eklersiniz.

| Ayar | Seçenekler |
|---|---|
| **Nerede** | Müşteri, cihaz, servis kaydı (eklentiler kendi kayıtlarını ekleyebilir) |
| **Tür** | Kısa metin, uzun metin, sayı, tarih, seçim listesi, evet / hayır |
| **Zorunlu** | Doldurulmadan kayıt kaydedilmez |
| **Kategori** | Cihaz alanı yalnız bir kategoride (ve alt kategorilerinde) çıkabilir |
| **Müşteriye göster** | Fişte ve takip sayfasında "Ek bilgiler" bölümünde yazar |

## Servis Durumları {#durumlar}

Akıştaki durumların adı ve rengi değiştirilebilir. İşletmenize özel **ara durumlar** ("Parça
bekleniyor", "Dış serviste"…) İşlemde ile Hazır arasına eklenir; ara durumdaki kayıt kalem alabilir
ve Hazır'a geçebilir. Ana durumlar (Kabul edildi, İşlemde, Hazır, Teslim edildi, İptal) silinmez.
