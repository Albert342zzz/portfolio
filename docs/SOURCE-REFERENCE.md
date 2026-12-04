# Referensi situs lama

Dokumen ini menggantikan kebutuhan membuka project Laravel lama (`D:\Projects\Portfolio`). Isinya: setiap section di situs lama dipetakan ke komponen yang harus dibuat dan ke modul `src/content/` yang sudah berisi teksnya, ditambah semua temuan dan edit konten yang terjadi saat migrasi.

Project lama **jangan dihapus** sampai perbandingan konten akhir (plan §11 poin 12) selesai. Selain itu tidak perlu dibuka.

---

## 1. Pemetaan section → komponen → konten

Nomor baris mengacu ke file Blade lama, untuk berjaga-jaga kalau perlu dicek ulang.

### Layout bersama (`dashboard/dashboard.blade.php` + header yang di-copy-paste ke 6 view)

| Section lama                                                               | Komponen baru                         | Konten                                              | Catatan                                                                                                                |
| -------------------------------------------------------------------------- | ------------------------------------- | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Header: logo, nav About Me / Works / Contact, tombol "Email Me", hamburger | `layout/Header` + `layout/MobileMenu` | `site.logo`, `site.nav`, `site.email`, `layoutCopy` | Header lama di-copy-paste identik ke 6 file; kini satu komponen. "Contact" lama scroll ke `#footer` → kini `/#contact` |
| Footer: 4 social icon, email, telepon, LinkedIn, copyright                 | `layout/Footer` (`id="contact"`)      | `site.socials`, `site.email`, `site.phone`          | Copyright lama **"© 2023 All Rights Reserved by Canvas Inc."** → ganti "© {tahun build} Albert David"                  |
| `#gotoTop`                                                                 | `layout/GoToTop`                      | —                                                   |                                                                                                                        |

### Home (`home.blade.php`)

| Baris   | Section lama                                                                       | Komponen baru                                                       | Konten                                   |
| ------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ---------------------------------------- |
| 48–69   | Hero: eyebrow, kata berputar (Owl; kini 3 jabatan), paragraf, 2 CTA                | `sections/Hero` + `ui/WordCycle` (berputar terus, pause saat hover) | `homeCopy.hero`                          |
| 77–89   | "Full Stack Developer, Based in **Yogyakarta, Indonesia. Since 2021.**" + paragraf | `sections/Intro`                                                    | `homeCopy.intro`                         |
| 91–100  | Band parallax "#developer #programmer"                                             | `sections/ShowcaseBand`                                             | `homeCopy.showcaseTags` + `showcaseRows` |
| 104–128 | 3 counter                                                                          | `sections/StatsRow` + `ui/Counter`                                  | `stats`                                  |
| 130–200 | "What People Say About Me" + carousel 5 testimoni                                  | `sections/Testimonials` + `ui/Carousel`                             | `homeCopy.testimonials`, `testimonials`  |
| 204–272 | "Latest Creative Works…" + 3 kartu project                                         | `sections/FeaturedProjects` + `ui/ProjectCard`                      | `homeCopy.works`, `featuredProjects`     |
| 276–347 | "The ways I can help you" + 5 kartu service                                        | `sections/ServicesGrid`                                             | `homeCopy.services`, `services`          |
| 351–366 | "I value our relationships" + 2 logo klien                                         | `sections/ClientLogos`                                              | `homeCopy.clients`, `clients`            |

### About (`about.blade.php`)

| Baris   | Section lama                                                                | Komponen baru                            | Konten                                                                    |
| ------- | --------------------------------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------- |
| 52–70   | Pernyataan besar dengan 14 frasa gradient-text                              | `sections/AboutIntro`                    | `aboutCopy.statement` (RichText)                                          |
| 76–85   | Foto + lightbox + tilt 3D + overlay "Me: Albert David"                      | `sections/PersonalInfo` (tanpa lightbox) | `aboutCopy.photo` — tilt jadi zoom kecil                                  |
| 87–99   | "Personal Information" (7 item, isinya diubah pemilik) + tombol Download CV | `sections/PersonalInfo`                  | `aboutCopy.personalInfo`, `personalInfo`, `site.cvUrl`, `aboutCopy.cv`    |
| 101–222 | "Skills": 8 bar persen dalam kontainer scroll 470 px                        | `sections/SkillGroups`                   | `aboutCopy.skills`, `skillGroups`                                         |
| 226–238 | Band parallax (sama dengan home)                                            | `sections/ShowcaseBand` (pakai ulang)    | `homeCopy.showcaseTags` + `showcaseRows`                                  |
| 240–264 | 3 counter (sama dengan home)                                                | `sections/StatsRow` (pakai ulang)        | `stats`                                                                   |
| 268–284 | "What I Do **&** How I Do" + paragraf + 2 gambar                            | `sections/WhatIDo`                       | `aboutCopy.whatIDo` + `processSteps` — 2 foto stok diganti alur 4 langkah |
| 286–302 | "I Do It for **Them**" + paragraf + 2 logo klien                            | `sections/ForThem` + `ClientLogoList`    | `aboutCopy.forThem`, `clients`                                            |

