# Laporan fase DeCarbone

Tanggal pelaksanaan 26 November 2026. Implementasi dan hasil di bawah merujuk pada salinan kerja yang disertakan dalam paket. Pada inventaris awal, folder masukan berisi aset dan prompt. Pengecekan berikutnya menemukan subfolder proyek lain di lokasi masukan; paket ini disimpan terpisah agar kedua versi dapat diperiksa. Folder masukan berada di luar area tulis sesi. Semua tahapan memakai milestone tanpa tenggat yang diasumsikan.

| Fase dan status | Berkas hasil | Pekerjaan, perintah atau bukti aktual | Tindak lanjut |
|---|---|---|---|
| 0A · VERIFIED | requirements.md, references/ | Daftar direktori, baca penuh workflow dengan Get-Content; render dan baca abstrak dua halaman. Atribusi enam penulis dicocokkan. | Cocokkan rubrik jika tersedia. |
| 0B · VERIFIED desktop | reference-audit.md | Empat screenshot diperiksa. OpenCV mengambil 11 sampel pada 0–60 detik dari rekaman 1.843 frame; audit mengoreksi urutan perkiraan brief. Wireframe SVG diperiksa. | Perilaku mobile dan easing rujukan belum terukur. |
| 1A · VERIFIED untuk pilihan aktif | src/data/emission-factors.json, environment-stats.json, demo.json, sources.md | Telusuri dokumen ESDM, Pokja, DESNZ dan tabel pangan OWID. Delapan faktor memiliki nilai, unit, wilayah, tahun, sumber serta basis gas. Sembilan kandidat brief ditriase. Linimasa memakai enam titik. | Perbarui proksi bila tersedia faktor lokal yang lebih representatif. |
| 1B · VERIFIED prototipe | public/assets, assets.md | Logo dikonversi ke WebP proporsional. Representasi Natural Earth disampling ke 2.946 titik. Ilustrasi lokal diperiksa. | Persetujuan publikasi lambang dan aset foto/video diserahkan kepada pemilik. |
| 2 · VERIFIED | prototype.html, design-system.md | Wireframe desktop/mobile, sitemap dan alur dari CTA ke tinjauan, hasil, simulasi. Wireframe pengguna dijadikan acuan. | Review dengan calon pengguna. |
| 3 · PROVISIONAL | src/styles/site.css, prototype-feedback.md | Terapkan desain hutan, CTA, kartu editorial dan rincian metode. Review tangkapan layar desktop dan ponsel dari render aktual. | Umpan balik pengguna belum diterima. |
| 4 · VERIFIED build | index.html, src/main.js, scripts, package.json | git init pada salinan kerja; implementasi statis tanpa dependensi npm. Node melaporkan listener lokal aktif. | Verifikasi HTTP eksternal sesudah hosting tersedia. |
| 5 · VERIFIED | src/modules/calculator.js, wizard.js, tests/calculator.test.js | npm test lulus 27/27, termasuk desimal, ekstrem, nol, okupansi, faktor hilang, pemisahan mode dan satuan. Hasil form diperiksa melalui Chrome. | Tambah kasus saat registri diperluas. |
| 6 · VERIFIED | report.js, manual-validation.md | Delapan perbandingan manual lulus. Uji produksi menghasilkan 148,25; skenario pengurangan listrik 25% menghasilkan 128,50 kg CO₂e/bulan. | Periksa ulang setiap perubahan faktor. |
| 7 · VERIFIED | scene.js, storytelling.js, CSS, assets.js | Globe Canvas, SVG fallback, navigasi linimasa, accordion keyboard, reduced motion. Globe menggambar sesuai interaksi atau resize. | Media lapangan pemilik dapat menggantikan ilustrasi. |
| 8 · VERIFIED pada Chrome | black-box.md, evidence/, scripts/browser-qa.cjs | Chrome menjalankan 30 pemeriksaan build modular dan 27 offline. Emulasi pada tiga lebar tambahan; kesalahan sumber dan globe diuji. Lab CPU/jaringan lambat dicatat. | Firefox/Edge, perangkat fisik, pembaca layar dan INP lapangan memerlukan pengujian lain. |
| 9 · VERIFIED untuk serah terima lokal | README.md, dist/, limitations.md | npm run build menghasilkan folder hosting dan HTML mandiri. HTML mandiri dibuka langsung melalui file URL dalam pengujian. Paket dilengkapi kode, referensi internal dan dokumentasi. | Review pemilik dan izin hosting sebelum publikasi. |

## Milestone

M1 mencakup inventaris, audit, registry dan wireframe. M2 mencakup demonstrasi end-to-end. M3 memvalidasi faktor terpilih, aritmetika dan batas basis gas. M4 menambahkan narasi, globe, linimasa serta simulasi. M5 siap untuk evaluasi lokal kelompok. Penerbitan publik, verifikasi izin institusi, dan penilaian dampak pada pengguna masih terbuka.

Folder evidence berisi output browser dan screenshot produk. [Detail pengujian](black-box.md) · [Cek manual](manual-validation.md) · [Batas penggunaan](limitations.md).
