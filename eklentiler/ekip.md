# Ekip

Tura Servis tek kullanıcılı kurulur: kurulumda açılan işletme sahibi (**Sahip** görevi) her şeyi
yapar. **Ekip** ikinci kişiyi getirir.

## Kullanıcılar, görevler, yetkiler {#kullanicilar}

**Ayarlar → Kullanıcılar** bölümünde:

- **Kullanıcılar:** kullanıcı eklenir; hoş geldin e-postasıyla kendi şifresini belirler. Durum
  (aktif / pasif), görev, e-posta onayı ve kullanıcının işlem ve giriş geçmişi.
- **Görevler:** izin kümeleri. **Görev Ekle → Şablondan başla** ile Teknisyen, Kabul / Danışma ya da
  Yönetici şablonu seçilir, gerekirse değiştirilir. Şablonlar kurulu eklentilerin işe uygun
  izinlerini de taşır.
- **Yetkiler:** izinlerin grup ve adları.

Hiçbir görev doldurulmak zorunda değildir; boş kalan işin sahibi Sahip'tir.

## Teknisyen ataması {#atama}

Her servis kaydının bir sorumlu teknisyeni olur:

- Kabul formunda seçilir ya da kayıt sayfasındaki **Teknisyen** kartından atanır.
- Teknisyen boştaki kaydı **Üzerime al** ile alır.
- Atanana uygulama içi bildirim ve e-posta gider.
- Servis listesinde Teknisyen sütunu ve süzgeci (Bana atananlar, Atanmamış, kişi).
- **Servislerim:** teknisyenin açık işleri; menüde rozet, panoda "Bana atanan".

**Servis Ayarları → Ekip**'teki "Teknisyen atanmadan işleme alınmasın" ayarı (varsayılan açık):
teknisyen olmayan biri atanmamış kaydı İşlemde'ye alamaz; teknisyen alırsa kayıt ona atanır.

## Yalnız kendi işleri {#kapsam}

Bir göreve "Yalnız kendine atanan servis kayıtlarını görür" izni verilirse o görevdeki kullanıcı
yalnız kendi işlerini ve (üzerine alabiliyorsa) boştakileri görür. Liste, kayıt sayfası, pano, arama
ve raporlar buna göre daralır; diğer eklentilerin ekranlarında da geçerlidir.

## Raporlar → Teknisyenler {#rapor}

Dönemde teknisyen başına teslim edilen kayıt, ciro, ortalama teslim süresi, şu an açık iş ve **geri
dönüş** (teslimden sonraki 30 gün içinde aynı cihaz yeniden geldiyse).

## Raporlar → Hakediş {#hakedis}

Teknisyen hakedişi iki kalemden hesaplanır, ikisi birlikte de kullanılabilir:

- **İş başı sabit tutar:** teslim edilen her kayıt için, kaydın sorumlu teknisyenine.
- **İşçilikten yüzde:** kaydın işçilik kalemlerinin KDV hariç toplamından (parça sayılmaz).

Yerinde Servis kuruluysa biten her ziyaret için ziyareti yapana **ziyaret başı tutar** da eklenir.

Oranlar aynı sayfada düzenlenir: bir **varsayılan** oran ve gerekirse teknisyene **özel oran** (özel
oranın boş alanı varsayılandan gelir).

- Hakediş kayıt teslim edildiği anda hesaplanır ve **dondurulur**: oran sonradan değişse de geçmiş
  dönem değişmez. **Yeniden hesapla** seçili dönemi güncel oranlarla baştan yazar.
- Teknisyene tıklayınca kayıt kayıt döküm açılır.
- "Yalnız kendi işleri" görevindeki teknisyen yalnız kendi hakedişini görür.
- Ödeme, avans ve muhasebe kaydı tutulmaz; ekran yalnız hesabı gösterir.
