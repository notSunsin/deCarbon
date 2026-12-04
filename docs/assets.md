# Manifest aset DeCarbone

Inventaris pada 26 November 2026. Ukuran berkas adalah byte di disk sebelum kompresi HTTP.

| Aset | Asal dan pengolahan | Peran dalam paket |
|---|---|---|
| `references/abstrakPariotisme_kelompok5.pdf` | Dokumen kelompok, 2 halaman. | Acuan akademik dan atribusi internal. Berkas memuat kontak pribadi. |
| `references/screenshots/` dan `references/2026-11-26 10-23-24.mp4` | Empat PNG desktop dan rekaman Sawitzerland dari pemilik proyek. Hak publikasi aset situs rujukan belum diketahui. | Bahan audit lokal, di luar build web. |
| `references/download.svg` | Wireframe DeCarbone yang diberikan, 8.990 byte, viewBox 360 × 670. | Rujukan tata letak internal. |
| `references/Prompt_Workflow_DeCarbone_V3.md` | Brief dari pemilik proyek. | Persyaratan internal. |
| `references/Logo-Untag.jpg` → `public/assets/branding/logo-untag.webp` | Logo institusi dari pengguna. Sumber berukuran 2832 × 2865 px. Turunan 277 × 280 px, 23.640 byte. Ukuran diperkecil secara proporsional. Konversi ke sRGB, lalu kompresi WebP. | Identitas universitas di bagian Tentang. Penggunaan akademik di prototipe sesuai instruksi. Izin publikasi umum perlu dikonfirmasi pemilik. |
| `public/assets/branding/mark.svg` | Tanda daun dan jalur urat, digambar untuk prototipe, viewBox 48 × 48. | Favicon dan identitas sementara produk. |
| `public/assets/images/landscape.svg` | Ilustrasi orisinal lapisan perbukitan, pepohonan dan teras sawah, viewBox 1440 × 440, 31.933 byte. | Latar hero lokal hingga materi lingkungan tersedia. |
| `public/assets/images/electricity.svg` | Ilustrasi orisinal rumah dengan panel surya dan kabel jaringan, 15.985 byte. | Thumbnail listrik. Gambar membantu mengenali kategori. |
| `public/assets/images/transport.svg` | Ilustrasi orisinal bus kota di antara gedung, 15.571 byte. | Thumbnail transportasi. |
| `public/assets/images/food.svg` | Ilustrasi orisinal semangkuk nasi dan bulir padi, 20.161 byte. | Thumbnail pangan. |
| `public/assets/images/world-dots.json`, `earth.svg` | Daratan Natural Earth 1:110 juta dari distribusi world-atlas v2. Dikonstruksi ulang dari TopoJSON, disampling menjadi 2.946 titik darat, kemudian diproyeksikan pada bola. SVG lokal menjadi alternatif Canvas. | Orientasi geografis dalam hero. Titik merupakan sampel daratan, bukan observasi lingkungan. |
| Tipografi | Font sistem dan fallback lokal. | Tidak ada berkas font eksternal yang perlu didistribusikan bersama aset yang diaudit. |

Ketiga thumbnail memiliki viewBox 480 × 280. Ilustrasi diterbitkan sebagai bagian dari proyek. Belum ada lisensi terbuka ditetapkan pemilik untuk aset orisinal ini. Setiap foto/video tambahan memerlukan pencatatan pencipta, asal, lisensi/izin dan atribusi sebelum dimasukkan ke build.

**Kredit geometri** — Made with Natural Earth. Natural Earth menempatkan data raster dan vektornya di domain publik. World Atlas mendistribusikan konversi TopoJSON dan repositorinya mencantumkan lisensi ISC. Visual globe di DeCarbone dirender secara lokal. [Ketentuan Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) · [Dokumentasi World Atlas](https://github.com/topojson/world-atlas) · [Berkas daratan](https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json)

**Hasil fase 1B** — VERIFIED untuk keberadaan, ukuran dan identifikasi aset yang tercantum. File SVG dibuka sebagai XML untuk memeriksa viewBox dan isi. Logo diperiksa secara visual terhadap sumber. PROVISIONAL untuk izin rilis publik lambang universitas.
