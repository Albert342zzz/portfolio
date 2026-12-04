# Migrasi Portfolio: Laravel + Canvas → Next.js (redesign modern)

## Status

| Fase | Isi                                                            | Status     |
| ---- | -------------------------------------------------------------- | ---------- |
| 1    | Scaffold + config                                              | ✅ selesai |
| 2    | Aset + content layer                                           | ✅ selesai |
| 2b   | Serah-terima (`CLAUDE.md`, dokumen ini, `SOURCE-REFERENCE.md`) | ✅ selesai |
| 3    | Design system                                                  | ✅ selesai |
| 4a   | Shell: Header, MobileMenu, Footer `#contact`, ikon, skip link  | ✅ selesai |
| 4b   | Shell: nav aktif (`aria-current`), `GoToTop`, `not-found.tsx`  | ✅ selesai |
| 5    | Primitif animasi (`Reveal`, `Counter`, `WordCycle`)            | ✅ selesai |
| 6    | Works index + project detail                                   | ✅ selesai |
| 7    | Home                                                           | ✅ selesai |
| 8    | About                                                          | ✅ selesai |
| 9    | SEO                                                            | ✅ selesai |
| 10   | Polish + gate                                                  | ✅ selesai |
| 11a  | Restyle mengikuti situs lama: home                             | ✅ selesai |
| 11b  | Restyle: header + footer                                       | ✅ selesai |
| 11c  | Restyle: about, works, detail project, 404                     | ✅ selesai |

Per akhir Fase 10: `typecheck`, `lint`, `format:check`, `build`, dan `build:static` lolos di Next 16.4.6; `npm audit --omit=dev` 0 kerentanan. Semua route `○`/`●` statis: `/`, `/about`, `/works`, `/works/{car,hope,car-intern}`, `/sitemap.xml`, `/robots.txt`, dua `opengraph-image`, `404`. Diverifikasi di HTML export: satu `<h1>` per halaman, semua `<img>` punya `alt` + `width`/`height`, canonical + sitemap sama-sama ber-trailing-slash di static export, JSON-LD `Person` valid, nilai counter/testimoni ada di HTML tanpa JS. Screenshot headless Edge (desktop 1280 dan iframe 320/375) tanpa overflow horizontal.

**Yang belum bisa diverifikasi otomatis — cek manual:** navigasi keyboard penuh (menu mobile, carousel, lightbox, fokus kembali ke pemicu), NVDA, Lighthouse di build produksi, dan perbandingan konten akhir dengan situs Laravel (§11 poin 4, 5, 6, 12).

## Koreksi terhadap plan ini (ditemukan saat eksekusi Fase 1–2)

Plan di bawah ditulis sebelum scaffold dijalankan. Poin-poin berikut **menggantikan** bagian plan yang bertentangan:

1. **Tidak ada flag `--turbopack`** di `create-next-app` 16.4; Turbopack sudah default untuk `dev` dan `build`. Perintah yang benar-benar dijalankan:
   `npx create-next-app@latest portfolio-next --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --no-react-compiler --no-cache-components --agents-md --no-agent-feedback --disable-git --yes`
2. **Tailwind tidak lewat PostCSS.** Template memakai loader `@tailwindcss/turbopack` di `turbopack.rules` dalam `next.config.ts`; tidak ada `postcss.config.mjs`. Blok static-export digabung dengan config itu (§1 dan §7 di bawah menyebut postcss — abaikan).
3. **`next/image` `priority` deprecated** di Next 16 → pakai `preload` atau `fetchPriority="high"` (berlaku untuk §7 dan §11 poin 6).
4. **`images.qualities` default `[75]`** dan nilai lain di-coerce diam-diam. Saran `quality={90}` untuk avatar di §7 **dibatalkan**.
5. **Re-encode JPEG tidak perlu.** Semua screenshot sudah ≤1600 px dan ≤225 KB. Yang justru di-resize adalah `logo-hope.png` (2159 px, 522 KB → 600 px, 38 KB).
6. **`me.jpg` adalah pas foto formal berlatar biru jenuh** (1200×1800, potret). Rencana §6 "band parallax pakai `/images/me.jpg` yang asli" **dibatalkan**: biru itu bertabrakan dengan aksen, dan potret 2:3 ter-crop parah sebagai latar full-bleed. Band `#developer / #programmer` dibuat tipografis (tanpa foto) kecuali pemilik menyediakan foto lain; `me.jpg` dipakai sebagai kartu potret di About saja.
7. **`eslint-plugin-jsx-a11y` sudah dibawa `eslint-config-next`** (hanya 6 aturan aktif). Yang ditambahkan hanya `rules` recommended-nya; plugin tidak didaftarkan ulang.
8. **`clsx` tetap dipasang** (bukan dibuang seperti saran awal) — dipakai untuk kelas kondisional.
9. **Content layer bertambah dua modul** di luar §3: `copy.ts` (seluruh prosa halaman, supaya situs lama tidak perlu dibuka) dan `clients.ts` (logo klien).
10. **Path aset berbeda dari §2** — lihat tabel aset di `docs/SOURCE-REFERENCE.md`. `logo-me.png` (duplikat wordmark) dan 3 PNG ikon service tidak dibawa. `src/app/icon.png` 250×250 (sumbernya memang 250 px, bukan 512).
11. **`site.url`** dibaca dari env `NEXT_PUBLIC_SITE_URL` dengan fallback `https://albertdavid.my.id` (domain produksi, dipilih pemilik Des 2026). Env hanya perlu diisi untuk menimpanya, mis. di host preview.
12. Helper global `PageProps<"/route">` dan `LayoutProps<"/route">` di-generate otomatis — pakai itu untuk tipe `params`.
13. **Aksen di §1 gagal WCAG AA** (`oklch(0.62 0.2 32)` = 4.0:1 di putih) dan `accent-soft` di luar gamut sRGB. Fase 3 menggantinya: `accent` `oklch(0.56 0.19 32)` (5.1:1), `accent-strong` `oklch(0.5 0.17 32)` untuk hover, `accent-soft` `oklch(0.96 0.02 32)`. Angka kontras tercatat di komentar `@theme`. Palet default Tailwind dimatikan (`--color-*: initial`) — hanya token proyek yang ada sebagai utility.
14. **Keyframes `word-cycle` dan CSS `Reveal` dipindah ke Fase 5**, bersama komponen yang memakainya, supaya Fase 3 tidak membawa CSS yatim.
15. **Primitif Fase 3:** `ui/Container` (`page` | `narrow`), `ui/Button` (`Button` = `<button>`, `ButtonLink` = `next/link`; varian `primary` | `secondary` | `ghost`, ukuran `md` 44px | `lg` 52px), `ui/Card` (`tone` `alt` | `surface`), `ui/SectionHeading` (`level` 1 | 2, `id` untuk `aria-labelledby`), dan `ui/RichText` (render `RichText` content; run `{ em }` → serif italic aksen). Token tipografi fluid: `text-display`, `text-title`, `text-lead`; layout: `py-section`, `max-w-page`. Tanpa `tailwind-merge`: `className` hanya untuk tambahan layout, bukan override varian.
16. **`next dev` meng-generate `.next/dev/types/validator.ts` dengan import tak terpakai**, sehingga `npm run typecheck` gagal (TS6133/TS6196) setelah dev server pernah jalan. File hasil `next build` (`.next/types/`) bersih. Belum diperbaiki di config — menunggu keputusan pemilik; sementara hapus `.next/dev` sebelum typecheck.
17. **Fase 4 dipecah 4a/4b** supaya tiap langkah seukuran satu commit.
18. **`MobileMenu` memakai native `<dialog>` + `showModal()`**, bukan focus trap tulisan sendiri (§5 menyebut "focus trap, Escape, body scroll lock"): browser sudah memberi focus trap, Escape, background inert, dan fokus kembali ke pemicu. Scroll lock = `html:has(dialog:modal) { overflow: hidden }` di `globals.css` (dipakai ulang oleh Lightbox). Dialog ditutup otomatis saat viewport melewati `md`. Tanpa JS, nav di footer jadi fallback mobile.
19. **`<main id="main">` tinggal di `layout.tsx`**, bukan di tiap `page.tsx`; halaman mengembalikan section saja. Skip link menunjuk `#main`.
20. **Wordmark dirender sebagai teks** (`layout/Wordmark`, `site.name` + titik aksen), bukan `wordmark.png`. `site.logo` tetap ada untuk OG/JSON-LD di Fase 9.
21. **`ui/Button` punya tiga ekspor:** `Button` (`<button>`), `ButtonLink` (`next/link`, hanya route internal), `ButtonAnchor` (`<a>` untuk `mailto:`, `tel:`, situs eksternal — sesuai docs Next, `<Link>` hanya untuk navigasi antar-route). Ukuran baru `icon` (44×44, wajib `aria-label`).
22. **Link sosial dibuka di tab yang sama** (tanpa `target="_blank"`), supaya tidak ada perpindahan konteks tanpa peringatan. Telepon di footer memakai `tel:`; WhatsApp tetap lewat link sosial.
23. **Nav aktif = `layout/NavLink`** (client leaf, `usePathname`), dipakai header, menu mobile, dan footer. Menandai `aria-current="page"` **hanya pada kecocokan persis** (trailing slash dinormalisasi; link `#hash` tidak pernah aktif). Prefix match (`/works/car` → "Works") sengaja tidak dipakai: di static host, `404.html` yang diprerender untuk path lain akan bentrok saat hydrate di URL `/works/…` tak dikenal. Atribut sudah ada di HTML statis (terverifikasi di `out/about/index.html` dengan halaman uji sementara). Gaya: varian `aria-[current=page]:`.
24. **`GoToTop` adalah link `href="#top"`** (target `<body id="top">`), bukan `scrollTo()` di tombol (§6): browser ikut memindahkan titik awal fokus keyboard ke atas, dan smooth scroll datang dari CSS yang sudah dimatikan untuk reduced motion. Visibilitas lewat `useSyncExternalStore` (re-render hanya saat melewati 600px); saat tersembunyi wrapper-nya `inert`. Tanpa JS tombol tidak tampil — enhancement murni. Efek samping: URL mendapat `#top`.
25. **`not-found.tsx`** memakai `notFoundCopy` (copy baru, situs lama tak punya 404). `noindex` disuntik otomatis oleh Next; static export menghasilkan `out/404.html`.
26. **`RotatingWords` diganti `ui/WordReveal`**: dua kata hero muncul berurutan **sekali** (CSS murni, Server Component), tidak berputar terus. Gerak otomatis tanpa henti >5 detik butuh kontrol pause (WCAG 2.2.2). Keyframes `word-in` di `@theme`; blok reduced-motion global kini juga menolkan `animation-delay`/`transition-delay`.
27. **`Reveal` dan `Counter` tidak memakai hook** (`useInView`/`useCountUp`/`usePrefersReducedMotion` di §5–6 tidak dibuat): cukup tiga fungsi di `lib/motion.ts`. Elemen hanya disembunyikan **setelah hydrate dan bila mulai di bawah lipatan** (`data-reveal="hidden"`), CSS-nya dibatasi `@media screen and (prefers-reduced-motion: no-preference)` — jadi JS mati, cetak, reduced motion, dan konten di atas lipatan selalu terlihat tanpa kedip. `Counter` menulis `Text.data` langsung per frame (nol re-render), nilai akhir di HTML server + salinan `sr-only`.
28. **Carousel**: tanpa dot dan tanpa strip thumbnail (§6). Tombol prev/next memakai `aria-disabled` (bukan `disabled`) di ujung supaya fokus keyboard tidak hilang. Track tidak diberi `tabIndex` (jsx-a11y `no-noninteractive-tabindex`); keyboard lewat tombol, dan Chrome 130+/Firefox sudah membuat scroller bisa difokus sendiri.
29. **Galeri = `ui/Gallery`** (Carousel + lightbox `<dialog>` dalam satu leaf client), bukan `ProjectGallery` server + `Lightbox` terpisah, karena slide dan dialog berbagi state indeks. Panah kiri/kanan berpindah gambar; caption `aria-live`.
30. **Foto About tanpa lightbox** (§2 menyebut "foto + Lightbox"): satu potret cukup ditampilkan sebagai kartu 4:5.
31. **`ShowcaseBand`** tipografis di latar `surface-alt` (tetap terang), dengan drift horizontal `animation-timeline: view()` di dalam `@supports` + no-preference. Token `text-mega`.
32. **`Client.backdrop`** (`light` | `dark`) ditambahkan ke content type: logo Hope kuning butuh tile gelap.
33. **`site.address` dan `site.alumniOf`** ditambahkan untuk JSON-LD (bukan di-hardcode di `lib/jsonld.ts`). `sameAs` hanya LinkedIn + GitHub.
34. **Metadata halaman lewat `lib/metadata.ts` → `pageMetadata()`**: canonical + blok Open Graph/Twitter lengkap per halaman (Next menggabung metadata secara dangkal; `openGraph` halaman menggantikan milik layout seluruhnya). Tanpa `title` → key dihilangkan agar default layout dipakai (`title: undefined` justru menghapus `<title>` — bug ini sempat terjadi di home).
35. **Metadata route (`robots.ts`, `sitemap.ts`, kedua `opengraph-image.tsx`) wajib `export const dynamic = "force-static"`** untuk `output: "export"`. Sitemap tanpa `lastModified` (tidak ada tanggal jujur per halaman) dan menambah trailing slash saat `NEXT_STATIC_EXPORT=1` agar cocok dengan canonical.
36. **OG image di static export tidak berekstensi** (`out/opengraph-image`). PNG valid, tapi host yang menentukan `Content-Type` dari ekstensi (GitHub Pages) akan menyajikannya sebagai `octet-stream`. Dicatat di README; aman di Vercel/host Node. Warna OG di `lib/og.tsx` adalah padanan hex token (Satori tidak membaca `oklch`).
37. **Next 16.4.3 → 16.4.6** (`next` + `eslint-config-next`, exact). 16.4.3 kena advisory moderate (GHSA-mfr8-8qww-v76h dkk., dikonfirmasi `npm audit`) dan `next build` menolak jalan (`SecurityFatalError`). `postinstall` `unrs-resolver` diblokir `allowScripts` npm; lint tetap jalan tanpanya, jadi tidak diizinkan.
38. **`typecheck` = `next typegen && tsc --noEmit`**, supaya tipe `PageProps<"/works/[slug]">` tersedia tanpa build. Masalah `.next/dev` (koreksi 16) tetap ada setelah `next dev`.
39. **Target First Load JS < 100 kB (§11 poin 3) tidak realistis**: baseline React 19 + runtime Next App Router ≈ 175 kB gzip (sama di halaman 404 yang kosong). Kode proyek sendiri ≈ 7 kB per halaman + ≈ 14 kB bersama di layout. Total ≈ 186 kB gzip per halaman.
40. **Fase 11 — arah visual dibalik oleh pemilik.** Redesign "minimal terang + satu aksen" ditolak setelah selesai; pemilik ingin tampilan yang mirip situs lama (Canvas demo "freelancer"). Dikerjakan per halaman. Aturan: tiru gaya dan susunan, gambar ulang dengan CSS, jangan salin aset template (`hero-bg.svg`, ilustrasi testimoni berisi wajah stok, ikon SVG demo SEO, foto stok band parallax). Yang dipertahankan dari redesign: semua perbaikan aksesibilitas, konten, SEO, dan arsitektur.
41. **Home (11a), yang berubah:**
    - **Font:** Geist + Instrument Serif → **Heebo** (variable, semua bobot) + **PT Serif** (kutipan, emphasis). Token `--font-display` diganti `--font-serif`.
    - **Hero:** teks di tengah, eyebrow bold, judul `text-hero` hitam-900 kapital bergradien, tombol gelap `Button variant="dark" size="xl"`, link "Contact Me" bergaris bawah, bentuk dekoratif CSS.
    - **Intro:** latar abu-abu dibuka gelombang, rata tengah. Emphasis memakai gradien `RichText emphasis="gradient"`.
    - **ShowcaseBand:** band gelap dengan cahaya gradien dan gelombang putih di bawah. Melebar ke full-bleed saat di-scroll lewat `animation-timeline: view()`, hanya ≥ md dan hanya bila motion diizinkan. Animasi drift `.showcase-drift` dan token `text-mega` dihapus.
    - **StatsRow:** angka besar dengan label di sampingnya, garis di bawah.
    - **Testimonials:** satu kutipan per slide. `Carousel controls="dots"` (titik aktif lebih lebar, tidak hanya beda warna; titik pucat 3,2:1). Di sebelahnya mozaik bentuk geometris, `aria-hidden`. Awalnya berisi foto kelima pemberi testimoni; sejak Des 2026 hanya bentuk warna, tanpa foto (pilihan pemilik, setelah menimbang `bg.svg` lama yang berisi 17 foto stok orang asing).
    - **FeaturedProjects:** dua kolom, kartu ganjil terakhir di tengah, `ProjectCard variant="overlay"` (judul + role di pita kosong bagian atas cover). Varian `stacked` masih dipakai `/works` sampai 11c.
    - **ServicesGrid:** kartu pastel `tint-*` per posisi, ikon lucide hitam 48 px.
    - **ClientLogos:** dua logo di satu panel abu-abu terang. Field `Client.backdrop` dihapus. Logo Hope kembali ke latar terang seperti situs lama (logotype dikecualikan dari aturan kontras, WCAG 1.4.3).
    - **Gradien:** stop hijau, kuning, dan amber situs lama hanya 1,4–2,4:1 di putih, jadi diganti oranye `#e8590c` (3,58:1). Semua stop ≥ 3,4:1, cukup untuk teks besar. `forced-colors` jatuh ke `CanvasText`.
    - **Ikut berubah di halaman lain:** `SectionHeading` sekarang bold, font baru berlaku di seluruh situs, dan StatsRow, ShowcaseBand, serta ClientLogos juga tampil di About.
