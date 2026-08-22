# Fase 0 — Linux Ops Mastery: Kurikulum Lengkap (52 LAB DAY)

> Aturan: buka day baru HANYA setelah checkpoint day sebelumnya lulus DAN kamu bilang "LANJUT".
> Format tiap hari: **Skenario → Command yang dikuasai → Lab → Checkpoint**.
> Detail lab step-by-step di-delivey live saat kamu bilang "MULAI DAY X".

---

## BLOK A — Fondasi Terminal & Navigasi

### Day 1 — Shell, Help System & Shortcut
**Command:** `man` (-k/apropos), `info`, `--help`, `whatis`, `type`, `which`, `whereis`, `alias`/`unalias`, `history` (!!!, !n, !$, Ctrl+R), Tab completion, shortcut `Ctrl+C/Z/D/L/A/E/U/K/W/R/T`, `clear`, `exit`
**Lab:** bedah satu command asing pake man page sampai bisa dipakai tanpa Googling.
**Checkpoint:** apa beda `type`, `which`, `whereis`? Cara recall command panjang dari history?

### Day 2 — Navigasi & Struktur Filesystem (FHS)
**Command:** `pwd`, `ls` (-l -a -h -R -t -S -d -i), `cd` (~, -, .., absolute vs relative), `tree`
**Konsep:** untuk apa `/etc` `/var` `/home` `/root` `/proc` `/sys` `/tmp` `/opt` `/usr` `/dev` `/run`
**Checkpoint:** decode output `ls -l` baris-per-baris; di mana log & config disimpan?

### Day 3 — Operasi File & Direktori
**Command:** `touch`, `mkdir` (-p -v), `cp` (-r -i -v -a -u), `mv` (-i -v -n), `rm` (-r -f — bahaya!), `rmdir`, `basename`, `dirname`
**Konsep:** wildcard `* ? [] [!]`, brace expansion `{a,b}`
**Checkpoint:** kenapa `rm -rf /` fatal dan kenapa `rm -i` ada? Copy vs move vs archive (`cp -a`)?

### Day 4 — Link, Inode & Ukuran Disk
**Command:** `ln` (hard vs symlink), `readlink`, `realpath`, `ls -li`, `du` (-sh --max-depth), `df` (-h -i)
**Checkpoint:** kapan symlink mati (dangling)? Beda hard link vs symbolic?

### Day 5 — Mencari File: find & xargs
**Command:** `find` (-name -iname -type -size -mtime -user -perm, `-exec {} \;`, `-ok`, `-delete`), `xargs` intro, `locate`/`updatedb`
**Lab:** cari semua file >100MB yang diubah 7 hari terakhir, hapus via find.
**Checkpoint:** kenapa `find | xargs rm` lebih aman dari `rm $(find)`?

---

## BLOK B — Membaca File & Editor

### Day 6 — Membaca File
**Command:** `cat` (-n -A), `tac`, `nl`, `rev`, `head` (-n -c), `tail` (-n -f ← live log!), `wc` (-l -w -c)
**Checkpoint:** cara pantau file log yang terus bertambah real-time?

### Day 7 — less & Pager Internal
**Command:** `less` (navigasi internal: `/search`, `n N G g v F q`), `zless`, `zcat`
**Lab:** baca log 500MB tanpa load ke RAM.
**Checkpoint:** kenapa less aman untuk file raksasa tapi cat tidak?

### Day 8 — nano Lanjutan
**Command:** cut/paste block (^K/^U/M-6), search `M-W`, jump `M-\ M-/`, `-l` line number, `.nanorc`
**Checkpoint:** edit config file cepat tanpa keluar editor.

### Day 9 — vim (sampai Lancar)
**Materi:** modes; gerak h/j/k/l/w/b/e/0/$/^/gg/G; insert i/a/o/O; hapus dd/dw/d$/diw; yank yy/p/P; undo u/Ctrl+r; replace r/x/cw; search /?n N; substitusi :%s/old/new/g; visual v/V/Ctrl+v; save :w/:q/:q!/:x
**Wajib:** selesaikan `vimtutor`.
**Checkpoint:** buka file, ubah 3 baris, cari-ganti 1 kata, simpan — semuanya keyboard-only.

