# Teklif ve Garanti

## Fiyat teklifi {#teklif}

Teklif, servis kaydına yazılmış kalemlerin o anki kopyasıdır. Kayıt sayfasından **Teklif gönder**:

- Kayıt **Onay bekliyor** durumuna geçer; yanıt gelene kadar kalemler ve arıza tespiti kilitlenir.
- Her yeni teklif bir revizyondur; eskiler silinmez. Teklif çıktısı yazdırılabilir.

### Müşteri onayı {#onay}

| Yol | Nasıl |
|---|---|
| **Telefon** | Müşteri telefonda yanıt verir; personel görüştüğü kişinin adıyla panelden işler |
| **Takip sayfası** | Müşteri "Yanıt için kod gönder" der; e-postasına gelen 6 haneli kodla onaylar ya da reddeder |
| **Üye alanı** | Üyeliği olan müşteri servis detayında yanıt verir |

- **Onay:** kayıt İşlemde'ye döner. Onaydan sonra kalem eklenirse fark görünür; ayara göre Hazır'ı
  engeller ya da yalnız uyarır.
- **Ret:** kalemler kalkar, ayardaki servis ücreti yazılır, kayıt **Müşteri reddetti** durumuna geçer
  ve cihaz onarılmadan teslim edilir.
- **Süre:** yanıt süresi (varsayılan 72 saat) dolmadan müşteriye bir kez hatırlatma gider. Süresi
  dolan teklif ret sayılmaz; personele haber verilir, geç gelen yanıt panelden işlenir.

## Garanti {#garanti}

- **Kabulde garanti beyanı:** garanti durumu (garantide / süresi dolmuş / bilinmiyor), dayanağı
  (fatura, garanti belgesi, üretici, müşteri beyanı), bitiş tarihi ve belge numarası. Beyan kayda
  dondurulur, cihazın garanti geçmişine eklenir; fişte ve takip sayfasında görünür.
- **Garanti dışı kararı:** kayıt sayfasındaki **Garanti** kartından verilir; neden zorunludur, en çok
  5 kanıt fotoğrafı eklenir (müşteriye gösterilmez). Karar yetkisi olmayan öneri açar, yetkili
  onaylar ya da reddeder.
- **Müşteri rızası:** garantide gelen cihaz garanti dışına alınırsa müşteriden aynı yollarla onay
  istenir; onay gelene kadar kalem yazılmaz.

### Garanti kapsamındaki kayıtta kalemler {#kalem-kapsami}

Kayıt garanti kapsamındaysa (kabuldeki beyan ya da garanti kararı) her kalemin bir kapsamı vardır:

- **Garantiden** (varsayılan): müşteriye ücretsizdir. Fişte, takip sayfasında, üye alanında ve
  e-postada "Garanti kapsamında" notuyla **0 TL** yazılır.
- **Ücretli:** garantinin karşılamadığı parça ya da müşterinin istediği ek ürün. Kalem formundaki
  **Garanti kapsamı** seçiminden işaretlenir.

Müşteri yalnız ücretli kalemleri öder; özette "Ücretsiz kalemler" satırı düşülür, alacaklar ve
raporlar ödenecek tutarla hesaplanır. **Teklif yalnız ücretli kalemlere** gider: hepsi garantidense
teklif gönderilemez. Garantili işte müşteri ek kalemi reddederse yalnız o kalem kalkar, garantili iş
sürer ve servis ücreti yazılmaz. Kayıt sonradan garanti kapsamına alınırsa yazılmış kalemler
garantiden sayılır; garanti dışına alınırsa hepsi ücretli olur.

Servis listesinde **Garanti** ve **Onay** süzgeçleri, panoda **Onay bekleyen** kartı vardır.

## Ayarlar {#ayarlar}

**Servis Tanımları → Servis Ayarları → Teklif ve Garanti**: yanıt süresi, hatırlatma, servis ücreti
ve KDV'si, takip sayfasından / üye alanından onay, onaylanmamış fark kuralı. **Garanti Dışı
Nedenleri** Servis Tanımları altındadır.

Süre dolumu ve hatırlatma zamanlayıcıyla çalışır (sunucuda cron gerekir).
