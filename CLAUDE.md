@AGENTS.md

# Portfolio Albert David — Next.js

Migrasi dari situs Laravel 11 + template "Canvas" (jQuery) ke Next.js 16 statis, dengan **gaya yang mengikuti situs lama**. Situs lama tidak perlu dibuka: semua konten dan aset sudah dipindah ke sini.

- `docs/MIGRATION-PLAN.md` — plan lengkap, status tiap fase, dan koreksi terhadap plan awal. **Baca sebelum mulai fase baru.**
- `docs/SOURCE-REFERENCE.md` — pemetaan section situs lama → komponen baru, temuan/bug, edit konten yang sudah diterapkan, dan konten yang perlu dikonfirmasi pemilik.

## Status

Semua fase plan (1–10) dan restyle mengikuti situs lama (11a–11c) **selesai**: home, about, works, detail project, 404, SEO. Sisa pekerjaan adalah pengecekan manual (keyboard, screen reader, Lighthouse, perbandingan konten dengan situs lama) dan konten yang perlu dikonfirmasi pemilik (`docs/SOURCE-REFERENCE.md` §5). Pemilik ingin tiap langkah seukuran satu commit; pecah pekerjaan besar bila perlu.

## Perintah

```bash
npm run dev            # dev server
npm run typecheck      # next typegen && tsc --noEmit
npm run lint           # eslint (next lint sudah tidak ada di Next 16)
npm run format         # prettier + urutan kelas Tailwind
npm run build          # build untuk host Node / Vercel
npm run build:static   # static export ke out/ (GitHub Pages dll.)
```

Sebelum menyatakan fase selesai: `typecheck`, `lint`, `build`, **dan** `build:static` harus lolos.

## Keputusan yang sudah dikunci — jangan dibuka ulang tanpa pemilik

- **Visual: mengikuti situs lama** (template Canvas demo "freelancer"), keputusan pemilik setelah redesign minimal pertama ditolak. Heebo + PT Serif, heading bold, teks gradien (`text-gradient-spectrum` / `text-gradient-horizon`), tepi gelombang (`ui/Wave`), kartu pastel (`tint-*`), bentuk dekoratif (`pop-*`). Tiru gaya dan susunannya, tapi **jangan salin aset template** (SVG/ilustrasi/foto stok); gambar ulang dengan CSS. **Satu pengecualian dari pemilik:** ikon kartu layanan memakai ikon situs lama apa adanya (`public/images/services/`), termasuk dua SVG dari demo SEO template. Semua halaman sudah dipindah ke gaya ini. Setiap warna teks tetap harus lolos kontras (`spectrum` ≥3:1, hanya untuk teks besar; `horizon` ≥4,75:1, boleh teks kecil). **Tanpa dark mode**: jangan tambah `prefers-color-scheme`, `@custom-variant dark`, token tema kedua, atau `next-themes`.
- **Tailwind v4 CSS-first.** Semua token di `@theme` dalam `src/app/globals.css`. **Jangan buat `tailwind.config.*` atau `postcss.config.*`** — Tailwind dimuat lewat loader `@tailwindcss/turbopack` di `next.config.ts`.
- **Nol library animasi/carousel/lightbox.** Jangan pasang `motion`/`framer-motion`, Embla, Swiper, `react-countup`, lightbox apa pun. Pakai IntersectionObserver + transisi CSS, CSS scroll-snap, dan native `<dialog>` (plan §6).
- **SSG murni, deploy-agnostic.** Jangan pakai `redirects`/`rewrites`/`headers`, Server Actions, cookies, atau route handler yang membaca request — semua itu merusak `build:static`. Route dinamis wajib `generateStaticParams` + `export const dynamicParams = false`.
- **`"use client"` hanya di komponen daun** (`components/ui/`, `components/layout/`). `page.tsx` dan `components/sections/` tetap Server Component.
- **Konten tinggal di `src/content/`**, tidak pernah di-hardcode di JSX. Setiap gambar adalah `ImageAsset` dengan `alt` nyata dan `width`/`height`.
- **Skill ditampilkan sebagai grup tag tanpa persentase** (keputusan pemilik, ditegaskan lagi saat restyle 11c).
- **Tanpa form kontak** — mailto, WhatsApp, dan social link saja.
- **Kata hero berputar terus tanpa tombol pause** (`ui/WordCycle`), seperti situs lama. Pemilik memilih ini dengan sadar bahwa itu tidak lolos WCAG 2.2.2; jangan tambahkan tombol lagi. Pause saat hover dan versi diam untuk reduced motion tetap dipertahankan.
- **Git dipegang pemilik.** Jangan jalankan `git init`, `commit`, `push`, atau perintah `gh` apa pun. Cukup beri tahu kapan titik commit yang enak.

## Konvensi Next 16 yang berbeda dari kebiasaan lama

- `next/image`: prop `priority` **deprecated** → pakai `preload` (atau `fetchPriority="high"`). `images.qualities` default `[75]`; nilai `quality` lain di-coerce, jadi jangan set `quality`.
- `params` di page/layout adalah **Promise**: `const { slug } = await params`. Pakai helper global `PageProps<"/works/[slug]">` / `LayoutProps<"/">` (di-generate otomatis).
- Turbopack default untuk `dev` dan `build`; tidak ada flag `--turbopack`.
- Kalau ragu soal API, baca `node_modules/next/dist/docs/` (lihat `AGENTS.md`), bukan ingatan.

## Kualitas

- TS strict + `noUncheckedIndexedAccess`. Kode tak terpakai dicek ESLint (`no-unused-vars` sebagai error), **bukan** `noUnusedLocals`/`Parameters`: aturan itu ikut memeriksa `.next/dev/types` dan membuat `typecheck` dan `build` gagal setelah `npm run dev`.
- ESLint memakai aturan recommended lengkap `jsx-a11y` di atas config Next. Jangan matikan aturan a11y untuk membungkam error — perbaiki markup-nya.
- Setiap elemen interaktif wajib punya `:focus-visible` yang terlihat dan bisa dipakai lewat keyboard. Konten harus tetap terbaca dengan JS mati dan dengan `prefers-reduced-motion: reduce`.