### Works (`works.blade.php`)

| Section lama                                                           | Komponen baru                       | Konten      |
| ---------------------------------------------------------------------- | ----------------------------------- | ----------- |
| Heading "Latest Creative **Works** & Selected **Projects**" + paragraf | `app/works/page.tsx`                | `worksCopy` |
| 3 kartu project dengan overlay hover                                   | `ui/ProjectCard` (sama dengan home) | `projects`  |

Sejak Des 2026 kartu di halaman Works disusun sebagai timeline per tahun mulai (`sections/ProjectTimeline`), dengan periode dari CV di bawah tiap kartu. Situs lama hanya grid dua kolom.

### Detail project (`car.blade.php`, `hope.blade.php`, `car-intern.blade.php` → satu `app/works/[slug]/page.tsx`)

| Section lama                                         | Komponen baru                                                    | Field `Project`                                  |
| ---------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------ |
| Page title: `<h1>` + subjudul                        | header halaman                                                   | `heading`, `subtitle`                            |
| Galeri FlexSlider                                    | `sections/ProjectGallery` + `ui/Gallery` (Carousel + `<dialog>`) | `gallery`                                        |
| "About this Project" + "Visit this Project"          | isi halaman                                                      | `description`, `liveUrl`, label di `projectCopy` |
| Sidebar: Created by / Completed on / Skills / Client | `sections/ProjectMeta`                                           | `createdBy`, `completedOn`, `stack`, `client`    |
| Prev / ikon grid / Next                              | `sections/ProjectNav`                                            | `adjacentProjects(slug)`                         |

Route lama → baru: `/car` → `/works/car`, `/hope` → `/works/hope`, `/car-intern` → `/works/car-intern`. `/home` dihapus (duplikat `/`).

---

## 2. Aset

Semua file asli dari `public/asset/` (33 file). Yang lain di `public/` lama (616 MB) adalah sisa template dan tidak dibawa.

| Asal (`public/asset/…`)                                                                  | Tujuan                                                     | Ukuran     | Perlakuan                                                                                                                                                                                                                                                          |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `me.jpg`                                                                                 | `public/images/me.jpg`                                     | 1200×1800  | disalin                                                                                                                                                                                                                                                            |
| `portfolio/logo/logo-me2x.png`                                                           | `public/images/logo/wordmark.png`                          | 891×63     | margin putih dipangkas (`sharp.trim`)                                                                                                                                                                                                                              |
| `portfolio/logo/logo-me-square.png`                                                      | `src/app/icon.png`                                         | 250×250    | disalin → favicon                                                                                                                                                                                                                                                  |
| `portfolio/logo/logo-me-square.png`                                                      | `src/app/apple-icon.png`                                   | 180×180    | di-resize                                                                                                                                                                                                                                                          |
| `portfolio/logo/logo-me.png`                                                             | —                                                          | 500×500    | **tidak dibawa**: wordmark yang sama di kanvas persegi                                                                                                                                                                                                             |
| `logo-car.png`                                                                           | `public/images/clients/central-asia-raya.png`              | 300×121    | disalin                                                                                                                                                                                                                                                            |
| `logo-hope.png`                                                                          | `public/images/clients/hope-indonesia.png`                 | 600×453    | di-resize dari 2159 px (522 KB → 38 KB); margin kosong bawah dipotong (Des 2026)                                                                                                                                                                                   |
| logo dari pemilik (Des 2026)                                                             | `public/images/clients/bank-raya.png`                      | 600×329    | margin dipotong, di-resize dari 2507 px (109 KB → 22 KB)                                                                                                                                                                                                           |
| logo dari pemilik (Des 2026), JPEG                                                       | `public/images/clients/raja-ampat.png`                     | 345×440    | latar abu-abu dibuat transparan, dipotong, di-resize (83 KB → 67 KB)                                                                                                                                                                                               |
| `works-icare.jpg`                                                                        | `public/images/projects/covers/car.jpg`                    | 1502×1080  | disalin                                                                                                                                                                                                                                                            |
| `works-hope.jpg`                                                                         | `public/images/projects/covers/hope.jpg`                   | 1502×1080  | disalin                                                                                                                                                                                                                                                            |
| `works-icare2.jpg`                                                                       | `public/images/projects/covers/car-intern.jpg`             | 1502×1080  | disalin                                                                                                                                                                                                                                                            |
| `portfolio/{car,hope,car-intern}/*.jpg` (17)                                             | `public/images/projects/{slug}/`                           | ≤1600 px   | disalin, nama file tetap                                                                                                                                                                                                                                           |
| screenshot dari pemilik (Des 2026), 5 file                                               | `public/images/projects/{bank-raya,raja-ampat}/`           | ≤1600 px   | diberi nama `<produk>-<platform>-<layar>.jpg`; JPEG disalin apa adanya, PNG login dijadikan JPEG 1600 px tanpa tepi browser; daftar pajak reklame diganti versi baru dari pemilik, dipotong tanpa browser/taskbar, kolom nama wajib pajak dan objek pajak dimosaik |
| disusun dari screenshot di atas                                                          | `public/images/projects/covers/{bank-raya,raja-ampat}.jpg` | 1502×1080  | dibuat dengan sharp, meniru gaya cover lama (latar pastel, pita kosong di atas)                                                                                                                                                                                    |
| `testimony/*.jpeg` (5)                                                                   | `public/images/testimonials/`                              | 100–200 px | disalin                                                                                                                                                                                                                                                            |
| `icon-frontend-development.png`, `icon-mobile-development.png`, `icon-miscellaneous.png` | —                                                          | 512×512    | **tidak dibawa**: diganti ikon lucide supaya 5 kartu service konsisten                                                                                                                                                                                             |

