# Update: journal sekarang pake file .md (bukan array JS)

## File yang berubah/baru dari update ini

```
journal/                -> folder baru, isi file .md per entry
journal/index.json       -> manifest, WAJIB diupdate tiap nambah entry
journal.html              -> nambah <script> marked.js (CDN, buat render markdown)
js/journal.js               -> ganti total: sekarang fetch + parse .md, bukan baca array
css/style.css                 -> nambah style buat hasil render markdown (di bagian bawah file)
```

`data/journal-data.js` UDAH NGGAK DIPAKE lagi — boleh dihapus dari repo lo,
atau dibiarin aja (nggak ke-load, nggak ngaruh) kalau males bersihin.

## Cara nambah entry harian

1. Bikin file baru di `journal/`, nama filenya = tanggal:
   `journal/2026-08-28.md`

2. Isi filenya, format:

   ```markdown
   ---
   title: Judul singkat hari ini
   tags: linux, python
   ---

   Isi catatan lo di sini, bebas pake markdown biasa:
   - bullet list
   - **bold**, `inline code`
   - blok kode:

   ```bash
   git status
   ```
   ```

3. Buka `journal/index.json`, tambahin nama file itu ke paling atas array:

   ```json
   [
     "2026-08-28.md",
     "2026-08-27.md",
     "2026-08-15.md",
     "2026-08-10.md"
   ]
   ```

   (Urutan di index.json nggak wajib urut tanggal — script bakal sort ulang
   otomatis berdasarkan nama file/tanggal. Tapi enak dibaca kalau tetep urut.)

4. `git add . && git commit -m "journal: 28 Agustus" && git push origin main`

## Kenapa butuh index.json

GitHub Pages itu static hosting — browser nggak bisa "lihat isi folder"
kayak `ls journal/` dari JavaScript. Makanya butuh 1 file manifest yang
daftarin nama file apa aja yang ada. Ini satu-satunya bagian yang masih
manual; kalau lo lupa tambahin nama file ke `index.json`, entry barunya
nggak bakal muncul walau file `.md`-nya udah ke-push.

## Testing di lokal

`fetch()` ke file lokal itu diblokir browser kalau lo buka `index.html`
langsung via double-click (`file://`). Harus di-serve:

```bash
python3 -m http.server 8000
# buka http://localhost:8000/journal.html
```

Atau langsung cek di versi live GitHub Pages abis push.
