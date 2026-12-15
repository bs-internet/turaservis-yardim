import { defineConfig } from 'vitepress';

export default defineConfig({
    lang: 'tr-TR',
    title: 'Tura Servis Yardım',
    description:
        'Tura Servis kurulum ve kullanım rehberi: servis kabulü, durum akışı, tahsilat ve teslim, müşteriler, cihazlar, raporlar ve eklentiler.',
    cleanUrls: true,
    lastUpdated: true,
    srcExclude: ['README.md'],
    head: [['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }]],

    themeConfig: {
        logo: '/favicon.png',
        siteTitle: 'Tura Servis',

        nav: [
            { text: 'Başlarken', link: '/baslangic/kurulum' },
            { text: 'Kullanım', link: '/servis/' },
            { text: 'Eklentiler', link: '/eklentiler/' },
            { text: 'Geliştirici', link: '/gelistirici/' },
            { text: 'turaservis.com', link: 'https://turaservis.com' },
        ],

        sidebar: [
            {
                text: 'Başlarken',
                collapsed: false,
                items: [
                    { text: 'Tura Servis nedir?', link: '/baslangic/' },
                    { text: 'Kurulum', link: '/baslangic/kurulum' },
                    { text: 'Panel tanıtımı', link: '/baslangic/panel-tanitimi' },
                    { text: 'İlk ayarlar', link: '/baslangic/ilk-ayarlar' },
                    { text: 'Güncelleme ve yedekleme', link: '/baslangic/guncelleme-yedekleme' },
                ],
            },
            {
                text: 'Servis',
                collapsed: false,
                items: [
                    { text: 'Servis süreci', link: '/servis/' },
                    { text: 'Servis kabulü', link: '/servis/kabul' },
                    { text: 'Servis kaydı ve durumlar', link: '/servis/kayit' },
                    { text: 'Kalemler ve arıza tespiti', link: '/servis/kalemler' },
                    { text: 'Tahsilat ve teslim', link: '/servis/teslim' },
                    { text: 'Fiş, takip sayfası ve bildirimler', link: '/servis/fis-takip' },
                ],
            },
            {
                text: 'Müşteriler ve cihazlar',
                collapsed: true,
                items: [
                    { text: 'Müşteriler', link: '/musteriler/' },
                    { text: 'Cihazlar', link: '/musteriler/cihazlar' },
                    { text: 'Müşterinin gördükleri', link: '/musteriler/uye-alani' },
                    { text: 'Kişisel veriler (KVKK)', link: '/musteriler/kvkk' },
                ],
            },
            {
                text: 'Raporlar',
                collapsed: true,
                items: [{ text: 'Özet, Kasa, Alacaklar', link: '/raporlar/' }],
            },
            {
                text: 'Ayarlar',
                collapsed: true,
                items: [
                    { text: 'Servis Tanımları', link: '/ayarlar/servis-tanimlari' },
                    { text: 'Genel Ayarlar', link: '/ayarlar/genel-ayarlar' },
                    { text: 'Tanımlamalar', link: '/ayarlar/tanimlamalar' },
                    { text: 'Sistem Araçları', link: '/ayarlar/sistem-araclari' },
                    { text: 'Profil ve güvenlik', link: '/ayarlar/profil' },
                ],
            },
            {
                text: 'Eklentiler',
                collapsed: true,
                items: [
                    { text: 'Eklentiler', link: '/eklentiler/' },
                    { text: 'Ekip', link: '/eklentiler/ekip' },
                    { text: 'Depo', link: '/eklentiler/depo' },
                    { text: 'Teklif ve Garanti', link: '/eklentiler/teklif-garanti' },
                    { text: 'Ürün Takibi', link: '/eklentiler/urun-takibi' },
                    { text: 'Yerinde Servis', link: '/eklentiler/yerinde-servis' },
                    { text: 'Periyodik Bakım', link: '/eklentiler/bakim' },
                ],
            },
            {
                text: 'Geliştirici',
                collapsed: true,
                items: [
                    { text: 'API ve MCP', link: '/gelistirici/' },
                    { text: 'Eklenti geliştirme', link: '/gelistirici/eklenti-gelistirme' },
                ],
            },
        ],

        search: {
            provider: 'local',
            options: {
                translations: {
                    button: { buttonText: 'Ara', buttonAriaLabel: 'Ara' },
                    modal: {
                        noResultsText: 'Sonuç bulunamadı',
                        resetButtonTitle: 'Temizle',
                        footer: { selectText: 'seç', navigateText: 'gezin', closeText: 'kapat' },
                    },
                },
            },
        },

        outline: { label: 'Bu sayfada', level: [2, 3] },
        docFooter: { prev: 'Önceki', next: 'Sonraki' },
        lastUpdated: { text: 'Son güncelleme' },
        returnToTopLabel: 'Yukarı',
        sidebarMenuLabel: 'Menü',
        darkModeSwitchLabel: 'Görünüm',
        footer: {
            message: 'Tura Servis · AGPLv3 · <a href="https://api.turaservis.com">API belgesi</a> · <a href="https://turaservis.com/eklentiler.html">Eklentiler</a>',
            copyright: '© 2026 BS İnternet Hizmetleri',
        },
        socialLinks: [{ icon: 'github', link: 'https://github.com/bs-internet/turaservis' }],
    },
});