42. **Header + footer (11b), yang berubah:**
    - **Header:** tidak lagi sticky dan tanpa garis bawah, seperti `no-sticky transparent-header` di semua halaman lama. Tinggi `h-20`/`md:h-24`; hero menyesuaikan `calc(100svh-6rem)`. `scroll-padding-top` dihapus karena tidak ada lagi header yang menutupi target anchor.
    - **Nav:** kapital, semibold, `tracking-widest`, rata kanan di samping tombol. Hover dan halaman aktif memakai `text-gradient-horizon`; halaman aktif juga digaris bawah supaya tidak hanya dibedakan lewat warna. "Email Me" sekarang `Button variant="outline"`.
    - **Wordmark:** extrabold, `tracking-[0.4em]`, titik hitam (dulu aksen).
    - **`text-gradient-horizon` digelapkan** (`#833ab4 → #e11d1d → #c9480f`, semua ≥ 4,75:1) agar aman untuk teks nav yang kecil. Heading Intro ikut sedikit lebih gelap.
    - **Footer:** bar gelap `bg-night` (`#2b2f33`) dengan garis atas 5px lebih terang. Copyright di kiri; ikon sosial dan baris email · telepon · LinkedIn di kanan, dalam `<address>`. Teks `surface/65` (6,6:1); ring fokus putih di footer karena aksen terlalu gelap di latar ini.
    - **Footer, yang tetap dari redesign:** `id="contact"` (target nav "Contact") dan `<h2>` "Contact" yang kini `sr-only`. Nav footer kecil di bawah copyright juga tetap ada, karena itu satu-satunya jalan ke About/Works di HP saat JS mati. Kunci copy `footer.phone` dihapus.
    - **GoToTop:** ikon `ChevronsUp` dengan bayangan lebih tebal, seperti tombol lama.
43. **About, works, detail project, 404 (11c).** Tiga hal diputuskan pemilik: skill tetap tag tanpa persen, dua foto stok About diganti kartu project, dan slider screenshot kembali ke atas halaman detail.
    - **About:** pernyataan pembuka ringan dengan frasa bergradien (`<h1>` kini `sr-only`, situs lama tidak punya judul). Foto dengan keterangan "Me: Albert David" di samping info personal. Skill di kartu pastel `ui/TintCard` di atas latar bergelombang. "What I Do" memakai `ProjectGrid` dua project pertama. Penutup "I Do It for Them" (`sections/ForThem`) memuat logo klien sendiri lewat `ClientLogoList`, jadi blok "I value our relationships" kini hanya di home, seperti dulu.
    - **Works:** latar abu-abu, dua kolom, `ProjectGrid` yang sama dengan home.
    - **Detail:** judul tengah, slider besar dengan panah dan titik (klik untuk layar penuh), meta di kiri dan deskripsi di kanan (deskripsi tetap lebih dulu di sumber), bar Previous / ikon grid / Next. Cover tidak lagi tampil di sini. Screenshot tidak pernah diperbesar melebihi ukuran aslinya.
    - **`ProjectCard`** tinggal satu varian. Teks di pita cover memakai container query, karena ukuran berbasis viewport membuat judul Hope menimpa gambar di 768px. Ikon panah muncul saat hover/fokus.
    - **`Carousel`** tinggal satu mode: satu slide, titik, dan panah opsional di tepi. `RichText` tinggal satu gaya (gradien); PT Serif italic tidak dimuat lagi.
    - **Nav:** "Works" tetap ditandai di halaman detail (`aria-current="true"`), lewat daftar path eksplisit di `lib/nav.ts`, bukan pencocokan prefix (prefix akan menandai 404 `/works/…` dan memicu hydration mismatch).
    - **ShowcaseBand:** gelombang jadi elemen di luar band; garis gelap 1px di tepi bawahnya hilang.
    - **Dihapus:** `ui/Card`, token `text-band` (nilainya jadi `text-display`) dan `accent-soft`, kunci copy `projectCopy.gallery`.
