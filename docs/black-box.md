# Pengujian aplikasi · 26 November 2026

Node 24.21.0 mengeksekusi 27 unit test. Chrome headless 158.0.8127.37 menjalankan 30 pemeriksaan pada build modular dan 27 pada HTML offline. Keseluruhan pemeriksaan tersebut lulus. Tiga pengujian khusus respons HTTP yang gagal hanya dijalankan pada build modular. [Log build modular](evidence/results-Chrome-dist.json) · [Log offline](evidence/results-Chrome-offline.json)

| ID | Input atau tindakan | Ekspektasi | Aktual | Status |
|---|---|---|---|---|
| B01 | Buka beranda desktop; periksa CTA dan pohon aksesibilitas | Navigasi Utama dikenali, CTA langsung ke kalkulator | Landmark ditemukan dan target #kalkulator | PASS |
| B02 | Linimasa awal → sebelumnya → putar dan jeda | 2025 → 2024 → 2025 | Tahun cocok pada tiga langkah | PASS |
| B03 | Klik panel berikutnya dan tekan panah kanan | Transportasi lalu Pangan aktif | Kedua label cocok | PASS |
| B04 | Putar globe | Gambar Canvas berubah | Piksel sebelum/sesudah berbeda | PASS |
| B05 | Lanjut dengan pemakaian kosong | Tetap pada langkah dan beri pesan | Pesan isian wajib muncul | PASS |
| B06 | DEMO 100 kWh, 200 penumpang-km, 10 kg | Tinjauan tiga kategori; hasil 120,00 | 3 kategori, 120,00 kg CO₂e/bulan | PASS |
| B07 | Kurangi 25% listrik DEMO | Total 100,00 | 100,00 pada simulasi | PASS |
| B08 | Kembali dari pangan dan hitung ulang | Jarak 200 dan listrik 100 tersimpan | Kedua nilai cocok | PASS |
| B09 | Isian produksi pada validasi manual | Total 148,25 dan skenario 128,50 | Teks laporan sesuai keduanya | PASS |
| B10 | Ganti faktor nasional ke Jamali | Subtotal regional dan lainnya terpisah | 87,00 kg CO₂ dan 69,25 kg CO₂e | PASS |
| B11 | Reset lalu lewati semua kategori | Isian kosong lalu laporan 0,00 | Nilai kosong setelah reset; nol sesudah tiga pilihan eksplisit | PASS |
| B12 | Lebar 320, 390, 768, 1440 px | Tidak ada luapan halaman horizontal | scrollWidth ≤ innerWidth pada keempat lebar | PASS |
| B13 | Buka menu ponsel lalu pilih Data | Menu membuka dan menutup | aria-expanded true lalu false | PASS |
| B14 | Aktifkan preferensi reduced motion | Scroll menggunakan auto | Nilai CSS dan media query sesuai | PASS |
| B15 | Registry produksi merespons 404 | Faktor produksi ditolak; DEMO tersedia | Pesan faktor muncul, demo-electric dapat dipilih | PASS |
| B16 | Data titik globe merespons 404 | Gambar SVG tetap tampil | Canvas tersembunyi, fallback terlihat | PASS |
| B17 | Periksa exception selama rangkaian uji | Tidak ada exception JavaScript yang tidak ditangani | Daftar exception kosong di kedua format | PASS |

[Beranda desktop](evidence/desktop.png) · [Beranda ponsel 390 px](evidence/mobile.png). Pemeriksaan nol pada B11 menghasilkan angka tanpa basis gas tertentu karena pengguna melewati seluruh kategori.

## Performa dan batas pengukuran

| Lingkungan | LCP awal | Jumlah pergeseran layout awal | DOMContentLoaded |
|---|---:|---:|---:|
| Desktop 1440 px, build modular, respons lokal melalui pipe | 268 ms | 0,01794 | 231,6 ms |
| Desktop 1440 px, file HTML mandiri | 224 ms | 0,01794 | 223,5 ms |
| Emulasi 390 px, CPU 4× lebih lambat, 150 ms latensi per permintaan, laju kirim gabungan 200 kB/detik | 992 ms | 0,02954 | 1.403,1 ms |

Baris terakhir mencakup 20 sumber daya dengan 204.972 byte selama observasi. Formulir dapat digunakan. Pengukuran menggunakan PerformanceObserver pada masing-masing satu navigasi. Pergeseran dihitung sebelum interaksi. Waktu lab berhubungan dengan konfigurasi dan mesin ini. Target LCP ≤2,5 detik dan CLS ≤0,1 perlu diuji lagi pada hosting dan perangkat nyata. INP persentil ke-75 lapangan **NOT TESTED**.

Build modular berisi 228.612 byte sebelum kompresi HTTP, di luar salinan HTML offline 389.643 byte. Referensi asli tidak ikut dalam build. Situs tidak mengunduh library grafis atau font eksternal. Pemeriksaan EdgeCore gagal memulai sesi. Firefox, VoiceOver/NVDA dan ponsel fisik **NOT TESTED**. Tombol berlabel, landmark, fokus dan alternatif tabel dapat diperiksa kembali bersama pengguna.
