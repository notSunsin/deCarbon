# Metode perhitungan pribadi

Periode laporan adalah satu bulan. Catatan memasukkan aktivitas yang dipilih pengguna. Mesin tidak mengisi jumlah yang kosong dengan nol. Pengguna dapat menandai kategori yang tidak digunakan. Semua data pribadi hanya hidup di memori tab.

| Kategori | Aktivitas pribadi per bulan | Estimasi |
|---|---|---|
| Listrik pribadi | kWh dari tagihan atau meter pribadi | kWh × faktor listrik |
| Listrik rumah bersama | kWh rumah ÷ jumlah penghuni | alokasi kWh × faktor listrik |
| Transportasi berbasis kendaraan | jarak satu perjalanan × frekuensi bulanan ÷ jumlah orang di kendaraan | km pribadi × faktor kendaraan-km |
| Transportasi berbasis penumpang | jarak satu perjalanan × frekuensi bulanan | penumpang-km × faktor penumpang-km |
| Pangan | kilogram produk yang dicatat per bulan | kg × faktor pangan |

Frekuensi harian dikalikan 365/12, mingguan dikalikan 52/12, dan bulanan dikalikan satu. Jumlah baris perjalanan dan pangan dapat ditambah. Frekuensi boleh berupa rata-rata desimal. Jumlah orang harus bilangan bulat positif. Jarak satu arah dan frekuensi dua perjalanan merepresentasikan perjalanan pergi-pulang dengan jarak yang sama.

Hasil per kategori dijumlahkan **dalam basis gas yang sama**. Persentase dihitung terhadap subtotal basis itu. Pada subtotal nol, persentase setiap kategori adalah nol. Untuk basis CO₂e, penggabungan ini memberi estimasi indikatif karena sumber memiliki batas sistem dan dapat menggunakan konvensi GWP yang berbeda. Sumber yang sesuai diterapkan sekali per aktivitas. Perjalanan ke toko dan energi untuk memasak dihitung hanya jika pengguna memasukkannya pada kategori transportasi atau listrik.

Proyeksi tahunan mengalikan hasil bulanan dengan 12. Simulasi mengurangi aktivitas satu kategori sebesar 0–100% sambil mempertahankan semua faktor lainnya. Pengurangan adalah selisih baseline terhadap skenario pada masing-masing basis gas. Simulasi mengasumsikan perubahan linear. Angka disimpan tanpa pembulatan antara dan diformat dua desimal pada tampilan akhir. Perhitungan yang melampaui rentang angka aman dihentikan.

Lihat [sumber](sources.md) untuk unit, batas sistem dan proksi, lalu [validasi manual](manual-validation.md) untuk contoh yang dapat dihitung kembali.