44. **Peringatan dibersihkan.** Tiga perbaikan setelah restyle:
    - `<html data-scroll-behavior="smooth">`: sejak Next 16 atribut ini wajib supaya pindah halaman langsung ke atas, tanpa animasi gulir. Link dalam halaman tetap halus.
    - `noUnusedLocals`/`noUnusedParameters` (§11) dilepas dari `tsconfig.json`, diganti `@typescript-eslint/no-unused-vars` sebagai error. File tipe buatan `next dev` di `.next/dev/types` punya import tak terpakai, sehingga `typecheck` dan `build` gagal setiap kali dev server pernah jalan.
    - `Carousel`: `[scrollbar-width:none]` → `scrollbar-none`.
    - ESLint tetap versi 9: `eslint-plugin-jsx-a11y` belum mendukung ESLint 10.
    - Paket: `npm audit fix` (`cross-spawn`, `minimatch`, `typescript-eslint`; hanya alat development), React 19.3.1, Tailwind 4.3.5, `@types/react` 19.3.3.
45. **Konten dari CV + kata hero berputar lagi (koreksi atas no. 26).** Pemilik memperbarui konten dari CV-nya (jabatan Software Engineer, Jakarta, statistik, skill, bio; rinciannya di SOURCE-REFERENCE §4) dan meminta dua kata hero bergantian terus seperti situs lama.
    - `ui/WordReveal` diganti `ui/WordCycle`: satu kata tampil bergantian tanpa henti, CSS murni (keyframes `word-cycle`, `--word-cycle-duration` 6s), jadi tetap Server Component dan jalan tanpa JS.
    - **Tanpa tombol pause** (keputusan pemilik): sempat dibuat tombol pause kecil, lalu dihapus atas permintaan pemilik, yang sudah tahu bahwa gerak tanpa henti tanpa kontrol pause tidak lolos WCAG 2.2.2. Yang tersisa: hover pada kata menghentikan keduanya.
    - Screen reader membaca frasa utuh sekali; salinan yang bergerak `aria-hidden`. Dengan reduced motion frasa tampil diam (dua baris).
    - `text-hero` diperbesar ke `clamp(2.5rem, min(0.5rem + 10vw, 16svh), 10rem)` karena kini hanya satu kata per baris; "SOFTWARE" muat di 320px.
    - **Seluruh hero, termasuk kedua tombol, terlihat saat halaman pertama dimuat** (permintaan pemilik). Ukuran kata, padding, dan jarak antarbagian kini ikut tinggi layar (`svh`). Di HP, paragraf memakai `text-base` dan kedua tombol satu baris (`size="lg"`, `gap-x-3`). Dicek muat di 1920×950, 1536×730, 1366×657, 1280×590, 1024×600, 768×900, 414×720, 390×664, 375×553, dan 360×640. Di 320×568 tombol turun ke baris kedua dan terpotong 36px.

46. **Project dari CV + timeline di halaman Works.** Bank Raya dan Raja Ampat ditambahkan sebagai placeholder (teks dari CV, tanpa cover/screenshot; lihat SOURCE-REFERENCE §5). Hope dan Central Asia Raya disamakan dengan CV.
    - `Project.order` dihapus, diganti `period: { start, end? }` (`YYYY-MM` dari CV, tanpa `end` = masih berjalan). Urutan di semua tempat (Works, home, Previous/Next) kini dihitung dari periode: tahun mulai terbaru dulu, lalu dalam tahun yang sama yang berakhir paling akhir (pekerjaan aktif di atas). Jadi hanya ada satu sumber urutan.
    - **Works** memakai `sections/ProjectTimeline`: garis vertikal, satu `<h2>` tahun mulai per grup, kartu `<h3>` di bawahnya, periode (`ui/PeriodRange`, elemen `<time>`) di bawah tiap kartu. Di HP tahun ada di atas garis; mulai `lg` tahun pindah ke kolom kiri. Home tetap grid biasa tanpa periode.
    - `cover` kini opsional dan `gallery` boleh kosong: `ProjectCard` dan `ProjectGallery` menampilkan panel "Screenshots coming soon". "What I Do" di About hanya memakai project yang punya cover.

47. **Ikon kartu layanan kembali ke ikon situs lama** (keputusan pemilik, setelah diberi tahu soal lisensi). Lucide diganti lima file di `public/images/services/`: dua SVG dari demo SEO template Canvas (disalin apa adanya; tidak berisi skrip), tiga PNG dari folder `asset/` lama yang dikecilkan dari 512px ke 128px (15–129 KB jadi 2–9 KB). `Service.icon` kini `ImageAsset`; tipe `ServiceIcon` dan peta `serviceIcons` dihapus. Ikon dirender dengan `alt=""` karena judul kartu tepat di bawahnya sudah menyebut layanannya.

48. **Skills di About ditata ulang dari CV.** Tujuh kelompok dan urutan persis seperti CV (Programming Languages, Frontend, Backend, Database, Architecture, Tools, AI); PostgreSQL dan Grok, tambahan pemilik, di akhir kelompoknya. Testing (Selenium, Appium) dihapus karena tidak ada di daftar skill CV. Tampilan bento: awalnya grid 6 kolom (3+3, 2+2+2, 3+3). Kemudian pemilik mengubah urutan kelompok menjadi AI, Programming Languages, Frontend di baris 1 dan Backend, Database, Architecture, Tools di baris 2; grid jadi 12 kolom (4+4+4, 3+3+3+3) mulai `xl`, dan di bawah itu dua kolom supaya "Microsoft SQL Server" tidak terlipat. Tiap kartu dibuka ikon berwarna bergaya ikon layanan (garis gelap, isian pastel), digambar sendiri di `public/images/skills/` dan bukan aset template. Awalnya berupa angka urut besar yang pudar; diganti atas permintaan pemilik. Semua tag berukuran sama, tanpa persen (sempat dibuat bertingkat dengan tag teratas bergradien, lalu dihapus atas permintaan pemilik); urutan dan keterangan di bawah judul yang menunjukkan skill terkuat. Animasi: kartu dibuka `Reveal`, lalu tag muncul berurutan lewat keyframes `chip-in` (varian `in-data-[reveal=shown]`). Tanpa JS, di atas lipatan, atau dengan reduced motion, Reveal tidak pernah menyembunyikan kartu, jadi tag langsung tampil.
49. **Logo klien Bank Raya dan Raja Ampat ditambahkan; penamaan diseragamkan.**
    - **Nama file:** `public/images/clients/<nama-klien>.png`, huruf kecil, kebab-case, tanpa awalan "logo" (foldernya sudah menyebut isinya), semuanya PNG transparan yang dipotong pas ke logonya. Dua file asli dari pemilik ("logo bank raya.png", "logo.jpeg") diganti menjadi `bank-raya.png` dan `raja-ampat.png`; latar abu-abu JPEG Raja Ampat dibuat transparan.
    - **Nama perusahaan:** "PT. AJ" menjadi "PT AJ", supaya sama dengan "PT Bank Raya Indonesia Tbk" dan mengikuti EYD (singkatan huruf awal tanpa titik).
    - **Urutan:** dipilih pemilik: Bank Raya, Central Asia Raya, Raja Ampat, Hope.
    - **Ukuran logo:** `ClientLogoList` tidak lagi memberi lebar yang sama untuk semua logo. Tiap logo diberi luas yang sama: lebar = √(rasio) × 9rem, 11rem mulai `sm`, dan 10rem pada susunan satu baris. Dengan begitu, lambang Raja Ampat yang tinggi tidak menjulang dan wordmark CAR yang lebar tidak mengecil.
    - **Tata letak:** flex-wrap diganti grid: satu kolom di ponsel dan 2×2 mulai `sm`, supaya tidak ada logo yang tertinggal sendirian di baris terakhir. Mulai `xl`, keempat logo berjajar sebaris dengan `gap-x-16`. Home dan About memakai susunan dan ukuran yang sama; di About, daftar logo keluar dari kolom teks sempit ke lebar halaman supaya muat satu baris.
50. **Kartu project bisa diklik penuh (perbaikan bug).** Stretched link di `ProjectCard` (`::after` milik link judul) seharusnya menutupi seluruh kartu, tapi judulnya diposisikan `absolute`, sehingga `::after` hanya seluas teks judul. Sekarang judul ditumpuk di atas cover lewat sel grid yang sama (`[grid-area:1/1]`), tanpa `position`, jadi area klik dan ring fokus mencakup seluruh kartu, termasuk periode di halaman Works. Aturannya: tidak boleh ada elemen berposisi di antara link dan `<article>`.
51. **Screenshot Bank Raya dan Raja Ampat.**
    - **File:** gambar dari pemilik ditaruh di `public/images/projects/<slug>/` dengan pola nama `<produk>-<platform>-<layar>.jpg`, sama seperti `car/icare-app-login.jpg`:
      - Raya: `raya-app-splash`, `raya-app-personal`, `raya-app-business`.
      - Raja Ampat: `elastax-web-login`, `elastax-web-ad-tax`.
    - **Urutan galeri** dipilih pemilik: Raya splash, personal, bisnis; Raja Ampat login dulu.
    - **Cover:** cover 1502×1080 disusun dengan sharp dari screenshot itu, meniru gaya cover lama:
      - Raya: tiga layar HP di latar biru muda.
      - Raja Ampat: layar login di latar hijau muda.
    - **Galeri:** slide galeri sekarang dibatasi setinggi 75svh. Screenshot HP (718×1540 setelah status bar dipotong) tidak lagi setinggi aslinya, sedangkan slide landscape praktis tidak berubah.
    - **Efek samping:** karena kedua project kini punya cover, "What I Do" di About (dua project unggulan terbaru yang punya cover) sekarang menampilkan Bank Raya dan Raja Ampat. (Kartu project itu kemudian diganti di item 54.)
