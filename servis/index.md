# Servis süreci

Bir cihazın servisteki yolculuğu dört adımdan geçer. Her adım servis kaydının başındaki
düğmelerle ilerler; serbest bir "durum değiştir" menüsü yoktur, akış kurallıdır.

```
Kabul edildi  →  İşlemde  →  Hazır  →  Teslim edildi
                                 (her açık adımdan: İptal)
```

| Adım | Ne olur | Sayfa |
|---|---|---|
| **Kabul edildi** | Müşteri, cihaz ve şikâyet yazılır; fiş verilir | [Servis kabulü](/servis/kabul) |
| **İşlemde** | Arıza tespit edilir, işçilik ve parça kalemleri yazılır | [Kalemler ve arıza tespiti](/servis/kalemler) |
| **Hazır** | İş bitmiştir; teslim öncesi kontrol işaretlenir, müşteriye haber gider | [Servis kaydı ve durumlar](/servis/kayit) |
| **Teslim edildi** | Kalan borç tahsil edilir ya da "sonra ödenecek" denir, teslim alan yazılır | [Tahsilat ve teslim](/servis/teslim) |

İşletmeniz "Parça bekleniyor", "Dış serviste" gibi **ara durumlar** kullanıyorsa bunlar İşlemde ile
Hazır arasına eklenir: **Ayarlar → Servis Tanımları → Servis Durumları**.

Müşteri her adımı fişteki QR koddan açtığı **takip sayfasından** izler; kabulde, Hazır'da ve
teslimde e-posta alır: [Fiş, takip sayfası ve bildirimler](/servis/fis-takip).

::: tip Eklentilerle
Teklif ve Garanti eklentisi akışa "Onay bekliyor" adımını, Depo eklentisi parça talebini, Yerinde
Servis eklentisi adreste ziyareti ekler. Bkz. [Eklentiler](/eklentiler/).
:::
