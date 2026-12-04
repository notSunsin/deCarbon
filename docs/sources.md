# Verifikasi sumber dan pemilihan faktor

Diperiksa pada 26 November 2026. Mesin hitung membaca angka dari `src/data/emission-factors.json`. `unit` menyatakan penyebut aktivitas. Pembilangnya selalu kilogram gas sesuai `gasBasis`. Daftar ini mendokumentasikan asal nilai, kecocokan satuan, serta keterbatasan saat pengguna menerapkannya pada aktivitas sehari-hari.

## Faktor operasional

| Entri | Wilayah, waktu | Angka yang diperiksa | Pemakaian dan batas |
|---|---|---|---|
| PLN nasional | Indonesia, edisi Pokja 2026 | 0,79 kg CO₂e/kWh | Baris Indonesia di lampiran dan petunjuk listrik PLN pada hlm. 20/42. Acuan nasional tetap, tahun edisi pedoman. |
| Listrik Jamali | Sistem Jamali, data 2019 | 0,87 ton CO₂/MWh = 0,87 kg CO₂/kWh | Baris 38 ESDM, CM ex-post dengan bobot operasi dan pembangunan masing-masing 50%. Bagi rumah tangga ini adalah proksi historis sesuai pendekatan spasial Pokja. |
| Motor dan sedan RON 92 | Indonesia, pedoman 2026 | 0,082 dan 0,235 kg CO₂e/kendaraan-km | Tabel mesin bakar bergerak P.3 dan tabel pembanding kendaraan hlm. 35. Konsumsi bahan bakar standar masing-masing 28 dan 9,8 km/liter. |
| Kereta kelas ekonomi | Indonesia, KAI 2025 dalam Pokja 2026 | 0,0129 kg CO₂e/penumpang-km | Hlm. 24, baris ekonomi. Faktor perjalanan sesuai kelas, okupansi sudah tercermin. |
| Bus lokal | Britania Raya, edisi 2026 | 0,10151 kg CO₂e/penumpang-km | DESNZ, bab 5 tabel 23, baris *Average local bus*. Proksi luar negeri dengan keterisian rata-rata 13,62 orang. Pengguna memilihnya secara eksplisit. |
| Beras dan tahu | Global, tahun referensi 2010 | 4,45 dan 3,16 kg CO₂e/kg produk | Studi 2018, data OWID, baris *Rice* serta *Tofu*. Pakai bobot pangan di ritel, GWP100. Variasi produsen dan sistem pertanian setempat tetap ada. |