52. **Teks template diganti, kursor tangan, sertifikasi, CV PDF** (permintaan pemilik, Des 2026).
    - **Teks:** paragraf Works, Services, dan Clients ditulis ulang dengan gaya santai seperti hero; "our clients / Your success is our success" dihapus. Stats jadi "companies I've worked with"; `completedOn` Bank Raya jadi "Ongoing, updated regularly".
    - **Kursor:** preflight Tailwind v4 memberi `<button>` kursor panah. Aturan di `@layer base` memberi kursor tangan ke `button`, `[role=button]`, `summary`, dan `label[for]` yang tidak disabled; foto galeri pun memakai tangan, bukan `zoom-in`.
    - **Sertifikasi:** section `Certifications` di About, setelah Personal Information. Data ada di `src/content/certifications.ts` (link dari CV); tiap kartu satu link yang terbuka di tab baru. Tiap sertifikat punya ikon berwarna yang digambar sendiri di `public/images/certifications/`, dengan gaya ikon Skills.
    - **CV:** `src/lib/cv.ts` memilih PDF terbaru di `public/cv/` (urut nama, jadi tanggal `YYYY-MM` ditaruh di nama file) dan mengunduhnya sebagai `Albert-David-CV.pdf`. Kalau folder itu kosong, tombol kembali ke link Google Drive `site.cvUrl`. Memperbarui CV cukup dengan mengganti file, tanpa mengubah kode; nama baru tiap versi juga mencegah cache lama.
    - **Judul home:** `site.headline` ("Software Engineer (Flutter & Next.js) · Jakarta") menggantikan `site.role` di judul default dan judul share home, supaya memuat kata kunci yang dicari recruiter; panjang total 62 karakter.
53. **Data terstruktur (schema.org) diperluas.** Semua dibangun dari `src/content` di `src/lib/jsonld.ts` dan dirender lewat `ui/JsonLd`:
    - **Layout:** `@graph` berisi `WebSite` dan `Person` (`@id` `/#person`). Person kini memuat `worksFor` (project tanpa tanggal akhir, URL dari `clients`), `hasCredential` (sertifikasi; `recognizedBy` hanya untuk `kind: "certificate"`), dan `knowsLanguage` (`site.languages`).
    - **About:** `ProfilePage` dengan Person lengkap sebagai `mainEntity`, plus breadcrumb.
    - **Works:** `CollectionPage` dengan `ItemList` project sesuai urutan halaman, plus breadcrumb.
    - **Project:** `CreativeWork` (cover, `creator` → Person, `sourceOrganization` = klien, `temporalCoverage` dari `period` dengan `..` untuk yang masih berjalan, `keywords` = stack, `sameAs` = `liveUrl`), plus breadcrumb Home › Works › project.
    - Semua URL absolut memakai `site.url`, yang defaultnya `https://albertdavid.my.id`. Setelah online, cek dengan Rich Results Test Google.
54. **"What I Do" jadi alur kerja empat langkah** (pilihan pemilik, Des 2026). Kartu project di section ini mengulang project yang sudah ada di home dan Works, jadi diganti empat langkah: Understand, Build, Connect, Test & ship.
    - **Konten:** `src/content/process.ts` (tipe `ProcessStep`); paragraf `aboutCopy.whatIDo.body` ditulis ulang untuk memperkenalkannya.
    - **Ikon:** digambar sendiri di `public/images/process/`, dengan gaya ikon Skills.
    - **Tata letak:** `<ol>` berisi `TintCard`, empat sejajar mulai `xl`, 2×2 di tablet, bertumpuk di HP. Nomor langkah besar dan pudar bersifat dekoratif (`aria-hidden`), karena urutan sudah disampaikan oleh `<ol>`.
    - `sections/WhatIDo` tidak lagi memakai `ProjectGrid` atau `featuredProjects`.
55. **ShowcaseBand diberi dua baris hashtag yang bergeser** (pilihan pemilik, Des 2026). Band "#developer #programmer" terasa kosong.
    - **Isi:** di atas dan di bawah dua hashtag utama ada satu baris hashtag outline: stack, lalu jenis pekerjaan (`homeCopy.showcaseRows`). Baris diulang tiga kali dan `aria-hidden`, karena hanya dekorasi.
    - **Gerak:** kedua baris bergeser berlawanan arah (±8%) mengikuti scroll lewat `animation-timeline: view()`, jadi tidak ada yang bergerak sendiri (tidak menyentuh WCAG 2.2.2). Dengan reduced motion, atau di browser tanpa scroll-driven animations, baris diam di tengah.
    - **Catatan:** band memakai `overflow: clip`, bukan `hidden`; `hidden` menjadikannya scroll container sehingga timeline `view()` baris tidak pernah bergerak. Outline 1px di HP, 1,5px mulai `md`.
56. **Hero memutar tiga jabatan** (permintaan pemilik, Des 2026): Software Engineer, Full Stack Developer, Frontend Developer (`homeCopy.hero.roles`). Ketiganya didukung CV: Software Engineer di CAR, Full Stack dari i-CARe (Flutter + Spring Boot + SQL) dan skill backend, Frontend Developer di Bank Raya.
    - `ui/WordCycle` kini memutar satu jabatan utuh, bukan satu kata. Keyframes `word-cycle` dibagi tiga, `--word-cycle-duration` 9s (3s per jabatan); tipe `items` dikunci tiga elemen supaya tidak lepas dari keyframes.
    - `text-hero` jadi `clamp(2.5rem, min(0.25rem + 5.6vw, 12svh), 5.5rem)`: satu baris mulai tablet, dua baris di HP. Semua jabatan berbagi satu sel grid setinggi yang tertinggi, jadi tidak ada layout shift.
    - Screen reader mendengar ketiganya sekali sebagai daftar (`Intl.ListFormat`); dengan reduced motion, hanya jabatan pertama yang tampil diam.
    - Di 320×568, CTA kini 52px di bawah layar pertama (sebelumnya 10px), karena jabatan dua baris.
57. **Wordmark header diberi animasi hover** (permintaan pemilik, Des 2026): sebelumnya hanya teks, sementara menu di sebelahnya punya hover.
    - Saat link home di-hover atau difokus, huruf meloncat bergantian seperti ombak (keyframes `letter-hop`) dan warna gradien horizon menyapu dari kiri ke kanan. Tiap huruf mendapat potongan warnanya sendiri lewat `color-mix`, karena `background-clip: text` tidak mengikuti huruf yang bergerak; semua ≥ 4,75:1.
    - Titik di ujung selalu berwarna oranye horizon, jadi di HP pun tidak terlihat seperti teks biasa.
    - Screen reader mendengar nama sekali (`sr-only`); huruf yang dipecah di-`aria-hidden`. Dengan reduced motion hanya warnanya yang berubah. Di menu HP wordmark tetap diam (tidak ada induk `group/brand`).
58. **CV PDF dipasang, Personal Information dirampingkan** (keputusan pemilik, Des 2026).
    - **CV:** `public/cv/albert-david-cv-2026-12.pdf` (nama diberi tanggal sesuai konvensi `lib/cv.ts`), jadi tombol About dan home kini mengunduh PDF, bukan membuka Google Drive. Isinya sudah dicek aman untuk publik: tanpa alamat rumah, tanggal lahir, atau nomor identitas.
    - **Personal Information:** tanggal lahir dan universitas dihapus (universitas tetap disebut di intro dan `alumniOf`); nomor HP diganti link "Chat on WhatsApp"; lokasi jadi "Jakarta, Indonesia"; ditambah Availability ("Open to remote & relocation") dan Languages (`site.languages`).
    - **Data terstruktur:** `telephone` dihapus dari Person di `lib/jsonld.ts`, supaya nomor HP tidak ada di markup halaman (yang tersisa hanya link WhatsApp).
    - **Footer:** link telepon (`tel:`) dan nomornya dihapus; WhatsApp tetap ada di ikon sosial. `site.phone` kini hanya `e164` untuk link `wa.me`.
    - **GoToTop:** di bawah `xl` tombol melayang itu menutupi link LinkedIn atau ikon sosial di footer saat halaman di-scroll sampai bawah (terukur di 320–1180px). Footer kini diberi `pb-20`/`sm:pb-24` sampai `xl`.
59. **Teks pembuka dibuat lebih profesional** (pilihan pemilik, Des 2026): beasiswa dan tahun lulus dianggap sudah tidak relevan.
    - **Statement About:** "4+ years of building web and mobile apps, from the first design to the final release. I'm a Software Engineer in Jakarta who's proactive, sweats the details, and is just as good on my own as in a team."
    - **Intro home:** kalimat pertama kini "I work across mobile and web, in-house and freelance, using today's most popular stacks." (sengaja tanpa menyebut framework); sisanya tetap.
    - **Meta description About** ikut diganti, tanpa "Informatics graduate" (150 karakter). Pendidikan tetap tercatat di Personal Information (Degree) dan `alumniOf`.
60. **Sentuhan AI di teks pembuka** (permintaan pemilik, Des 2026), didukung grup skill AI (Claude Code, Claude, ChatGPT, Gemini, Grok):
    - Statement About: "…to the final release, now with AI-assisted workflows to ship faster."
    - Intro home: "…using today's most popular stacks, with AI as part of my everyday workflow."
    - Meta description About: "…now with AI-assisted workflows." (155 karakter).

---

## Context

Portfolio di `D:\Projects\Portfolio` adalah **Laravel 11 yang dipakai hanya sebagai pembungkus template HTML "Canvas" (SemiColonWeb)**. Tidak ada logika backend: `routes/web.php` berisi 7 closure route yang masing-masing me-return satu view Blade. Tanpa controller, tanpa query database, tanpa form, tanpa analytics. Konten 100% hardcoded di Blade.

Masalah konkret yang mau diselesaikan:

| Masalah                         | Angka                                                                                                             |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `public/` penuh sampah template | **616 MB**, padahal aset yang dipakai hanya **~3 MB**                                                             |
| Bloat terbesar                  | `public/include` 279 MB, `public/images` 309 MB (ada `.psd` 91 MB), `public/js` 7.8 MB                            |
| Frontend = jQuery               | `plugins.min.js` 738 KB + `functions.bundle.js` 307 KB + skrollr (ditinggalkan sejak 2015)                        |
| CSS                             | `style.css` 794 KB + ~242 KB icon font; **nol CSS tulisan sendiri** (`css/custom.css` kosong)                     |
| Header nav                      | di-copy-paste identik ke 6 file view                                                                              |
| SEO                             | title & description sama di 7 halaman, tanpa OG tag, tanpa sitemap, `favicon.ico` **0 byte**, semua `alt="Image"` |
| Footer                          | masih tertulis "Copyrights © 2023 All Rights Reserved by **Canvas Inc.**"                                         |
| Runtime                         | butuh PHP 8.2 + Composer hanya untuk menyajikan HTML statis                                                       |

### ⚠️ Temuan yang mengubah rencana: ada 3 foto orang asing di situs

Tiga gambar yang sekarang tampil **bukan Albert, tapi foto stok bawaan template**:

| File                                  | Dipakai di                                 | Tampil sebagai                                 |
| ------------------------------------- | ------------------------------------------ | ---------------------------------------------- |
| `demos/freelancer/images/me.jpg`      | `home.blade.php:92`, `about.blade.php:228` | latar band parallax "#developer / #programmer" |
| `demos/freelancer/images/about/1.jpg` | `about.blade.php:278`                      | gambar blok "What I Do"                        |
| `demos/freelancer/images/about/2.jpg` | `about.blade.php:281`                      | gambar blok "What I Do"                        |

