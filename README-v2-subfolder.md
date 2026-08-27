# Update v2: journal dikelompokin per topik (subfolder)

Ini nyempurnain update sebelumnya (yang naruh semua `.md` numplek di satu
folder `journal/`). Sekarang strukturnya per topik:

```
journal/
  linux/
    2026-08-10.md
    2026-08-15.md
  python/
  git/
    2026-08-27.md
  networking/
    2026-08-20.md
  ci-cd/
  index.json          <- manifest, isinya PATH lengkap termasuk folder
js/journal.js           <- update: ngerti subfolder + auto-tag dari nama folder
```

Kalau lo udah sempet pasang update sebelumnya (yang flat, tanpa subfolder):
timpa aja `journal/index.json` dan `js/journal.js` dengan yang baru ini, terus
pindahin file `.md` yang udah ada ke subfolder topiknya masing-masing.

## Topik yang udah disiapin (silakan tambah/hapus sesuai kebutuhan)

`linux/`, `python/`, `git/`, `networking/`, `ci-cd/` — bebas nambah folder baru
kapan aja, misal `docker/`, `ansible/`, `cloud/`, `terraform/`, `kubernetes/`
pas roadmap lo nyampe ke situ. Nggak ada folder yang "didaftarin" di tempat
lain — bikin folder baru + taruh `.md` + daftarin di `index.json`, langsung jalan.

## Cara nambah entry baru

1. Tentuin topiknya, bikin file di folder yang sesuai:
   `journal/docker/2026-09-01.md`

2. Isi:
   ```markdown
   ---
   title: Judul singkat
   tags: compose, homelab
   ---

   Isi catatan.
   ```
   (Nggak perlu nulis nama topik di `tags` — folder-nya otomatis jadi tag juga.
   `tags:` di frontmatter itu buat tag TAMBAHAN yang lebih spesifik.)

3. Daftarin PATH LENGKAP-nya (termasuk nama folder) di `journal/index.json`:
   ```json
   [
     "docker/2026-09-01.md",
     "git/2026-08-27.md",
     "networking/2026-08-20.md",
     "linux/2026-08-15.md",
     "linux/2026-08-10.md"
   ]
   ```

4. `git add . && git commit -m "journal(docker): 1 Sept" && git push origin main`

## Kenapa masih perlu index.json manual

Sama kayak sebelumnya — GitHub Pages static hosting, browser nggak bisa
`ls` folder dari JavaScript. Manifest ini satu-satunya bagian manual.
Kalau ke depan kerasa ribet/gampang lupa, bisa kita bikinin GitHub Actions
step tambahan yang auto-generate `index.json` dari isi folder `journal/`
tiap kali push — bilang aja kalau mau ke situ.
