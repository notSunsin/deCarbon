# Audit visual Sawitzerland.id dan rancangan yang disediakan

## Bahan dan cara pemeriksaan

Empat tangkapan layar desktop dibandingkan dengan sebelas frame video lokal pada detik 0, 6, 12, 18, 24, 30, 36, 42, 48, 54, dan 60. OpenCV membaca 1.843 frame pada 30 fps, 1.280 × 720 piksel, sehingga durasi berdasarkan jumlah frame adalah sekitar 61,43 detik. Frame dipilih menggunakan waktu pada berkas video. Dua halaman abstrak, satu wireframe SVG, dan satu logo institusi juga diperiksa. Situs langsung tidak dapat dibuka melalui layanan penelusuran saat pemeriksaan. Bukti visual di bawah berasal dari berkas lokal pada 26 November 2026. [Situs rujukan](https://sawitzerland.id/)

| Screenshot dalam `references/screenshots/` | Ukuran | Pola yang terlihat | Adaptasi untuk DeCarbone |
|---|---:|---|---|
| `Screenshot 2026-11-26 102222.png` | 1914 × 990 | Navbar putih, panel hutan gelap dengan teks kiri, dua CTA, globe Asia Tenggara di kanan, panel angka putih di bawah kanan. Atribusi Mapbox tampak. | Hero dengan lanskap ilustratif, globe bertitik, CTA hitung dan sumber. Posisi geografi membantu orientasi. Angka kontekstual ditempatkan bersama sumber di bab data. |
| `Screenshot 2026-11-26 102230.png` | 1913 × 987 | Judul editorial, baris tombol periode dan pemutar, peta kepulauan bergradasi serta tiga callout bersambung ke wilayah. | Linimasa listrik tingkat Indonesia memakai nilai, satuan, tahun, sumber, grafik dan tabel. |
| `Screenshot 2026-11-26 102239.png` | 1915 × 985 | Kutipan serif miring, carousel foto satwa dengan panel condong dan satu panel lebar, kontrol di bawah. | Salin pola membuka satu topik untuk membandingkan listrik, perjalanan, dan pangan. Gambar, kutipan, dan konten ditulis khusus untuk DeCarbone. |
| `Screenshot 2026-11-26 102245.png` | 1915 × 987 | Grid tiga artikel dengan thumbnail, kategori, judul, dan metadata dalam kartu putih. | Kartu statis aksi iklim dengan ilustrasi lokal, sumber dan tautan bacaan. |

| Sampel video | Observasi aktual |
|---|---|
| 0 detik | Hero split dengan globe dan latar hutan. |
| 6 detik | Bagian bawah hero dan judul bagian data tampak bersama. Navbar tetap di atas. |
| 12 dan 18 detik | Peta dan kelompok callout tampil dengan pilihan rentang waktu. Nilai dan wilayah callout berbeda di antara kedua frame. |
| 24 detik | Bagian bawah peta menampilkan periode aktif, tren mini, dan legenda. |
| 30 detik | Kutipan serta panel satwa miring terlihat. Panel paling kiri sedang terbuka. |
| 36 detik | Bagian bawah kartu berita, ajakan dan footer terlihat. |
| 42, 48, dan 54 detik | Tampilan beralih ke peta gelap dengan panel lapisan di kiri dan navigasi peta terpisah. |
| 60 detik | Simbol berwarna tampak di peta dan panel legenda muncul di kanan bawah. |

Interval tersebut mengoreksi urutan perkiraan dalam prompt, khususnya posisi linimasa pada detik 24 dan carousel pada detik 30. Durasi transisi, jenis pustaka animasi, perilaku sentuh, serta breakpoint situs rujukan tidak dapat ditetapkan dari sebelas frame desktop. Detail tersebut berstatus **NOT TESTED** pada situs rujukan.

## Wireframe yang diberikan

`references/download.svg` memiliki viewBox 360 × 670. Teks dan elemen vektor menggambarkan DeCarbone dengan menu Data, Kalkulator, Aksi dan Tentang, CTA hitung, panel data Indonesia, tiga kategori, formulir, pilihan aksi dan footer. Peta pada wireframe dilabeli sebagai ilustrasi layout. File ini menjadi acuan urutan informasi dan prioritas tombol. Data statistik, hasil pengguna dan elemen grafis aplikasi memiliki sumber tersendiri.

## Hasil fase 0B

Bukti lokal cukup untuk mengadaptasi komposisi, urutan interaksi dan bentuk kartu. **VERIFIED** untuk pemeriksaan empat screenshot, sebelas frame dan wireframe SVG. Tampilan akhir dibedakan melalui lanskap garis, globe berwarna hijau, tipografi judul dan narasi aktivitas rumah tangga. Perbandingan mobile dengan situs rujukan masih menunggu bukti mobile dari situs tersebut.