Foto Albert yang asli hanya satu: `public/asset/me.jpg` (dipakai di `about.blade.php:78`). **Tidak satu pun file dari `public/demos/` dibawa ke project baru.** Band parallax memakai `me.jpg` yang asli atau gradient; dua gambar "What I Do" diganti konten nyata atau blok itu jadi teks saja.

**Hasil yang dituju:** satu project Next.js bersih, murni statis (SSG), konten sama (minus foto orang asing), tampilan dirancang ulang modern, siap dipush ke GitHub sebagai repo rapi dari commit pertama.

## Keputusan yang sudah dikunci

1. **Folder baru terpisah** — `D:\Projects\portfolio-next`. Project Laravel tidak disentuh, dipakai sebagai referensi konten.
2. **Redesign modern** — konten dan aset sama; tampilan dirancang ulang. Tidak mengejar kemiripan piksel. `style.css` Canvas dan kelas utility-nya **tidak** dibawa.
3. **Tailwind CSS v4**.
4. **Deploy-agnostic** — SSG murni, nol fitur server, portabel ke Vercel / GitHub Pages / mana saja.
5. **Tanpa form kontak** — mailto + WhatsApp + social link saja.
6. **Arah visual: minimal terang + satu warna aksen.** Latar putih/off-white, teks hampir hitam, satu aksen merah-oranye (turunan `gradient-red-yellow` lama). Banyak ruang kosong, tipografi besar. **Tanpa dark mode** — tidak ada toggle, tidak ada token tema kedua, tidak ada `next-themes`.
7. **Skill jadi grup tanpa persentase.** Ini satu-satunya titik konten yang berubah dari situs lama, dan itu disengaja.
8. **Semua perintah git/GitHub dikerjakan user sendiri.** Plan ini tidak menjalankan git apa pun; hanya menandai titik commit.

## Catatan model & effort

> Fase 1–2 dikerjakan dengan Opus 5 di sesi awal; sisanya disarankan Opus 5.5.

**Opus 5.5.** Effort **`high`** untuk Fase 1, 3, 7, 8, 10; **`medium`** untuk Fase 2, 4, 5, 6, 9.

---

## 1. Scaffold

Flag `create-next-app` sudah berubah di Next 16 (ada `--cache-components`, `--react-compiler`, `--biome`, `--disable-git`). Jalankan dari `D:\Projects`:

```bash
npx create-next-app@latest portfolio-next --ts --tailwind --eslint --app --src-dir --turbopack --import-alias "@/*" --no-react-compiler --no-cache-components --disable-git
```

Alasan tiap flag non-default:

| Flag                    | Alasan                                                                                                                                                                                                         |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--src-dir`             | `app/`, `components/`, `content/`, `lib/` masuk `src/`; root bersih untuk config + `public/`                                                                                                                   |
| `--no-cache-components` | Cache Components kini default, tapi itu model caching **server**. Situs ini SSG murni tanpa data fetching — hanya menambah upacara `"use cache"` dan satu hal lagi yang bisa bentrok dengan `output: 'export'` |
| `--no-react-compiler`   | menambah waktu build; tidak ada masalah re-render di portfolio statis                                                                                                                                          |
| `--disable-git`         | user yang pegang git                                                                                                                                                                                           |
| ESLint, bukan Biome     | `@next/eslint-plugin-next` + `eslint-plugin-jsx-a11y` yang menangkap regresi aksesibilitas — justru risiko utama saat redesign dari nol. Cakupan a11y Biome lebih tipis                                        |

Verifikasi: `npx next --version` → harapkan 16.x.

**Dependensi yang dipasang:**

| Paket                                            | Alasan                                                                      |
| ------------------------------------------------ | --------------------------------------------------------------------------- |
| `lucide-react`                                   | ikon UI (§8). Named import di-tree-shake, ~20 ikon = beberapa KB inline SVG |
| `clsx`                                           | class kondisional (nav aktif, state revealed). ~500 byte                    |
| `eslint-plugin-jsx-a11y` (dev)                   | tidak termasuk di config Next default                                       |
| `prettier` + `prettier-plugin-tailwindcss` (dev) | urutan kelas kanonik → diff terbaca, duplikasi/konflik utility ketahuan     |

**Yang sengaja TIDAK dipasang** — ini inti "best practice"-nya:

- `jquery`, `bootstrap`, `owl-carousel`, `flexslider`, `skrollr`, `sass` — seluruh stack lama
- `framer-motion` / `motion` — ~30–40 KB gz untuk "fade naik sekali + hitung 3 angka". Lihat §6
- `embla-carousel-react`, `keen-slider`, `swiper`, `react-slick` — CSS scroll-snap menggantikan semuanya
- `yet-another-react-lightbox`, `photoswipe` — native `<dialog>`
- `react-countup` — hook 12 baris
- `aos`, `react-scroll-parallax`, `react-intersection-observer` — satu hook 25 baris
- `tailwind-merge` — hanya perlu kalau punya component library ber-variant API
- `react-icons` (barrel import membengkakkan dev build), `simple-icons` (3000 ikon untuk mengambil 3 path), `@fortawesome/*`, `bootstrap-icons`
- `next-themes` — tidak ada dark mode
- `next-seo` — API `metadata` App Router menggantikannya
- `sharp` — Next sudah membawa yang diperlukan

**Tailwind v4 bersifat CSS-first.** `create-next-app --tailwind` sudah menyiapkannya. Jangan tambahkan artefak v3:

- **Tanpa `tailwind.config.js`/`.ts`.** Jangan dibuat. Jangan install `autoprefixer` atau `postcss-import` — engine v4 menanganinya sendiri
- ~~`postcss.config.mjs` isinya hanya `{ plugins: { "@tailwindcss/postcss": {} } }`~~ — **usang, lihat Koreksi #2**
- `globals.css` mulai dengan `@import "tailwindcss";` — **bukan** `@tailwind base/components/utilities`
- Content scanning otomatis — tanpa array `content: []`

Seluruh bahasa visual redesign tinggal di satu `@theme`:

```css
@import "tailwindcss";

@theme {
  --font-sans: var(--font-geist), ui-sans-serif, system-ui;
  --font-display: var(--font-instrument-serif), ui-serif, Georgia, serif;

  /* satu skala netral + satu aksen, tidak lebih */
  --color-ink: oklch(0.18 0.005 265); /* teks utama */
  --color-ink-muted: oklch(0.52 0.008 265); /* teks sekunder */
  --color-line: oklch(0.9 0.004 265); /* border halus */
  --color-surface: oklch(1 0 0); /* putih */
  --color-surface-alt: oklch(0.975 0.002 265); /* off-white, ganti section */
  --color-accent: oklch(0.62 0.2 32); /* merah-oranye */
  --color-accent-soft: oklch(0.96 0.03 32); /* latar badge/hover */

  --spacing-section: 7rem;
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --animate-word-cycle: word-cycle 6s infinite;
}

@layer base {
  /* hanya: scroll-behavior, scroll-padding-top, selection, :focus-visible ring */
}
```

**Disiplin palet.** Aksen hanya untuk tautan, tombol primer, dan satu kata yang ditekankan per heading. Lima kartu service yang sekarang punya lima warna pastel berbeda (`#C2DFEC`, `#E2E8D8`, `#FADCE4`, `#E4E4E4`, `#C9D6CF`) **diseragamkan** jadi `surface-alt` + border `line`. Seluruh 8 varian `gradient-text` Canvas tidak dibawa; penekanan lewat warna aksen polos, berat font, atau font display.

**Tanpa dark mode:** jangan tulis `@media (prefers-color-scheme: dark)`, jangan pakai `@custom-variant dark`, jangan buat token tema kedua. Ini memotong setengah beban pengujian visual.

## 2. Struktur folder

```
D:\Projects\portfolio-next\
├─ next.config.ts
├─ postcss.config.mjs
├─ tsconfig.json
├─ eslint.config.mjs
├─ .prettierrc
├─ README.md                        (tulis sendiri — bukan README Laravel)
├─ public/
│  └─ images/
│     ├─ me.jpg
│     ├─ logo/            logo-me.png  logo-me2x.png  logo-me-square.png
│     ├─ clients/         logo-car.png  logo-hope.png
│     ├─ testimonials/    dwicky.jpeg evi.jpeg chandra.jpeg angel.jpeg wendy.jpeg
│     └─ projects/
│        ├─ covers/       works-icare.jpg  works-hope.jpg  works-icare2.jpg
│        ├─ car/          8 jpg
│        ├─ hope/         5 jpg
│        └─ car-intern/   4 jpg
└─ src/
   ├─ app/
   │  ├─ layout.tsx                 font, <html lang="en">, skip link, Header, Footer, JSON-LD
   │  ├─ globals.css                @import "tailwindcss" + @theme + keyframes
   │  ├─ page.tsx                   /
   │  ├─ icon.png                   favicon (mengganti favicon.ico yang 0 byte)
   │  ├─ apple-icon.png
   │  ├─ opengraph-image.tsx        OG situs via ImageResponse
   │  ├─ sitemap.ts
   │  ├─ robots.ts
   │  ├─ not-found.tsx
   │  ├─ about/page.tsx
   │  └─ works/
   │     ├─ page.tsx
   │     └─ [slug]/
   │        ├─ page.tsx             generateStaticParams + generateMetadata
   │        └─ opengraph-image.tsx  OG card per project
   ├─ components/
   │  ├─ layout/     Header  MobileMenu  Footer  GoToTop
   │  ├─ sections/   Hero  ShowcaseBand  StatsRow  Testimonials  FeaturedProjects
   │  │              ServicesGrid  ClientLogos  AboutIntro  PersonalInfo
   │  │              SkillGroups  WhatIDo  ProjectGallery  ProjectMeta  ProjectNav
   │  ├─ ui/         Container  Button  Card  SectionHeading
   │  │              Reveal  Counter  RotatingWords  Carousel  Lightbox
   │  └─ icons/      GitHubIcon  LinkedInIcon  WhatsAppIcon  index.ts
   ├─ content/       types.ts  site.ts  projects.ts  testimonials.ts
   │                 services.ts  skills.ts  stats.ts  personal.ts
   └─ lib/           useInView.ts  useCountUp.ts  usePrefersReducedMotion.ts  jsonld.ts
```

## 3. Content layer — kerjakan paling awal, ini yang menggerakkan sisanya

Semua teks keluar dari markup, masuk ke modul TypeScript bertipe. Ini yang membuat **3 halaman project yang nyaris identik (466 baris Blade) runtuh jadi satu file**.

`src/content/types.ts`:

