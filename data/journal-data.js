// Tambah entry baru: copy salah satu object di bawah, isi field-nya, taruh
// paling ATAS array (biar urutan terbaru dulu). Nggak perlu ubah HTML/CSS.
// tags bebas, dipake buat filter otomatis di halaman journal.
const JOURNAL_ENTRIES = [
  {
    date: "2026-08-27",
    title: "Setup GitHub Pages + Actions buat journal ini",
    tags: ["git", "meta"],
    body: `Mulai repo baru khusus buat journal belajar, misahin dari dokumentasi kerjaan.
Pilih GitHub Actions sebagai source buat GitHub Pages, bukan langsung branch —
biar ke depannya bisa nambah build step (lint, minify, dsb) tanpa ubah cara deploy.

Push pertama: 3 files, isinya masih catatan lama dari folder Linux/. Next: bikin
struktur situsnya sendiri — roadmap, method, journal.`
  },
  {
    date: "2026-08-15",
    title: "Belajar dasar filesystem hierarchy Linux",
    tags: ["linux"],
    body: `Ngulik FHS (Filesystem Hierarchy Standard) — /etc, /var, /usr, /opt — dan
kenapa strukturnya kayak gitu. Bandingin sama kebiasaan taruh config MikroTik,
ternyata mindset-nya mirip: ada tempat khusus buat config, log, dan data
persistent, dan itu penting biar automasi (nanti pas Ansible) nggak nebak-nebak.`
  },
  {
    date: "2026-08-10",
    title: "Simulasi RHCSA — permission & ACL",
    tags: ["linux", "rhcsa"],
    body: `Latihan chmod/chown/setfacl di Rocky Linux VM (Proxmox). Kesulitan awal:
mikir permission jelas beda sama role/user MikroTik. Solusi: bikin cheatsheet
sendiri, akhirnya klik pas nyoba kasus grup shared folder.`
  }
];
