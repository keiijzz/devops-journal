# devops-journal

Journal belajar DevOps/Cloud — roadmap ala traceroute + log harian.
Pure HTML/CSS/JS, no build step, di-deploy otomatis ke GitHub Pages lewat
GitHub Actions.

## Struktur

```
index.html          -> home
roadmap.html         -> traceroute roadmap (interaktif, progress di localStorage)
method.html          -> metode belajar
journal.html          -> log harian (searchable + filter tag)
css/style.css         -> semua styling
js/main.js             -> nav active state
js/roadmap.js          -> logic roadmap
js/journal.js           -> logic journal (search/filter/expand)
data/roadmap-data.js    -> EDIT DI SINI buat update roadmap
data/journal-data.js    -> EDIT DI SINI buat nambah entry journal
.github/workflows/static.yml -> workflow deploy ke Pages
```

## Nambah entry journal baru

Buka `data/journal-data.js`, copy salah satu object di array `JOURNAL_ENTRIES`,
taruh di PALING ATAS (urutan terbaru dulu), isi:

```js
{
  date: "2026-08-28",           // format YYYY-MM-DD
  title: "Judul singkat sesi belajar hari ini",
  tags: ["linux", "python"],     // bebas, otomatis jadi filter chip
  body: `Isi catatan lengkap. Bisa multi-paragraf,
tinggal enter buat baris baru.`
}
```

Commit & push ke `main` — site otomatis ke-build ulang & deploy.

## Update roadmap

Buka `data/roadmap-data.js`, tiap hop punya `status`: `"done"`, `"active"`,
atau `"pending"`. Checklist item (`items`) yang dicentang user kesimpen di
browser (localStorage), bukan di file ini — jadi progress checklist itu
device-specific, tapi status hop besar tetep dikontrol dari sini.

## Deploy (sekali di awal)

1. Push seluruh isi folder ini ke root repo `devops-journal` di branch `main`.
2. Buka repo → **Settings → Pages**.
3. Di **Build and deployment → Source**, pastikan **GitHub Actions** kepilih
   (bukan "Deploy from a branch").
4. Karena repo ini udah punya `.github/workflows/static.yml`, GitHub bakal
   otomatis detect & jalanin workflow itu tiap ada push ke `main` — nggak
   perlu klik "Configure" di card manapun lagi.
5. Cek tab **Actions** buat liat progress build. Kalau sukses (centang
   hijau), site live di `https://<username>.github.io/devops-journal/`.

## Local preview

Nggak butuh Node/build tool apapun. Cukup buka `index.html` langsung di
browser, atau serve simple biar path relatif aman:

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```