```ts
export interface ImageAsset {
  src: string; // "/images/projects/car/icare-web-home.jpg"
  alt: string; // alt NYATA, bukan "Image". "" hanya untuk gambar dekoratif
  width: number;
  height: number;
}

export interface SiteConfig {
  name: string; // "Albert David"
  role: string; // "Full Stack Developer"
  location: string; // "Yogyakarta, Indonesia"
  since: number; // 2021
  tagline: string;
  rotatingWords: string[]; // ["Full Stack", "Developer"]
  email: string;
  phone: { display: string; e164: string }; // "0851-5692-4502" / "6285156924502"
  url: string; // origin kanonik, dipakai metadataBase + sitemap
  cvUrl: string; // link Google Drive
  socials: SocialLink[];
  nav: NavItem[];
}

export interface SocialLink {
  label: "GitHub" | "LinkedIn" | "WhatsApp" | "Email";
  href: string;
  icon: "github" | "linkedin" | "whatsapp" | "mail";
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Project {
  slug: "car" | "hope" | "car-intern";
  title: string; // "Central Asia Raya"
  roleLabel: string; // "Full Stack Developer"
  subtitle: string; // "i-CARe App: Web and Mobile Application for..."
  summary: string; // pendek, untuk kartu
  description: string; // isi "About this Project"
  cover: ImageAsset;
  gallery: ImageAsset[];
  stack: string[]; // ["Flutter","Spring Boot","Java","SQL","REST API"]
  client: string;
  createdBy: string;
  completedOn: string; // "2022 *Still being updated regularly."
  liveUrl?: string;
  featured: boolean;
  order: number; // menggerakkan prev/next dan urutan listing
}

export interface Testimonial {
  quote: string;
  author: string;
  company: string;
  avatar: ImageAsset;
}
export interface Service {
  title: string;
  description: string;
  icon: "layers" | "globe" | "monitor" | "smartphone" | "wrench"; // nama lucide
}
export interface SkillGroup {
  label: string;
  items: string[];
}
export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}
export interface PersonalInfoItem {
  label: string;
  value: string;
}
```

`projects.ts` mengekspor data + helper yang kolokasi (tree-shakeable):

```ts
export const projects: Project[] = [/* 3 entri */];
export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
export const featuredProjects = projects.filter((p) => p.featured);
export const adjacentProjects = (slug: string) => {
  /* prev/next by order, wrapping */
};
```

Prev/next dihitung dari `order`, bukan hardcoded — di `hope.blade.php` "Previous" menunjuk `car-intern`, dan di `car.blade.php` kolom "Next" **kosong**. Bug itu ikut terbetulkan.

**`alt` adalah field wajib di `ImageAsset`, jadi type system memaksa keluar dari `alt="Image"`.** Tulis alt sambil mengisi data, mis. `"i-CARe web dashboard, layar manajemen virtual meeting"`, `"Dwicky Pramudita, rekan kerja di PT. AJ Central Asia Raya"`. Ikon dekoratif di samping judul yang sudah terlihat → `alt: ""`.

### `skills.ts` — grup tanpa persentase

8 skill lama (Flutter Dart 85, REST API 85, MySQL 80, Java 75, HTML/CSS 75, Vue.js 70, Angular.js 70, TypeScript/JavaScript 70) dipetakan jadi:

```ts
export const skillGroups: SkillGroup[] = [
  { label: "Mobile", items: ["Flutter", "Dart"] },
  { label: "Backend", items: ["Java", "Spring Boot", "Laravel", "REST API"] },
  {
    label: "Frontend",
    items: ["TypeScript", "JavaScript", "Vue.js", "Angular", "HTML", "CSS"],
  },
  { label: "Database", items: ["MySQL", "Microsoft SQL Server"] },
  { label: "Testing", items: ["Selenium", "Appium"] },
];
```

Isi grup dilengkapi dari `stack` tiap project — Spring Boot, Laravel, Selenium, Appium, dan SQL Server sudah muncul di deskripsi project tapi belum pernah masuk daftar skill. Jadi daftarnya **lebih lengkap** daripada 8 bar lama, bukan lebih sedikit. Komponen `SkillBar` dan 8 counter-nya hilang seluruhnya.

### `stats.ts`

3 counter: "2+ Years Of Experience", "98% of Works Completed", "2 Companies I Work With". Catatan: yang kedua di Blade tertulis `data-from="4" data-to="98"` — keanehan Canvas; mulai dari 0.

**Kenapa modul TS, bukan MDX atau CMS:** enam halaman teks beku, satu-satunya editor adalah user sendiri, dan harus portabel SSG. TS memberi keamanan compile-time untuk slug dan dimensi gambar secara gratis, tanpa dependensi parser. Kalau nanti mau nulis blog, baru tambah MDX.

## 4. Routing

| Lama          | Baru                 | Catatan                                                                 |
| ------------- | -------------------- | ----------------------------------------------------------------------- |
| `/`           | `app/page.tsx`       |                                                                         |
| `/home`       | **dihapus**          | duplikat hasil copy-paste Laravel; `href="home"` di nav jadi `href="/"` |
| `/about`      | `app/about/page.tsx` |                                                                         |
| `/works`      | `app/works/page.tsx` |                                                                         |
| `/car`        | `/works/car`         | via `[slug]`                                                            |
| `/hope`       | `/works/hope`        | via `[slug]`                                                            |
| `/car-intern` | `/works/car-intern`  | via `[slug]`                                                            |

Tidak dibuat redirect dari URL lama. `redirects` di `next.config.ts` **diabaikan oleh static export**, jadi memasangnya memberi rasa aman yang palsu. Kalau nanti betul-betul perlu, itu urusan lapisan host (`vercel.json`, atau stub meta-refresh untuk GitHub Pages) — bukan Next. Situs lama juga belum ada di domain publik.

```ts
// app/works/[slug]/page.tsx
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false; // wajib kalau output: 'export' diaktifkan
```

`dynamicParams = false` dipasang **sekarang** supaya keputusan deploy tetap bisa ditunda; tanpa export pun tidak merugikan. Slug tak dikenal → `notFound()`.

Nav "Contact" yang sekarang `data-scrollto="#footer"` diganti `<a href="/#contact">` ke region `id="contact"` di footer, plus `html { scroll-behavior: smooth }` (dibungkus guard reduced-motion) dan `scroll-padding-top: 5rem` untuk offset header sticky. Nol JS.

Semua URL aset jadi root-relative (`/images/...`). Yang sekarang relatif (`src="asset/..."`, `href="works"`) hanya kebetulan jalan karena semua route berada di kedalaman 1 — begitu ada `/works/[slug]`, semuanya 404.

## 5. Inventaris komponen

Aturan ketat: `"use client"` **hanya** di daun yang terdaftar. Semua `page.tsx` dan semua `components/sections/` tetap Server Component dan mengimpor modul content langsung, jadi konten tidak pernah masuk bundle JS kecuali kalau daun client memang butuh sebagai prop.

**Server Component (tanpa directive):**

| Komponen                                           | Tanggung jawab                                                                                                                                                                       |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `app/layout.tsx`                                   | font, `<html lang="en">`, skip link, Header, Footer, JSON-LD                                                                                                                         |
| semua `page.tsx`                                   | menyusun section, meng-export `metadata`                                                                                                                                             |
| `layout/Header.tsx`                                | logo, nav, tombol "Email Me"; hanya `<MobileMenu>` yang client                                                                                                                       |
| `layout/Footer.tsx`                                | `id="contact"`, socials, email, telepon, **copyright "© {tahun} Albert David"** menggantikan "Canvas Inc." (tahun dihitung di build time, bukan client — hindari hydration mismatch) |
| semua `sections/*`                                 | layout + konten; interaktivitas didelegasikan ke daun `ui/`                                                                                                                          |
| `ui/Container`, `Button`, `Card`, `SectionHeading` | primitif styling                                                                                                                                                                     |
| `ui/RotatingWords`                                 | CSS-only (§6), jadi tetap server                                                                                                                                                     |
| `icons/*`                                          | SVG brand inline                                                                                                                                                                     |

**Client Component (`"use client"`, semua daun):**

| Komponen            | Kenapa client                                    | Perkiraan |
| ------------------- | ------------------------------------------------ | --------- |
| `ui/Reveal`         | IntersectionObserver → set `data-revealed`       | ~25 baris |
| `ui/Counter`        | count-up rAF, dipicu `useInView`                 | ~30 baris |
| `ui/Carousel`       | track scroll-snap + tombol prev/next + state dot | ~60 baris |
| `ui/Lightbox`       | `<dialog>` + `showModal()`, arrow key            | ~50 baris |
| `layout/MobileMenu` | state buka, focus trap, Escape, body scroll lock | ~70 baris |
| `layout/GoToTop`    | visibility setelah threshold scroll              | ~25 baris |

`sections/ProjectGallery` tetap Server Component: ia merender daun `<Carousel>` dengan anak-anak `<Image>` yang di-render server dan dilempar sebagai `children`; `<Lightbox>` hanya menerima `ImageAsset[]`.

## 6. Strategi animasi — satu pendekatan, tanpa library

**Rekomendasi: CSS-first + satu IntersectionObserver hook bersama. Nol library animasi.**

Alasannya penting dan bukan selera. Scroll-driven CSS (`animation-timeline: view()`) adalah jawaban nol-JS yang menggoda, dan sudah jalan di Chromium (sejak 115) dan Safari 26 — **tapi Firefox stable masih menaruhnya di belakang flag `layout.css.scroll-driven-animations.enabled`.** Itu target Interop 2026 tapi belum shipped. Jadi ia **tidak boleh jadi satu-satunya mekanisme** untuk apa pun yang menentukan konten terlihat atau tidak. Di sisi lain `motion` memakan ~30–40 KB gz untuk kebutuhan yang sebenarnya hanya "fade naik sekali, dan hitung tiga angka".

Keputusan: satu hook `useInView` 25 baris + transisi CSS menutupi seluruh reveal di situs, degradasi ke "terlihat, tanpa animasi" di mana pun, dan JS budget nyaris nol. `animation-timeline: view()` dipakai **hanya sebagai progressive enhancement** di dalam `@supports (animation-timeline: view())`, di tempat yang kalau gagal artinya "tidak ada parallax", bukan "konten tidak terlihat".

Kalau nanti mau layout animation atau page transition, `motion` adalah pintu keluar yang benar — satu dependensi, ditambahkan saat itu. Jangan dipasang sekarang.

