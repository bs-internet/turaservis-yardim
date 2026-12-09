# Depo

Parça kataloğu, depolar, stok hareketi, alış, sayım ve serviste parça kullanımı.

Menüde **Depo** grubu: **Parçalar**, **Parça Talepleri**, **Stok Hareketleri** (Hareketler, Alışlar,
Sayımlar, Transferler) ve **Depo Tanımları** (Depolar, Birimler, Markalar, Kategoriler).

## Parçalar {#parcalar}

**Depo → Parçalar**: stok kodu, marka, kategori (alt kategorili), stok birimi, kritik stok seviyesi
ve özel alanlar. Satış fiyatı ve KDV çekirdeğin **Fiyat Listesi**'nde tutulur; parça formundan da
değişir. Alış birimleri tanımlanır (1 koli = 24 adet); stok her zaman stok biriminde tutulur.

## Depolar {#depolar}

Kurulumda **Ana Depo** gelir. Tek depo varken depo hiçbir ekranda görünmez; ikinci depo eklenince
depo seçimi, depo bazında stok ve transfer açılır.

## Stok hareketleri {#hareketler}

Her giriş ve çıkış kayıt altındadır; hareket silinmez, yanlış hareket ters hareketle düzeltilir.

| Hareket | Ne yapar |
|---|---|
| **Alış** | Belge no, tarih, alış birimiyle giriş |
| **Sayım** | Sayılan miktarla stok arasındaki fark kadar düzeltme |
| **Transfer** | Depodan depoya |
| **Elle giriş / çıkış** | Gerekçeyle |

**Kritik stok:** seviyenin altına düşen parçalar listede süzülür, menüde rozet ve panoda kart çıkar.

## Serviste parça {#servis}

Servis kaydına kalem eklerken parça listeden seçilir; kullanılabilir stok görünür, kaydedince stoktan
düşer. Kalem değişince ya da silinince stok düzelir; kayıt iptal edilince parçalar depoya döner
(ayar).

## Parça talebi {#talep}

Parça verme yetkisi olmayan kullanıcı (ör. teknisyen) servis kaydından **Parça iste** ile talep açar.
Yetkili kişi **Depo → Parça Talepleri**'nden tamamını ya da bir kısmını verir. Teknisyen kaleme
yalnız o servise verilen parçayı girer, kullanmadığını iade eder. Bekleyen talep ya da kullanılmamış
parça varken kayıt teslim edilmez.

Tek kullanıcılı kurulumda işletme sahibi parça verme yetkisine sahip olduğu için talep adımı hiç
görünmez; parça doğrudan stoktan düşer.

## Ayarlar {#ayarlar}

**Servis Tanımları → Servis Ayarları → Depo**: eksi stoğa izin, iptalde parçaları depoya geri alma,
parça verme yetkisi olmayanlar parçayı depodan istesin.
