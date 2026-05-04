# Margot Butik — Web Sitesi

Maltepe Mimar Sinan Caddesi'nde 10. yılını kutlayan kadın giyim butiğinin kurumsal sitesi.

## Stack

- **HTML5** + **Vanilla CSS** + **Vanilla JavaScript** (framework yok)
- **Vite 6** dev server / production build
- **Sharp** ile responsive WebP görsel pipeline'ı
- **Prettier** + **ESLint**
- **Fraunces** (display) + **Instrument Sans** (body) — Google Fonts

## Site yapısı

```
.
├── index.html          # Ana sayfa
├── hakkimizda.html
├── urunler.html        # 24 ürün + kategori filtresi
├── iletisim.html
├── styles.css          # ~1100 satır, BEM, design tokens
├── script.js           # nav scroll, mobil menü, scroll-reveal, monolith,
│                       # hero parallax, "today" highlight, ürün filtresi
├── logo.svg            # currentColor uyumlu marka mark
├── images/             # Optimize edilmemiş kaynak görseller
├── _research/          # Tasarımı besleyen veri kaynakları
│   ├── gmaps.json
│   ├── trendyol-products.json
│   ├── instagram-posts.json
│   ├── sources.json    # Sitedeki her cümlenin kaynağa bağlanması
│   ├── copy.json       # Sayfa-bazlı doğrulanmış metin
│   ├── design-decisions.md
│   └── _screenshots/, assets/
├── scripts/build-images.mjs
├── package.json
├── vite.config.js
├── eslint.config.js
└── .prettierrc
```

## Çalıştırma

Bağımlılıkları kur (ilk kez):

```bash
npm install
```

Yerel geliştirme sunucusu (http://localhost:5173):

```bash
npm run dev
```

Üretim derlemesi:

```bash
npm run build
npm run preview   # dist/ klasörünü 4173 portunda servisle
```

Responsive WebP üret (production deploy öncesi):

```bash
npm run images
```

Format / lint:

```bash
npm run format
npm run lint
```

## Tasarım yönü

**01 Minimalism & Swiss Style / Editorial** — `_research/design-decisions.md` içinde
gerekçe, palet, tipografi, motion ve interaction state'leri tek dosyada.

- Renk: krem `#FAF7F0` zemin · derin lacivert `#0C1D3F` metin · sıcak altın `#BFA67A` aksent
- Tipografi: Fraunces (variable serif) + Instrument Sans
- Layout: 12-col asimetrik editorial grid · 4/8 spacing rhythm · cömert whitespace
- Motion: 220ms `ease-out`, scroll-stagger, hero parallax, "MARGOT" monolith reveal

## İçerik kuralları

Sitedeki her cümle `_research/sources.json`'a bağlı. Sahte yorum, lorem ipsum, stok
fotoğraf veya doğrulanmamış iddia **yok**. İtalya / İtalyan bayrak referansları
kullanıcı direktifi ile siteden çıkarılmıştır.

Eksik veri = bölüm yok. Yorumlar sayfası kasıtlı olarak yok — Google Maps yorumları
metinsiz olduğu için sadece "5.0 ★ — 2 değerlendirme" rozeti gösteriliyor.

## Deploy

Sitenin tek bir `dist/` klasörüne build edilir; herhangi bir statik hosting
(Vercel, Netlify, GitHub Pages, Hostinger, FTP) çalışır.

## Lisans

© 2026 Margot Butik. Tüm hakları saklıdır.
