# 🎲 PeluangQuest v3.0

Media pembelajaran matematika interaktif — peluang, kelas VIII, Fase D. Proyek pembelajaran MTsN 2 Kota Malang, 2026/2027. Status: kandidat rilis / uji coba.

**Alamat publikasi:** https://faizmartapura-wq.github.io/peluangquest/

## Fitur
- Empat misi: ruang sampel, eksperimen koin/dadu, peluang teoretik, Probability Adventure (300 XP).
- LKPD digital, kuis, refleksi, dan evaluasi.
- Akun murid, progres cloud, dashboard pribadi, penghargaan dan sertifikat informal.
- Dashboard guru untuk percobaan kelompok, monitoring murid, riwayat aktivitas, CSV dan pengumuman/tugas.
- Tema terang/gelap, desain responsif dan bantuan.

## Menjalankan lokal
Buka folder proyek di VS Code, jalankan index.html melalui Live Server. Gunakan konfigurasi Firebase proyek sendiri dan aturan Firestore Tahap 18 yang telah diuji. Jangan memasukkan password atau private key ke repository.

## Publikasi
Gunakan GitHub Pages dari branch yang sudah dipilih pada Settings → Pages (biasanya main, /(root)). Unggah isi folder, bukan ZIP atau folder induk. Periksa Actions dan uji kembali website online.

## Batasan
GitHub Pages bersifat publik dan statis. Firebase Rules melindungi data, bukan kerahasiaan source code. Registrasi masih terbuka, kelas belum diverifikasi, guru berwenang membaca ringkasan seluruh murid. Skor dan sertifikat dihitung di browser; log aktivitas bukan audit server. Gunakan akun simulasi sebelum ada persetujuan sekolah, kebijakan retensi, dan pengujian keamanan yang memadai. Lihat help.html.

## Teknologi
HTML, CSS, JavaScript ES Modules, Firebase Authentication, Cloud Firestore/Firestore Lite, GitHub Pages. Tidak diperlukan build lokal untuk versi ini.