---

## BLOK C — Redirection & Pipes

### Day 10 — Stream: stdin, stdout, stderr
**Command:** `>` `>>` `<` `<<`, pipe `|`, `2>` `&>` `2>&1`, `/dev/null`, `tee` (-a)
**Lab:** pisahkan output sukses dan error sebuah command ke 2 file berbeda.
**Checkpoint:** arti `cmd > out.log 2>&1`; kenapa urutan `2>&1` penting?

---

## BLOK D — Permission, User & Group

### Day 11 — Anatomy Permission rwx
**Materi:** decode `ls -l` (tipe + rwx user/group/other), `chmod` symbolic (u+x g-w o=r) & octal (755/644), `umask`
**Checkpoint:** arti 640? Kenapa default file 644 bukan 666?

### Day 12 — Ownership & Special Bits
**Command:** `chown` (-R), `chgrp`
**Konsep:** SUID/SGID/sticky bit — kasus nyata: binary `passwd`, folder `/tmp`
**Checkpoint:** kenapa user biasa bisa ganti password sendiri padahal /etc/shadow root-only?

### Day 13 — Manajemen User & Group
**Command:** `id`, `whoami`, `groups`, `who`, `w`, `last`, `lastlog`, `useradd`/`adduser`, `usermod` (-aG!), `userdel` (-r), `passwd`, `chage`, `groupadd/mod/del`, `gpasswd`
**Konsep:** anatomi `/etc/passwd`, `/etc/shadow`, `/etc/group`
**Checkpoint:** tambah user ke group TANPA hapus group lain (jebakan klasik `usermod`)?

### Day 14 — sudo & ACL
**Command:** `su`, `sudo` (-i -s -u), `visudo`, `/etc/sudoers.d/`, `getfacl`/`setfacl`
**Checkpoint:** beda `su -` vs `sudo -i` vs `sudo -s`? Kapan ACL dibutuhkan di atas permission biasa?

---

## BLOK E — Proses & Job Control

### Day 15 — Melihat Proses
**Command:** `ps aux`, `ps -ef`, `ps -eo custom`, load average, `top` interaktif (sort, kill), `htop`
**Checkpoint:** baca load average 2.50 di mesin 4-core — normal atau bahaya? Cari proses pemakan RAM tertinggi.

### Day 16 — Signal & Kill
**Konsep:** signal TERM(15)/KILL(9)/HUP(1)/STOP/CONT/INT(2) — kenapa KILL -9 itu last resort!
**Command:** `kill`, `killall`, `pkill` (-u), `pgrep`, `pidof`
**Checkpoint:** apa yang hilang saat proses di-KILL -9 (yang tidak terjadi saat TERM)?

### Day 17 — Background Job & Priority
**Command:** `jobs`, `fg`, `bg`, `&`, `Ctrl+Z`, `nohup`, `disown`, `nice`, `renice`
**Lab:** jalankan proses lama, logout, pastikan tetap jalan.
**Checkpoint:** kenapa proses mati saat SSH disconnect tanpa nohup?

### Day 18 — Hardware Info, /proc & Open Files
**Command:** `uptime`, `free` (-h), `lscpu`, `lspci`, `lsusb`, `dmidecode` (awareness), peek `/proc/cpuinfo` `/proc/meminfo` `/proc/<pid>/`, `lsof` (-i! -p! -u!)
**Checkpoint:** siapa yang memegang port 8080? Jawab pakai 2 cara berbeda.

---

## BLOK F — systemd, Service & Logging ← area paling kritis DevOps

### Day 19 — systemctl Lengkap
**Command:** status/start/stop/restart/reload/reload-or-restart/enable/disable/--now/mask/unmask/is-active/is-enabled/list-units/list-unit-files/cat/show/edit + `daemon-reload`
**Checkpoint:** beda restart vs reload? enable vs start? Kenapa unit baru tak terbaca sebelum daemon-reload?

