# Pembandingan hitung manual dengan mesin hitung

Tanggal 26 November 2026. Perhitungan ini memeriksa keluaran `src/modules/calculator.js` terhadap faktor produksi pada `src/data/emission-factors.json`. Angka aktivitas merupakan contoh uji. Kode uji memakai toleransi absolut 10⁻⁶ sebelum pemformatan angka.

## Contoh bulanan

| Komponen | Data dan perhitungan manual | Hasil manual, kg CO₂e |
|---|---|---:|
| Listrik nasional | 200 kWh bersama 2 penghuni × 0,79 | 79,0000 |
| Motor RON 92 | 10 km × 20 perjalanan × 0,082 ÷ 1 | 16,4000 |
| Bus proksi Britania Raya | 20 penumpang-km × 0,10151 | 2,0302 |
| Beras | 10 kg × 4,45 | 44,5000 |
| Tahu | 2 kg × 3,16 | 6,3200 |

Listrik dan perjalanan memakai faktor operasional. Pangan memakai faktor daur hidup sampai ritel. Masukan bulanan tersebut menghasilkan estimasi CO₂e dengan batas kategori berbeda seperti dijabarkan dalam `sources.md`.

## Eksekusi aktual

Perintah PowerShell mengalirkan JavaScript ESM ke `node --input-type=module` dari direktori proyek. Skrip memanggil `calculate` dalam mode `production` dan `simulate`, serta membandingkan setiap hasil dengan konstanta hitung manual. Proses berakhir dengan status 0.

| Pemeriksaan | Ekspektasi | Aktual | Status |
|---|---:|---:|---|
| Listrik nasional | 79 | 79,000000 | PASS |
| Transportasi | 18,4302 | 18,430200 | PASS |
| Pangan | 50,82 | 50,820000 | PASS |
| Total per bulan | 148,2502 | 148,250200 | PASS |
| Proyeksi 12 bulan | 1.779,0024 | 1.779,002400 | PASS |
| Skenario listrik turun 25% | 128,5002 | 128,500200 | PASS |
| Ganti listrik ke Jamali, subtotal CO₂ | 87 | 87,000000 | PASS |
| Ganti listrik ke Jamali, subtotal CO₂e aktivitas lain | 69,2502 | 69,250200 | PASS |

Selisih skenario adalah 19,75 kg CO₂e setiap bulan. Angka 87 kg CO₂ pada kasus terakhir tidak dijumlahkan dengan 69,2502 kg CO₂e. Pengujian ini membuktikan kecocokan aritmetika dan pemisahan satuan pada contoh. Ketelitian faktor untuk pengguna tertentu bergantung pada keterwakilan pembangkit, kendaraan, rute, dan pangan yang dimasukkan.

## Reproduksi

Simpan potongan berikut ke berkas sementara berekstensi `.mjs` di akar aplikasi dan jalankan dengan Node.js. Contoh ini memanggil mesin yang dipakai wizard.

```javascript
import {calculate,simulate} from './src/modules/calculator.js';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const factors=JSON.parse(readFileSync('src/data/emission-factors.json','utf8'));
const input={electricity:{rows:[{factor:'id-grid-national',amount:200,people:2,household:true}]},transport:{rows:[{factor:'id-motor-ron92',amount:10,trips:20,period:'month',people:1},{factor:'uk-local-bus',amount:20,trips:1,period:'month'}]},food:{rows:[{factor:'world-rice',amount:10},{factor:'world-tofu',amount:2}]}};
let r=calculate(input,factors,'production');
function check(label,observed,expected){assert.ok(Math.abs(observed-expected)<1e-6,label);console.log(label,observed.toFixed(6),'PASS')}
check('listrik',r.groups.CO2e.parts.electricity,79);check('transport',r.groups.CO2e.parts.transport,18.4302);check('pangan',r.groups.CO2e.parts.food,50.82);check('total',r.groups.CO2e.total,148.2502);check('annual',r.groups.CO2e.annual,1779.0024);check('skenario',simulate(r.lines,'electricity',25).CO2e.total,128.5002);
input.electricity.rows[0].factor='id-grid-jamali';r=calculate(input,factors,'production');check('Jamali CO2',r.groups.CO2.total,87);check('lain CO2e',r.groups.CO2e.total,69.2502);
```