### Catatan desain dari aset (penting untuk Fase 3, 7, 8)

- **`me.jpg` adalah pas foto formal berlatar biru jenuh**, potret 2:3. Biru itu bertabrakan dengan aksen merah-oranye. Jangan dipakai sebagai latar full-bleed. Pakai sebagai kartu potret di About dengan crop yang disengaja, atau minta foto lain ke pemilik.
- **`hope-indonesia.png` transparan dengan huruf kuning** ("INDONESIA / TRAINING CENTER"). Kontrasnya rendah di latar terang. Sejak Fase 11a, `ClientLogos` kembali menaruhnya di panel abu-abu terang seperti situs lama, atas permintaan pemilik. Logotype dikecualikan dari WCAG 1.4.3, dan nama klien ada di `alt`.
- **Wordmark adalah gambar teks** "ALBERT DAVID." huruf kapital dengan letter-spacing lebar. Alternatif yang layak dipertimbangkan di Fase 3: render sebagai teks dengan `tracking-[0.3em]` — lebih tajam di semua density dan bisa diwarnai.
- Screenshot project berlatar terang dengan UI biru (i-CARe) atau foto ramai (Hope). Card dan galeri sebaiknya diberi border `line` tipis supaya tidak "lebur" ke latar `surface`.

---

## 3. Temuan dan bug di situs lama

| Temuan                                                  | Lokasi                                                                                                                                        | Penanganan                                                            |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| **3 foto stok orang asing** tampil sebagai foto pemilik | `demos/freelancer/images/me.jpg` (band parallax, home:92 & about:228), `about/1.jpg` & `about/2.jpg` (about:278, 281)                         | tidak dibawa                                                          |
| Prev/next project rusak                                 | `car` kolom Next kosong; `car-intern` tanpa Previous                                                                                          | `adjacentProjects()` dengan wrap-around                               |
| Route duplikat                                          | `/` dan `/home`                                                                                                                               | `/home` dihapus                                                       |
| Kontainer skill `height:470px; overflow-y:scroll`       | about:101                                                                                                                                     | dihapus; jadi grid grup tag                                           |
| Link mati `href="#"`                                    | tag `#developer`/`#programmer`; judul & panah overlay foto About; nama Client di sidebar project; ikon grid di nav project (`<div href="#">`) | tag jadi teks biasa; ikon grid → link ke `/works`; sisanya bukan link |
| Copyright "Canvas Inc."                                 | footer                                                                                                                                        | diganti nama pemilik                                                  |
| Counter kedua mulai dari 4                              | `data-from="4" data-to="98"`                                                                                                                  | mulai dari 0                                                          |
| Init carousel mati                                      | `jQuery('#oc-services')` di layout, elemennya tidak ada                                                                                       | tidak relevan                                                         |
| Semua alt placeholder                                   | `alt="Image"`, `alt="Portfoio Item"`, `alt=""`                                                                                                | ditulis ulang di `src/content/`                                       |
| `favicon.ico` 0 byte                                    | `public/`                                                                                                                                     | diganti `src/app/icon.png`                                            |
| Title & description identik di 7 halaman                | layout                                                                                                                                        | metadata per halaman di Fase 9                                        |

---

## 4. Edit konten yang sudah diterapkan

Kembalikan kalau pemilik tidak setuju.