### Day 20 — Bikin Service Sendiri (LAB BESAR)
**Materi:** anatomi unit file `[Unit] [Service] [Install]`, `Type=`, `ExecStart=`, `Restart=`, `WantedBy=`
**Lab:** bikin service systemd untuk script Python sederhana, auto-restart saat crash.
**Checkpoint:** service lo crash 3× — bagaimana sistem bereaksi sesuai konfigurasi Restart?

### Day 21 — journalctl
**Command:** `journalctl` (-u, -f, -xe, -p err, --since/--until, -b, --disk-usage, --vacuum-size), `dmesg`, `logger`
**Lab:** rekonstruksi timeline kejadian: kapan service down, error apa, kapan recovery.
**Checkpoint:** tampilkan log service X hanya kemarin jam kerja, priority error ke atas.

### Day 22 — Log Konvensional & Rotasi
**Konsep:** `/var/log/messages|secure|cron|dnf.log` (+auth.log Debian); syslog flow; `logrotate` awareness
**Checkpoint:** log security event login gagal ada di file mana (Fedora vs Ubuntu)?

---

## BLOK G — Package Management

### Day 23 — dnf & rpm (Fedora Native)
**Command:** `dnf` install/remove/update/search/info/provides/history/list/config-manager; `rpm` -qa/-qi/-ql/-qf/-V
**Checkpoint:** file asing ada di sistem — cari paket pemiliknya? Rollback update kemarin via history?

### Day 24 — Repository & Dunia Debian
**Konsep:** file .repo, EPEL, RPM Fusion; awareness Debian: `apt` update/install/remove/purge/search/show/list; `dpkg` -l/-L/-S
**Checkpoint:** beda apt remove vs purge; kenapa harus apt update sebelum install?

### Day 25 — Flatpak/Snap & Build dari Source (awareness)
**Konsep:** flatpak/snap sandboxing; siklus `./configure && make && make install`
**Lab:** compile 1 tool kecil dari GitHub tarball.

---

## BLOK H — Text Processing / Data Wrangling ← senjata utama DevOps

### Day 26 — grep & Regex
**Command:** `grep` (-r -i -v -n -c -w -E -A/-B/-C -o), regex dasar `^ $ . * [] [^]`, extended `+ ? | ()`
**Checkpoint:** temukan semua baris ERROR kecuali dari modul healthcheck, beserta 2 baris konteksnya.

### Day 27 — sort, uniq, cut
**Command:** `sort` (-n -r -u -k -t -h), `uniq` (-c -d), `cut` (-d -f -c)
**Checkpoint:** top-10 IP paling sering muncul di access.log dalam satu pipeline.

### Day 28 — tr, paste, join, comm, column, diff
**Command:** `tr` (-d -s, translate a-z), `paste`, `join`, `comm` (-12), `diff` (-u), `cmp`, `column -t`
**Lab:** bandingkan daftar package dua server, isolir yang cuma ada di salah satu.

### Day 29 — sed (Stream Editor)
**Command:** substitusi s/old/new/g, flag -i (dan -i.bak!), -n+p, delete d, address range, backreference \1
**Checkpoint:** ganti IP lama→baru di 20 config file sekaligus, dengan backup otomatis.

### Day 30 — awk (Mini Bahasa Pemrograman)
**Materi:** pattern{action}, field $0-$NF, NR/NF/FS/OFS, BEGIN/END block, statistik: sum/count/max/min/avg
**Checkpoint:** total transfer bytes per user dari log, rata-rata response time per endpoint.

### Day 31 — xargs Lanjut & Integrity Check
**Command:** `xargs` (-I{}, -n, -P parallel!), `md5sum`, `sha256sum`
**Checkpoint:** verifikasi integritas 1000 file hasil copy ke disk eksternal.