**Keputusan basis gas.** Untuk Jamali, tabel ESDM primer menyatakan ton CO₂ per MWh. Lampiran Pokja mendaurgunakan nilainya dengan label CO₂e. DeCarbone mempertahankan basis primer CO₂ dan menempatkannya pada kelompok terpisah. Untuk pilihan nasional, satuan CO₂e mengikuti lampiran Pokja. Angka nasional menyederhanakan variasi waktu dan wilayah. Keduanya memerlukan peninjauan bila tersedia faktor konsumsi jaringan spesifik dengan metode dan tahun yang lebih sesuai. [ESDM 2019, baris 38](https://gatrik.esdm.go.id/gatrik/gatrik-api/storage/migrasi/download_index/files/96d7c-nilai-fe-grk-sistem-ketenagalistrikan-tahun-2019.pdf) · [Pokja 2026, hlm. 20 dan 42](https://www.bi.go.id/id/fungsi-utama/stabilitas-sistem-keuangan/Keuangan-Hijau/Documents/Materi_Sosialisasi-Kalkulator_Hijau.pdf)

**Transportasi.** Pengguna mengisi jarak per perjalanan dan jumlah perjalanan. Satu perjalanan dengan sepeda motor berboncengan dua orang dibagi dua pada alokasi pribadi. Faktor KAI dan bus sudah berlaku per penumpang. Bus UK memberi pilihan ketika data operator setempat belum tersedia. Pembakaran BBM kendaraan dan operasi bus memiliki batas hulu yang berbeda dari LCA pangan. [Pokja 2026](https://www.bi.go.id/id/fungsi-utama/stabilitas-sistem-keuangan/Keuangan-Hijau/Documents/Materi_Sosialisasi-Kalkulator_Hijau.pdf) · [DESNZ 2026, tabel 23](https://assets.publishing.service.gov.uk/media/6a2940543b15d05a7ce3202e/2026-GHG-conversion-factors-methodology-report.pdf)

**Pangan.** Data Global Mean memakai jalur produksi hingga ritel. Transportasi dari toko ke rumah, memasak, penyimpanan rumah tangga, dan pembuangan di rumah berada di luar nilai ini. Beras diukur sebelum dimasak. Sumber angka yang dibaca adalah dataset olahan OWID, dan identitas artikel primer dicocokkan melalui PubMed. Berkas Excel mentah penulis dari Oxford mengembalikan HTTP 403, sehingga verifikasi sel Excel asli belum dilakukan. [Data OWID](https://ourworldindata.org/grapher/ghg-per-kg-poore) · [Metode dan batas studi](https://ourworldindata.org/faqs-environmental-impacts-food) · [Rekaman publikasi 2018](https://pubmed.ncbi.nlm.nih.gov/29853680/) · [Repositori model asli](https://ora.ox.ac.uk/objects/uuid:a63fb28c-98f8-4313-add6-e9eca99320a5)

**Makna total.** Hasil CO₂e adalah penjumlahan estimasi dari aktivitas terpilih dengan batas kategori yang dinyatakan di atas. Nilai ini merupakan estimasi pendidikan dengan faktor sekunder, dan tidak mewakili jejak hidup menyeluruh maupun inventaris tersertifikasi. Hasil nol hanya cocok untuk aktivitas yang memang bernilai nol. Keputusan melewatkan kategori membatasi cakupan hasil.

## Data linimasa

| Tahun | kWh/kapita/tahun | Bukti |
|---|---:|---|
| 2020 | 1089 | [Laporan kinerja ESDM 2024, Gambar 31](https://www.esdm.go.id/assets/media/content/content-laporan-kinerja-kementerian-esdm-tahun-2024.pdf) |
| 2021 | 1123 | [Laporan kinerja ESDM 2024, Gambar 31](https://www.esdm.go.id/assets/media/content/content-laporan-kinerja-kementerian-esdm-tahun-2024.pdf) |
| 2022 | 1173 | [Laporan kinerja ESDM 2024, Gambar 31](https://www.esdm.go.id/assets/media/content/content-laporan-kinerja-kementerian-esdm-tahun-2024.pdf) |
| 2023 | 1337 | [Laporan kinerja ESDM 2024, Gambar 31](https://www.esdm.go.id/assets/media/content/content-laporan-kinerja-kementerian-esdm-tahun-2024.pdf) |
| 2024 | 1411 | [Laporan kinerja ESDM 2024, Gambar 31](https://www.esdm.go.id/assets/media/content/content-laporan-kinerja-kementerian-esdm-tahun-2024.pdf) |
| 2025 | 1584 | [Infogatrik Maret 2026, hlm. 6–7](https://gatrik.esdm.go.id/assets/uploads/buletin/files/11a80-preview-edisi-1_060526.pdf) |

Angka menyatakan realisasi tahunan. Sektor publik, bisnis, industri, dan rumah tangga masuk ke total konsumsi sebelum dibagi jumlah penduduk. Statistik ini tidak dimasukkan ke rumus pribadi. Tahun 2025 juga dikonfirmasi dalam [siaran kinerja ESDM](https://esdm.go.id/en/media-center/news-archives/capaian-positif-tahun-2025-negara-hadir-penuhi-kebutuhan-energi-masyarakat).

## Sembilan kandidat dari workflow

Status **REJECTED** berlaku untuk pemakaian sebagai faktor numerik MVP. Sejumlah artikel tetap berguna sebagai bacaan. **CANDIDATE** menandai dokumen kontekstual atau yang belum selesai diverifikasi.

| Kandidat | Bagian yang diperiksa | Status dan keputusan |
|---|---|---|
| [JULIA Unhas 2025](https://journal.unhas.ac.id/index.php/julia/article/download/49204/14400) | Hlm. 135, ringkasan pengamatan kendaraan kampus, 10 hari | REJECTED. Total sampel dan metode studi kasus tidak menyediakan faktor baku terpilih untuk UI. |
| [Kajian GRK ESDM 2017](https://www.esdm.go.id/assets/media/content/content-kajian-emisi-gas-rumah-kaca-2017.pdf) | Akses teks penuh gagal karena PDF berukuran sekitar 23 MB melampaui batas pembacaan | CANDIDATE. Tahun dan judul saja tidak cukup menetapkan nilai faktor. |
| [Permukiman Banyuwangi](https://purifikasi.id/index.php/purifikasi/article/download/32/30/) | Abstrak, bahan bakar memasak di permukiman kota dan desa | REJECTED. 0,3855 dan 1,7776 berdimensi ton CO₂/rumah tangga/tahun. |
| [Kustiasih dkk.](https://jurnalpermukiman.pu.go.id/index.php/JP/article/view/56) | Laman langsung sempat timeout, abstrak terindeks dan salinan PDF menunjukkan kajian pengelolaan sampah perkotaan | REJECTED. Potensi emisi limbah tidak menggantikan LCA pangan ritel. |
| [PLTU dan PLTN](https://media.neliti.com/media/publications/125609-none-b61e8072.pdf) | Abstrak dan hasil pada halaman pertama, rata-rata 1,05 kg/kWh | REJECTED. Sampel tiga PLTU memiliki bauran yang berbeda dari jaringan PLN. |
| [Kemantren, Sidoarjo](https://jsal.ub.ac.id/index.php/jsal/article/download/498/365) | Hlm. 70, observasi arus lalu lintas setengah jam, faktor berbasis liter dan konsumsi BBM | REJECTED. Total ruas jalan memiliki satuan aktivitas dan basis gas yang berbeda. |
| [Nusantara Hasana Journal](https://nusantarahasanajournal.com/index.php/nhj/article/download/1027/846) | Hlm. 53, penggunaan listrik kantor galangan kapal | REJECTED. Agregat aktivitas kantor, sumber faktor perlu dilacak ke dokumen jaringan. |
| [BMKG](https://www.bmkg.go.id/artikel/gas-rumah-kaca) | Artikel pengantar gas rumah kaca | CANDIDATE untuk edukasi konsep GRK. Tidak memasok faktor numerik kalkulator. |
| [IPCC 2006](https://www.ipcc-nggip.iges.or.jp/public/2006gl/) | Indeks pedoman dan Volume 2 Energy serta rujukan pembaruan 2019 | CANDIDATE untuk metodologi inventaris. Pedoman umum sendiri belum menentukan faktor perjalanan tertentu. |

## Pencarian dan akses yang belum tuntas

- Dokumen sumber listrik ESDM 2019 menampilkan faktor margin. Penelusuran dokumen inventaris, statistik, dan Prosedur Operasional Standar Gatrik belum menghasilkan angka rata-rata konsumsi mutakhir spesifik jaringan Jamali dengan pemisahan gas yang memadai untuk aplikasi ini.
- Penelusuran ESDM 2017 menampilkan inventaris energi lain, sehingga angka dari edisi pengganti tidak dipindahkan ke faktor kandidat tersebut.
- Akses ke PDF Science melalui DOI dan model mentah Oxford gagal dengan HTTP 403 pada sesi ini. Tabel OWID, dokumentasi batas dan abstrak penelitian dapat diakses. Angka pangan merupakan rata-rata global yang ditelusurkan, bukan studi Indonesia.
- Faktor produksi baru hanya dapat diaktifkan setelah nilai, satuan, geografi, basis gas, batas sistem dan sumber diterangkan. Setiap data kosong tetap `null` dengan `verified: false` bila dibuat sebagai entri kandidat. Registry aktif saat ini menyimpan delapan faktor terverifikasi, dan kandidat yang ditolak hanya tersimpan pada catatan di atas.

