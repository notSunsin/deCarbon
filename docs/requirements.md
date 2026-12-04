# Kebutuhan DeCarbone

## Dasar penelitian

Kelompok 5 Patriotisme mengembangkan kalkulator bagi orang yang ingin memahami jejak dari aktivitas harian, terutama generasi muda. Abstrak menetapkan tiga masukan, yaitu pemakaian listrik, jenis dan jarak transportasi, serta kebiasaan konsumsi. Hasil yang diharapkan berupa estimasi dan saran yang dapat dicoba. Penulis mengusulkan prototyping, uji kotak hitam, dan pembandingan hitungan aplikasi dengan hitungan manual. Pengaruh aplikasi terhadap kesadaran lingkungan masih merupakan tujuan penelitian.

**Penulis berdasarkan halaman 1** — Aurelia Nazwa, Kinanti Prita, Ahmad Zendi Hidayat, Juan Prawira. N. R, M. Rizky, dan Dhimas Valentino. Afiliasi tertulis mencantumkan Teknik Informatika dan Hukum, Universitas 17 Agustus 1945 Surabaya. Urutan dan bentuk nama dipertahankan. Alamat kontak pribadi dalam dokumen berada di luar konten situs.

**Bahan yang dibaca** — [Abstrak Indonesia dan Inggris, halaman 1–2](../references/abstrakPariotisme_kelompok5.pdf) dan [workflow V3, bagian 0–16](../references/Prompt_Workflow_DeCarbone_V3.md). Judul penelitian adalah *Patriotisme terhadap Alam di Era Digital: Rancang Bangun Kalkulator Jejak Karbon Pribadi Berbasis Web untuk Meningkatkan Kesadaran Lingkungan*.

## Penerjemahan ke produk

| Kebutuhan | Keputusan desain | Cara mengecek |
|---|---|---|
| Akses langsung dan sederhana | CTA di navigasi dan hero menuju kalkulator. Formulir berjalan dengan HTML, CSS, dan JavaScript di browser. | Ikuti CTA di desktop dan mobile sampai ringkasan. |
| Listrik | Masukan kWh per bulan. Pengguna memilih kWh pribadi atau pembagian merata kWh rumah tangga per penghuni. | Nilai pribadi tidak dibagi lagi. Jumlah penghuni wajib positif pada alokasi rumah tangga. |
| Transportasi | Satu atau lebih perjalanan, jarak satu arah dan frekuensi. Satuan sumber menentukan pembagian okupansi. | Uji faktor per kendaraan-km dan per penumpang-km secara terpisah. |
| Konsumsi | Ruang lingkup awal pangan dengan masukan kg produk per bulan. | Periksa unit massa produk, geografi, tahun dan batas proses. |
| Transparansi ilmiah | Faktor riil dan data sintetis terpisah. Pengguna memperoleh sumber, satuan serta batas cakupan. | Uji faktor kosong dan perbedaan basis CO₂/CO₂e. |
| Rekomendasi praktis | Ringkasan menurut kategori, kategori penyumbang terbesar, dan simulasi perubahan kebiasaan. | Bandingkan keadaan awal dan skenario dengan masukan terukur. |
| Edukasi | Atlas visual, linimasa angka bersumber, tiga kartu aktivitas, artikel aksi dan metode. | Kontrol interaktif memiliki label, versi teks dan navigasi keyboard. |
| Privasi | Data aktivitas diproses lokal dalam sesi halaman tanpa akun atau basis data. | Periksa struktur build dan alur reset. |

## Asumsi dan keputusan yang menunggu pemilik

Periode estimasi utama adalah satu bulan. Aktivitas harian memakai 365/12 hari per bulan dan mingguan memakai 52/12 minggu per bulan. Proyeksi tahunan memakai 12 bulan dengan kebiasaan konstan. Hasil adalah estimasi atas aktivitas yang diisi.

Rubrik tambahan, tanggal pengumpulan, foto/video lingkungan, alamat remote Git dan logo produk khusus belum disediakan dalam brief. Ilustrasi lokal dan wordmark sementara memungkinkan prototipe diuji. Persetujuan untuk publikasi logo institusi, umpan balik calon pengguna, dan hasil pengukuran kesadaran perlu dicatat jika tersedia. Rilis ke hosting bergantung pada persetujuan pemilik.

## Bukti fase 0A

Pemeriksaan terhadap kedua halaman PDF, isi prompt dan daftar berkas selesai pada 26 November 2026. Hasil inventaris dan pemetaan kebutuhan berstatus **VERIFIED** terhadap dokumen. Efektivitas pendidikan pada pengguna berstatus **NOT TESTED**. Langkah pemeriksaan selanjutnya tercantum di [audit visual](reference-audit.md) dan [manifest aset](assets.md).