### Day 32 — LAB FINAL DATA WRANGLING
**Lab:** file access.log 100.000+ baris → jawab: unique visitor, request per jam (histogram),
top-10 URL, distribusi status code, bandwidth per IP — SEMUA one-liner, tanpa Excel/Python.
**Ini upgrade dari "LAB DAY 3" versi lama.**

---

## BLOK I — Jaringan & SSH ← modal MikroTik lo dicairin di sini

### Day 33 — ip Command Suite
**Command:** `ip addr`, `ip link` (up/down), `ip route`, `ip neigh`; legacy `ifconfig`/`netstat`/`route` (awareness)
**Checkpoint:** translate: ip addr = ? , ip route = ? dalam istilah MikroTik.

### Day 34 — Diagnosa Konektivitas & Port
**Command:** `ss` (-tulpn!), `ping` (-c -i), `traceroute`, `tracepath`, `mtr`, `nc` (banner grab, port test)
**Checkpoint:** service jalan tapi tak reachable — langkah diagnosa berurutanmu?

### Day 35 — DNS Tools
**Command:** `dig` (@server, +short, A/MX/TXT/PTR/CNAME), `nslookup`, `host`, `resolvectl`; file `/etc/resolv.conf`, `/etc/hosts`, `/etc/nsswitch.conf`
**Lab:** trace domain dari root server sampai authoritative, bandingkan jawaban resolver publik vs lokal.
**Checkpoint:** urutan resolusi: hosts → dns? Siapa yang menentukan?

### Day 36 — HTTP Client: curl & wget
**Command:** `curl` (-O -I -L -H -X POST -d, `-o /dev/null -w` timing), `wget` (-c resume)
**Lab:** ukur latency + TTFB sebuah API, test endpoint POST dengan JSON body.
**Checkpoint:** beda `-I` vs `-X HEAD`; kenapa timing breakdown penting untuk debugging?

### Day 37 — Firewall & Network Config
**Command:** `nmcli`, `nmtui`, `hostnamectl`; `firewall-cmd` (--list-all, --add-service/port --permanent --reload, zones)
**Awareness:** iptables/nftables chain concept
**Checkpoint:** buka port 8443 permanent di firewalld — langkah lengkapnya? Translate ke filter rules MikroTik.

### Day 38 — tcpdump + SSH Deep Dive
**Command:** `tcpdump` (-i any, port filter, -nn, -c, -w file.pcap), `tshark` awareness
**SSH:** `ssh-keygen` (ed25519!), `ssh-copy-id`, `~/.ssh/config` (host alias), agent forwarding, `scp`, `rsync` (-avzP -n dry-run --delete --exclude)
**Lab:** setup passwordless SSH ke VM + alias config + transfer folder via rsync.
**Checkpoint:** kenapa rsync lebih efisien dari scp untuk sync ulang? Apa fungsi `-n`?

---

## BLOK J — Storage, Arsip & Backup

### Day 39 — Arsip & Kompresi
**Command:** `tar` czf/xzvf/tzvf, `gzip`/`gunzip`/`zcat`, `bzip2`, `xz`, `zstd`, `zip`/`unzip`
**Checkpoint:** kompres folder dengan progress + verifikasi isi sebelum extract. Beda c/z/x/j/J flag?

### Day 40 — rsync & Strategi Backup
**Lab:** backup inkremental harian homelab → disk kedua, dengan retention 7 hari.
**Checkpoint:** simulasi restore! Backup yang belum pernah direstore belum bisa disebut backup.

### Day 41 — Partition, Format & Mount
**Command:** `fdisk`/`gdisk`/`parted`, `mkfs.ext4`/`mkfs.xfs`, `mount`/`umount`, **fstab anatomy** (device/UUID/type/options/dump/pass), `findmnt`, `blkid`, `swapon`/`swapoff`
**Checkpoint:** tambah disk baru permanen via fstab — dan kenapa UUID lebih aman dari /dev/sdX?