| Lokasi                                                               | Teks lama                                                        | Teks baru                                                                                    | Alasan                                          |
| -------------------------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `aboutCopy.whatIDo.body`                                             | "**At Your Company,** I specialize in creating…"                 | "I specialize in creating…"                                                                  | sisa placeholder template                       |
| `projects[hope].subtitle`                                            | "Company Web **Profie**: …"                                      | "Company Web **Profile**: …"                                                                 | typo                                            |
| `projects[hope].stack`                                               | "**Javacript**"                                                  | "JavaScript"                                                                                 | typo                                            |
| `skillGroups`                                                        | 8 bar: "Vue. js", "Angular. js", "Flutter Dart", … dengan persen | grup tanpa angka: "Vue.js", "Angular", "Flutter", "Dart", …                                  | keputusan pemilik + typo spasi                  |
| `homeCopy.works.heading`                                             | "Latest Creative Works,`<br>`and Selected Projects"              | tanpa `<br>`                                                                                 | line break urusan layout                        |
| `stats[1]`                                                           | animasi dari 4 ke 98                                             | dari 0                                                                                       | keanehan Canvas                                 |
| footer                                                               | "Copyrights © 2023 All Rights Reserved by Canvas Inc."           | "© {tahun} Albert David" (diterapkan di Fase 4)                                              | sisa template                                   |
| `site.role`, hero, intro, project CAR                                | "Full Stack Developer"                                           | "Software Engineer" (jabatan di CV)                                                          | update pemilik, Des 2026                        |
| lokasi (`site`, intro, Personal Information)                         | Yogyakarta                                                       | Jakarta                                                                                      | update pemilik, Des 2026                        |
| `stats`                                                              | 2+ tahun · 98% of works completed · 2 companies                  | 4+ tahun · 4 companies · 2 platforms: web & mobile                                           | update pemilik; "98%" tidak menjelaskan apa-apa |
| `skillGroups`                                                        | 6 kelompok (Mobile, Backend, Frontend, Database, Testing, AI)    | 7 kelompok dan urutan persis CV, + PostgreSQL dan Grok di akhir kelompoknya; Testing dihapus | update pemilik, Des 2026                        |
| `projects[hope]`                                                     | "Web Developer (Freelance)", selesai 2022                        | "Frontend Engineer (Freelance)", 2023                                                        | disamakan dengan CV (Mar–Mei 2023)              |
| `projects[car].completedOn`                                          | "2022 *Still being updated regularly."                           | "2024"                                                                                       | disamakan dengan CV (keluar Agu 2024)           |
| bio hero/intro/about, "What I Do", "I Do It for Them", kartu layanan | teks lama                                                        | ditulis ulang dari CV, gaya santai; menyebut Bank Raya dan kantor pajak Raja Ampat           | permintaan pemilik                              |

**Sengaja tidak diedit:** kelima testimoni disalin kata per kata, termasuk tata bahasa dan huruf kecilnya — itu kata-kata orang lain.

---

## 5. Perlu dikonfirmasi pemilik

Konten ini disalin apa adanya, tapi kemungkinan sudah tidak akurat atau perlu keputusan:

1. ~~**Statistik basi.**~~ Selesai Des 2026: diganti pemilik dari CV (lihat §4).
2. ~~**Project dari CV masih placeholder.**~~ Selesai Des 2026: `bank-raya` dan `raja-ampat` sudah punya cover, screenshot, logo klien, dan link. Panel "Screenshots coming soon" tetap ada untuk project baru yang belum punya gambar. Data pribadi di screenshot sudah dimosaik atas permintaan pemilik: nama dan saldo di Raya (termasuk nama di banner VISA), nama admin dan nama wajib/objek pajak di Raja Ampat. Cover Raya disusun ulang dari versi yang sudah dimosaik. Status bar HP (jam, ikon notifikasi) dipotong 60 px dari atas, jadi screenshot Raya berukuran 718×1540. Nama "Raja Ampat Regional Tax Agency" adalah terjemahan sementara.
3. ~~**Tanggal lahir dipublikasikan.**~~ Selesai Des 2026: dihapus pemilik dari Personal Information (lihat MIGRATION-PLAN item 58).
4. ~~**Link CV Google Drive.**~~ Selesai Des 2026: CV kini PDF di `public/cv/` (`lib/cv.ts`); link Drive `site.cvUrl` hanya dipakai kalau folder itu kosong.
5. **Foto profil** — lihat catatan `me.jpg` di §2.
6. ~~**Domain produksi.**~~ Dipilih Des 2026: `albertdavid.my.id`, jadi default `site.url`. Tinggal dibeli dan dihubungkan ke host.
7. **Lisensi ikon layanan.** Tiga PNG di `public/images/services/` (frontend, mobile, miscellaneous) asalnya tidak diketahui; gayanya mirip ikon Flaticon. Kalau memang dari Flaticon dengan lisensi gratis, situs wajib mencantumkan kredit (mis. "Icons by Freepik – Flaticon"). Dua SVG lainnya aset template Canvas.