| Perilaku lama                                      | Implementasi baru                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Scroll reveal**                                  | `<Reveal>`. IntersectionObserver `{ threshold: 0.15, rootMargin: "0px 0px -10% 0px" }`, `unobserve` setelah intersect pertama, set `data-revealed="true"`. CSS: transisi `opacity`/`translateY` pada `[data-revealed]`. **Kritis: state default harus terlihat di HTML** — set `opacity: 0` hanya di dalam `@media (prefers-reduced-motion: no-preference)`, supaya pengguna tanpa JS tetap melihat konten. Stagger lewat `style={{ "--delay": ... }}`                                                                                                                                                    |
| **3 counter** (home + about)                       | `<Counter from={0} to={98} suffix="%">`. `useCountUp` rAF + `easeOutCubic`, dipicu `useInView`. **Nilai akhir dirender sebagai HTML server** supaya benar tanpa JS, lalu dianimasikan dari 0 saat masuk viewport. Angka dibungkus `<span aria-hidden>` + `<span className="sr-only">98%</span>` supaya screen reader tidak mendengar angka berdetik                                                                                                                                                                                                                                                       |
| **8 skill bar**                                    | **Dihapus** sesuai keputusan 7. Diganti `SkillGroups`: 5 grup, tiap grup judul + daftar tag. Server Component, nol JS. Container `height:470px; overflow-y:scroll` lama ikut hilang — itu cacat UX mobile terburuk di source (scroll capture, tanpa affordance scrollbar di touch)                                                                                                                                                                                                                                                                                                                        |
| **Hero rotating words** (Owl)                      | **CSS murni, nol JS, Server Component.** Dua kata ditumpuk di `grid` satu sel, masing-masing `animation: word-cycle 6s infinite` dengan `animation-delay` berbeda. Keyframes menganimasikan `opacity` + `translateY`. Kotaknya diukur oleh span tak terlihat sepanjang kata terpanjang supaya nol layout shift. Reduced-motion → berhenti di kata pertama                                                                                                                                                                                                                                                 |
| **Testimonial carousel** (Owl)                     | `<Carousel>` dengan **CSS scroll-snap**: `overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none`, anak `scroll-snap-align: center`. Tombol prev/next memanggil `scrollBy({ left: w, behavior: "smooth" })`. Dot dihitung dari `scrollLeft`. Swipe, arrow key, dan trackpad jalan native. **Autoplay dibuang** — testimoni yang maju sendiri adalah masalah WCAG 2.2.2 dan pengguna tidak menyukainya. Inilah kenapa Embla/Keen-Slider tidak diperlukan: satu-satunya yang mereka tambahkan di sini adalah autoplay + infinite loop, dan keduanya sengaja tidak dipakai                   |
| **3 FlexSlider gallery**                           | Komponen `<Carousel>` yang sama, varian slide besar + strip thumbnail di bawah (scroll-snap juga). Klik slide membuka lightbox                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Lightbox** (Magnific Popup)                      | Native `<dialog>` + `showModal()`. Focus trap, Escape, dan `::backdrop` gratis dari browser. Tambah handler ArrowLeft/ArrowRight dan tombol tutup dengan `aria-label`                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Parallax band** (skrollr, `width: 40vw → 100vw`) | **Jangan direproduksi** — menganimasikan `width` memicu layout thrash dan efeknya terbaca kuno. Dirancang ulang: section full-bleed, ~~`background-image` dari `/images/me.jpg` yang asli~~ **latar tipografis/gradient tanpa foto (Koreksi #6)**, `background-attachment: fixed` hanya desktop (`@media (min-width: 768px) and (prefers-reduced-motion: no-preference)`), teks `#developer / #programmer` sebagai display type besar di atas gradient scrim. Enhancement opsional di dalam `@supports (animation-timeline: view())`: `scale(1.08 → 1)` pada layer latar saja. Firefox dapat versi statis |
| **3 shape-divider wave**                           | **Dibuang.** Pemisah wave adalah ciri khas Canvas dan tidak cocok dengan "minimal". Peralihan section dilakukan dengan pergantian `surface` ↔ `surface-alt` + spasi                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **hover3d tilt**                                   | **Dibuang** — efek 2018-an, tidak jalan via keyboard, bertabrakan dengan arah minimal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **`#gotoTop`**                                     | `<GoToTop>`: scroll listener di-throttle rAF, muncul setelah 600px, `scrollTo({ top: 0, behavior: "smooth" })`, `aria-label="Back to top"`                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **`data-scrollto`**                                | `scroll-behavior: smooth` + `scroll-padding-top` di CSS. Nol JS                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

Kebijakan `prefers-reduced-motion`, ditulis sekali di `globals.css`:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Plus hook `usePrefersReducedMotion()` supaya `Counter` langsung ke nilai akhir dan `Carousel` memakai `behavior: "auto"`.

## 7. Aset & gambar

Migrasi — **hanya `public/asset/`**:

```powershell
robocopy "D:\Projects\Portfolio\public\asset" "D:\Projects\portfolio-next\public\images" /E
```

lalu rapikan ke subfolder di §2. **Nol file dari `public/demos`, `public/images`, `public/include`, `public/js`, `public/sass`, `public/css`, `public/style.css`.** 616 MB → ~3 MB. Tiga PNG ikon service (`icon-frontend-development.png` dkk.) juga tidak dibawa — diganti ikon lucide supaya seluruh grid konsisten.

~~**Re-encode sebelum commit.**~~ **Usang, lihat Koreksi #5.** 17 JPEG project adalah bulk-nya, dan ini masuk git selamanya. Satu kali `squoosh`/`sharp` ke maksimum 1920px lebar, quality ~78. Bukan dependensi — langkah manual sekali jalan. Ini penting khusus untuk skenario static export (lihat di bawah).

**`next/image`:**

- Selalu kirim `width`/`height` dari record `ImageAsset` (jangan `fill` kecuali container memang aspect-unknown) → CLS nol. Sekarang **nol gambar** punya dimensi
- `preload` (dulu `priority`, lihat Koreksi #3) di tepat satu gambar per halaman: hero/cover. Sisanya lazy by default
- **`sizes` di setiap gambar responsif** — slide gallery `sizes="(max-width: 768px) 100vw, 60vw"`, kartu `sizes="(max-width: 768px) 100vw, 33vw"`. Tanpa `sizes`, Next menyajikan srcset lebar penuh dan manfaatnya hilang
- ~~Avatar testimoni kecil dan fixed-size: `quality={90}`~~ — **dibatalkan, lihat Koreksi #4**

**Menunda keputusan deploy dengan aman** — ini satu tempat yang harus disengaja. `next.config.ts`:

```ts
import type { NextConfig } from "next";

const isStaticExport = process.env.NEXT_STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport && {
    output: "export",
    images: { unoptimized: true },
    trailingSlash: true, // GitHub Pages menyajikan /works/car/index.html
    // basePath: "/portfolio",    // buka HANYA untuk repo project-pages GitHub
  }),
};
export default nextConfig;
```

dengan script `"build:static": "cross-env NEXT_STATIC_EXPORT=1 next build"`. Konsekuensinya, apa adanya:

- **Vercel / host Node apa pun:** build default. `next/image` mengoptimasi, menyajikan AVIF/WebP, me-resize. Kualitas-per-byte terbaik
- **GitHub Pages / S3 / host statis bodoh:** `output: "export"` + `images: { unoptimized: true }`. `next/image` lalu mengirim file asli pada ukuran intrinsiknya — `srcset` hilang, jadi JPEG 1920px terkirim ke ponsel. **Inilah satu-satunya biaya nyata dari syarat portabilitas, dan alasan re-encode di atas penting**
- `generateStaticParams` + `dynamicParams = false` sudah terpasang, dan situs tidak memakai redirect/rewrite/header/route handler/server action/cookie — jadi tidak ada lagi yang bisa menyandung export
- Route `/_next/image` tidak ada di export — jangan pernah menulis URL itu manual
- `opengraph-image.tsx` (`ImageResponse`) **jalan** di static export; ia render ke PNG saat build. Verifikasi di build static pertama

**Link CV:** URL Google Drive dipertahankan, dengan `target="_blank" rel="noopener noreferrer"` dan keterangan "opens in Google Drive". Pertimbangkan juga menaruh `public/albert-david-cv.pdf` sebagai fallback kalau file Drive dipindah — keputusan user.

## 8. Ikon

Mengganti seluruh **242 KB** icon font (`bootstrap-icons` 86 KB + `font-awesome` 102 KB + `unicons` 54 KB via `css/font-icons.css`):

- **`lucide-react`** untuk ikon UI. Set yang dibutuhkan: `ArrowRight`, `ArrowUpRight`, `ArrowLeft`, `ChevronLeft`, `ChevronRight`, `X`, `Menu`, `ArrowUp`, `Mail`, `Phone`, `MapPin`, `Download`, `ExternalLink`, `Quote`, `Calendar`, `GraduationCap`, plus 5 ikon service (`Layers`, `Globe`, `Monitor`, `Smartphone`, `Wrench`). Geometri 24px/stroke 1.5px yang konsisten — tepat register "modern minimal" yang dituju
- **SVG inline tulis sendiri untuk 3 brand mark** di `src/components/icons/`: GitHub, LinkedIn, WhatsApp. Lucide sengaja membuang ikon brand, jadi tidak ada yang bisa diimpor. Salin path resminya ke tiga komponen ~10 baris dengan `aria-hidden="true"` dan `fill="currentColor"`
- **Material Icons dibuang** — di-load di layout tapi tidak satu pun kelas `material-icons` dipakai di view mana pun

## 9. Font

Sekarang: Heebo 300/400/500/700/900 (5 file statis) + Material Icons yang tidak terpakai.

**Rekomendasi — dua font via `next/font/google`:**

```ts
// src/app/layout.tsx
import { Geist, Instrument_Serif } from "next/font/google";

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});
const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});
```

Alasannya: Heebo adalah grotesque Hebrew-first yang Latin-nya layak tapi tidak berkarakter — itu default Canvas, bukan pilihan. **Geist** adalah variable font (satu file untuk semua weight, vs 5 file statis Heebo), x-height tinggi sehingga terbaca di ukuran kecil, dan punya tabular figure yang membuat angka counter rata. **Instrument Serif** italic memberi satu suara display berkontras tinggi untuk hero dan pembuka section — dan inilah yang menggantikan trik `gradient-text` Canvas dengan jauh lebih baik, sesuai arah "minimal terang + tipografi besar".

Kalau mau satu font saja: Geist sendiri, hierarki dikerjakan oleh ukuran dan weight. Kalau mau lebih hangat: tukar Instrument Serif dengan Fraunces.

Keduanya disalurkan lewat `@theme` (`--font-sans`, `--font-display`) sehingga Tailwind menghasilkan `font-sans`/`font-display`, dan `className={`${sans.variable} ${display.variable}`}` dipasang di `<html>`. `next/font` self-host dan meng-inline `@font-face` — **nol request ke Google**. Hapus tag `<link>` ke `fonts.googleapis.com` dan `preconnect`-nya, jangan dibuat ulang.

## 10. SEO & metadata

Semua di bawah ini baru; sekarang hanya ada satu `<title>` bersama dan `description "Web Portfolio"`.

- `app/layout.tsx` — `metadata` root dengan `metadataBase: new URL(site.url)`, `title: { default, template: "%s · Albert David" }`, `description`, `keywords`, `authors`, `creator`, `openGraph` (type `website`, `locale: "en_US"`, `siteName`), `twitter: { card: "summary_large_image" }`, `alternates.canonical: "/"`
- `metadata` per halaman di `/about` dan `/works` dengan title/description **unik** + `alternates.canonical`
- `app/works/[slug]/page.tsx` — `generateMetadata({ params })` dari record `Project`: title `"{title} — {roleLabel}"`, description dari `summary`, `openGraph.images` dari cover. **Catatan: `params` sekarang Promise** → `const { slug } = await params`
- `app/opengraph-image.tsx` — `ImageResponse` 1200×630: nama + role + gradient dari token aksen `@theme`. Export `size`, `contentType`, `alt`. Plus `app/works/[slug]/opengraph-image.tsx` untuk card per project
- `app/sitemap.ts` — route statis + `projects.map(...)`, masing-masing dengan `lastModified`, `changeFrequency`, `priority`. Jalan di `output: "export"` (menghasilkan `sitemap.xml`)
- `app/robots.ts` — `allow: "/"`, `sitemap: ${site.url}/sitemap.xml`
- `app/icon.png` (512×512 dari `logo-me-square.png`) + `app/apple-icon.png` (180×180). Berbasis file convention, jadi Next menghasilkan tag `<link rel>` yang benar
- **JSON-LD `Person`** di `layout.tsx` via `lib/jsonld.ts`: `name`, `jobTitle`, `url`, `image`, `email`, `telephone`, `address: { addressLocality: "Yogyakarta", addressCountry: "ID" }`, `alumniOf: "Universitas Atma Jaya Yogyakarta"`, `knowsAbout` dari `skillGroups`, `sameAs: [linkedin, github]`
- `app/not-found.tsx` — static export menghasilkan `404.html`, yang otomatis disajikan GitHub Pages
- `lang="en"` di `<html>` — sekarang `lang="en-US"` ada tapi tanpa sinyal locale lain

## 11. Quality gate

Disiapkan saat scaffold:

- **TypeScript strict** (default). Tambahkan `"noUncheckedIndexedAccess": true` (menangkap `gallery[0]` yang mungkin undefined) dan `"noUnusedLocals": true`
- **ESLint** — `eslint.config.mjs` extends `next/core-web-vitals` (default) **plus** recommended-nya `eslint-plugin-jsx-a11y`. Plugin a11y inilah gate yang menangkap regresi yang justru diundang oleh redesign dari nol: `alt-text`, `anchor-is-valid`, `click-events-have-key-events`, `no-noninteractive-element-interactions`, `label-has-associated-control`. Biarkan `@next/next/no-img-element` tetap aktif supaya tidak ada yang menyelipkan `<img>` mentah
- **Prettier** — `.prettierrc` dengan `{ "plugins": ["prettier-plugin-tailwindcss"] }`
- Script: `"lint"`, `"typecheck": "tsc --noEmit"`, `"format": "prettier --write ."`, `"build:static"`. **Catatan: `next lint` deprecated di Next 16** — cek `package.json` hasil scaffold dan pakai apa pun yang di-generate template

### Verifikasi akhir (Fase 10)

1. `npm run typecheck && npm run lint && npm run build` bersih, **lalu `npm run build:static` juga bersih** — ini yang membuktikan portabilitas sebelum memilih host
2. `npx serve out`, klik semua route, termasuk **hard-refresh `/works/car`** (menangkap masalah trailing-slash)
3. **Ukuran First Load JS** dari output `next build` — target < 100 kB, dan semua 6 halaman bertanda `○ (Static)`. Kalau membengkak, ada `"use client"` yang bocor terlalu tinggi di tree
4. **Keyboard-only**: Tab dari atas — skip link jalan, nav terjangkau, hamburger buka/tutup dengan Enter/Escape dan menahan fokus, tombol carousel adalah `<button>` nyata ber-label dan track-nya bisa di-arrow, lightbox buka, Escape menutup, **fokus kembali ke pemicu**, go-to-top terjangkau. Setiap elemen fokusable wajib punya ring `:focus-visible` terlihat — Canvas menekan ini dan redesign tidak boleh ikut
5. **Screen reader** (NVDA): satu `<h1>` per halaman tanpa level terlewat; counter mengumumkan nilai akhir bukan angka berdetik; SVG dekoratif `aria-hidden`
6. **Lighthouse** pada build produksi (bukan `npm run dev`): target ≥ 95 di keempat kategori, CLS 0. Penghambat realistis: kontras teks di atas gradient scrim band, dan LCP kalau gambar hero lupa `priority`
7. **Responsif** 320 / 375 / 768 / 1280 / 1920 — tanpa horizontal scroll. Khusus pastikan **section skill tidak punya inner scroll container**
8. `prefers-reduced-motion: reduce` dipaksa di DevTools — semua halaman tetap terbaca utuh, tidak ada yang tersangkut di `opacity: 0`
9. **JS dimatikan** — semua teks, gambar, dan nilai counter tetap terbaca; semua link jalan. Ini tes sebenarnya bahwa state default `Reveal` terlihat
10. Footer menyebut nama user, bukan "Canvas Inc.", dan **tidak ada satu pun foto stok orang asing dari `demos/` yang ikut terbawa**
11. `curl localhost:3000/sitemap.xml` dan `/robots.txt` → 6 URL benar
12. **Bandingkan konten halaman per halaman dengan Laravel lama** (`php artisan serve`) — pastikan tidak ada paragraf, testimoni, atau gambar yang hilang. Ini satu-satunya alasan project lama masih perlu ada

## 12. Build order

Tiap fase berakhir dengan sesuatu yang bisa dijalankan dan dilihat.

Fase 1–2b selesai. Fase 3–10 dikerjakan dari dalam project ini.

| #      | Fase                                                                                                                                                                                                                                                                     | Hasil                                                                                                                                       | Effort                                                                    |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| **1**  | ✅ **Scaffold + config** — `create-next-app`, buang template page/CSS, `next.config.ts` dengan blok export ber-env, `.prettierrc`, ESLint a11y, pengetatan tsconfig, wiring `next/font`, kerangka token `@theme`                                                         | halaman kosong tapi ber-style, `npm run build` lolos                                                                                        | medium                                                                    |
| **2**  | ✅ **Aset + content layer** — copy `public/asset` → `public/images`, re-encode JPEG, rapikan; lalu transkrip seluruh teks dari 6 file Blade ke `content/*.ts` sesuai `types.ts`, termasuk alt text nyata + dimensi gambar. Belum ada UI                                  | `typecheck` lolos; seluruh konten sudah jadi data. Fase inilah yang membuat semua fase berikutnya sepele                                    | medium (mekanis tapi teliti; menulis alt text satu-satunya judgment call) |
| **2b** | ✅ **Serah-terima** — `CLAUDE.md`, `docs/MIGRATION-PLAN.md`, `docs/SOURCE-REFERENCE.md`                                                                                                                                                                                  | sesi baru punya seluruh konteks tanpa perlu project Laravel                                                                                 | medium                                                                    |
| **3**  | **Design system** — finalisasi token `@theme` (skala warna, skala tipografi, ritme spasi, easing), `ui/Container`, `Button`, `Card`, `SectionHeading`, base layer, blok reduced-motion, keyframes. Buat `/` sementara yang hanya menampilkan contoh tipografi dan tombol | bahasa visual yang bisa dinilai **sebelum** 6 halaman mewarisinya                                                                           | **high** — jangan dilewati atau dikebut                                   |
| **4**  | **Shell** — `layout.tsx`, `Header`, `MobileMenu`, `Footer` (copyright diperbaiki + target `#contact`), `GoToTop`, skip link, `icon.png`, `not-found.tsx`. Duplikasi header di 6 file hilang sekaligus                                                                    | nav & footer jalan di semua route; hamburger lengkap via keyboard                                                                           | medium                                                                    |
| **5**  | **Primitif animasi** — `lib/useInView`, `useCountUp`, `usePrefersReducedMotion`; `ui/Reveal`, `Counter`, `RotatingWords`. Diuji di halaman scratch                                                                                                                       | 3 primitif yang dibutuhkan semua section, terverifikasi di reduced-motion dan JS-off                                                        | medium (bagian halusnya: state default `Reveal` saat tanpa JS)            |
| **6**  | **Works index + project detail** — `ui/Carousel`, `ui/Lightbox`, `sections/ProjectGallery`, `ProjectMeta`, `ProjectNav`, `app/works/page.tsx`, `app/works/[slug]/page.tsx` + `generateStaticParams` + `generateMetadata`                                                 | 4 route works render dari data; 3 file Blade yang nyaris identik jadi satu file. **Kemenangan struktural terbesar — kerjakan sebelum home** | medium                                                                    |
| **7**  | **Home** — `Hero` + `RotatingWords`, `ShowcaseBand`, `StatsRow`, `Testimonials`, `FeaturedProjects`, `ServicesGrid`, `ClientLogos`                                                                                                                                       | `/` selesai                                                                                                                                 | **high** (fase terbesar)                                                  |
| **8**  | **About** — `AboutIntro`, foto + `Lightbox`, `PersonalInfo`, `SkillGroups` (grid tag, tanpa inner scroll), tombol Download CV, `StatsRow`, `WhatIDo`, `ClientLogos`                                                                                                      | `/about` selesai; 7 route lama semua tercakup                                                                                               | **high**                                                                  |
| **9**  | **SEO** — `metadata` per halaman, `generateMetadata`, kedua `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, JSON-LD                                                                                                                                                    | preview OG benar; validasi dengan Open Graph debugger + Google Rich Results Test                                                            | medium                                                                    |
| **10** | **Polish + gate** — jalankan checklist §11 lengkap, perbaiki temuan kontras/fokus/CLS, jalankan kedua mode build, tulis `README.md` asli, `.gitignore`                                                                                                                   | siap push                                                                                                                                   | **high**                                                                  |

**Titik commit yang enak** (git dijalankan user): setelah tiap fase, dengan Fase 2 dipecah dua commit — "assets" dan "content" — karena copy aset adalah commit biner besar yang sebaiknya diisolasi.

## 13. Setelah selesai

Project Laravel lama **jangan dihapus** sampai §11 poin 12 selesai — dia referensi konten satu-satunya. Setelah itu boleh diarsipkan, dan 616 MB tadi ikut hilang.

### File referensi utama selama implementasi

- `resources/views/home.blade.php` — teks hero, 5 testimoni, 5 service, 3 kartu featured, 3 counter
- `resources/views/about.blade.php` — intro about, daftar personal info, 8 skill, counter, link CV
- `resources/views/car.blade.php` — template project detail yang digeneralisasi; bandingkan dengan `hope.blade.php` dan `car-intern.blade.php` untuk field yang berbeda
- `resources/views/dashboard/dashboard.blade.php` — isi footer, social link, telepon/email, dan copyright "Canvas Inc." yang harus diganti
- `routes/web.php` — inventaris route lengkap yang dipetakan