### Day 42 — LVM Dasar
**Command:** `pvcreate`, `vgcreate`, `lvcreate`, `pvs/vgs/lvs`, `lvextend` + `resize2fs`/`xfs_growfs`
**Lab:** extend filesystem yang penuh tanpa downtime — skill interview favorit!
**Checkpoint:** alur PV→VG→LV; kenapa LVM memungkinkan grow online?

### Day 43 — Filesystem Check & dd (awareness)
**Command:** `fsck`, `xfs_repair`, `dd` (bahaya! disk image/clone), `sync`
**Checkpoint:** kapan fsck boleh jalan? Satu karakter salah di dd apa akibatnya?

---

## BLOK K — Bash Scripting

### Day 44 — Script Dasar
**Materi:** shebang, variabel & quoting ('' vs ""), argumen `$1 $# $@ $?`, `read`, `echo` vs `printf`, chmod +x
**Checkpoint:** script sapaan personal dengan validasi argumen wajib.

### Day 45 — Kondisional & Test Operator
**Materi:** if/elif/else, `[ ]` vs `[[ ]]`, operator `-eq -ne -lt -gt`, `=`/`!=`, `-f -d -e -r -w -x -z -n`, `&&` `||` short-circuit
**Checkpoint:** script deteksi: file ada? service jalan? disk >80%?

### Day 46 — Loop
**Materi:** for (list/file/range), while read line, until, break/continue, seq
**Checkpoint:** loop 100 host ping paralel-ish, catat hasil ke file.

### Day 47 — case, Function & Robustness
**Materi:** case statement, function + local variable, exit codes custom, `set -euo pipefail`
**Checkpoint:** refactor script Day 46 jadi modular dengan exit code benar per skenario.

### Day 48 — getopts, trap & Debugging
**Materi:** getopts parsing (-v -h -f FILE), trap cleanup on exit, `bash -x` debug, `shellcheck` (WAJIB install!)
**Checkpoint:** lolos shellcheck tanpa warning = gate lulus.

### Day 49 — Penjadwalan: cron & systemd timer
**Command:** `crontab` (-e -l), sintaks 5-field, @reboot/@daily; systemd timer (OnCalendar, Persistent=true); `at` awareness
**Checkpoint:** schedule script harian 02:30 + pastikan jalan walau server sempat mati (timer!).

### Day 50 — PROJECT: Automation Toolkit
**Lab:** gabungkan semuanya — script backup DB/file + rotasi + laporan email/log + cron,
dilengkapi README + shellcheck clean. **Ini artefak portfolio pertamamu.**

---

## BLOK L — Environment & Final Exam

### Day 51 — Environment Variable & Shell Config
**Command:** `env`, `export`, `$PATH`, `.bashrc` vs `.bash_profile` vs `.profile`, `source`, `set`/`unset`
**Checkpoint:** tambah script sendiri ke PATH global; jelaskan kenapa command baru tak dikenali setelah edit PATH.

### Day 52 — FINAL EXAM: Break-Fix Marathon
**Lab:** mentor merusak VM lu di beberapa titik (service mati, permission salah, disk penuh,
port bentrok, DNS rusak). Target: pulihkan semua ≤ 45 menit dengan dokumentasi langkah.
**Lulus ini = Fase 0 selesai. Fase 1 (Git+Python) dibuka.**

---

## Ringkasan Timeline

| Blok | Day | Tema |
|---|---|---|
| A | 1–5 | Terminal, navigasi, file ops |
| B | 6–9 | Membaca file, nano, vim |
| C | 10 | Redirection & pipes |
| D | 11–14 | Permission, user/group, sudo, ACL |
| E | 15–18 | Proses, signal, job control |
| F | 19–22 | systemd, custom service, journalctl |
| G | 23–25 | Package management |
| H | 26–32 | Text processing + lab analisis log |
| I | 33–38 | Jaringan, firewall, SSH |
| J | 39–43 | Arsip, backup, disk/LVM |
| K | 44–50 | Bash scripting + project |
| L | 51–52 | Environment + final exam |

**Ritme realistis: 10–14 minggu. Gate-nya di tangan kamu.**
