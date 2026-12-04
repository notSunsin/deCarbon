import {names,categories,format,simulate} from './calculator.js';
import {el,field,choose,sourceInfo,gasLabel} from './dom.js';
const colors=['#167751','#b75c23','#6987b5'];
const actions={electricity:'Coba kurangi kWh pribadi pada simulasi, lalu bandingkan dengan tagihan bulan berikutnya.',transport:'Pilih satu perjalanan rutin yang bisa dipersingkat atau diganti dengan berjalan kaki.',food:'Catat berat bahan yang tersisa agar belanja berikutnya lebih sesuai kebutuhan.'};
export function showReport(mount,{lines,groups},mode,edit) {
  mount.replaceChildren();mount.hidden=false;
  const out=el('section',{class:'resultbox','aria-label':'Laporan estimasi'});
  const title=el('h3',{tabindex:-1},'Laporan jejak bulanan');
  out.append(el('p',{class:'eyebrow'},mode==='demo'?'DEMO · ANGKA SINTETIS':'HASIL · FAKTOR TERVERIFIKASI'),title);
  if(!lines.length)out.append(el('p',{},'0,00 kg/bulan · 0,00 kg/tahun. Ketiga kategori ditandai tidak digunakan.'));
  if(Object.keys(groups).length>1)out.append(el('p',{class:'demo-notice'},'CO₂ dan CO₂e memakai basis gas berbeda. Lihat subtotal dan simulasi untuk masing-masing basis.'));
  for(const [gas,group] of Object.entries(groups)){
    const unit='kg '+gasLabel(gas);
    const table=el('table',{},el('thead',{},el('tr',{},...['Kategori',unit+'/bulan','Bagian'].map(x=>el('th',{scope:'col'},x)))));
    const tbody=el('tbody');let degrees=0;const stops=[];
    for(const [i,c] of categories.entries()){
      const percentage=group.total>0?100*group.parts[c]/group.total:0;
      stops.push(colors[i]+' '+degrees+'% '+(degrees+percentage)+'%');degrees+=percentage;
      const bar=el('span');bar.style.width=percentage+'%';bar.style.backgroundColor=colors[i];
      tbody.append(el('tr',{},el('th',{scope:'row'},names[c]),el('td',{},format(group.parts[c])),el('td',{},format(percentage)+'%',el('div',{class:'bar'},bar))));
    }
    table.append(tbody);
    const donut=el('div',{class:'donut','aria-hidden':true});donut.style.background=group.total?'conic-gradient('+stops.join(',')+')':'#e4eae3';
    const leading=categories.filter(c=>group.parts[c]===Math.max(...Object.values(group.parts)) && group.parts[c]>0);
    out.append(el('div',{class:'resultgrid'},el('div',{},el('div',{class:'result-title'},donut,el('div',{},el('div',{class:'big'},format(group.total)),unit+'/bulan')),el('p',{},'Proyeksi tahunan '+format(group.annual)+' '+unit)),table));
    if(leading.length)out.append(el('p',{},el('strong',{},'Kontributor terbesar · '+leading.map(c=>names[c]).join(' dan ')+'. '),actions[leading[0]]));
  }
  if(lines.length){
    const used=categories.filter(c=>lines.some(line=>line.category===c));
    let category=used[0];
    const output=el('output',{'aria-live':'polite'}),range=el('input',{type:'range',min:0,max:100,value:25,'aria-label':'Persentase pengurangan aktivitas'});
    const sel=choose(used.map(c=>[c,names[c]]),category,v=>{category=v;update();});
    function update(){
      const after=simulate(lines,category,range.value);
      output.replaceChildren(...Object.entries(after).map(([gas,r])=>el('p',{},range.value+'% lebih sedikit '+names[category].toLowerCase()+' · awal '+format(groups[gas].total)+' → skenario '+format(r.total)+' kg '+gasLabel(gas)+'/bulan. Selisih '+format(groups[gas].total-r.total)+' kg '+gasLabel(gas)+'/bulan.')));
    }
    range.addEventListener('input',update);update();
    out.append(el('div',{class:'sim'},el('h3',{},'Simulasi kebiasaan'),field('Kurangi aktivitas pada kategori',sel),range,output));
  }
  const details=el('details',{},el('summary',{},'Sumber, cakupan, dan asumsi hasil'));
  details.append(el('p',{},'Estimasi untuk aktivitas yang diisi. Faktor jaringan, pengoperasian kendaraan, dan rantai pasok pangan mencakup proses berbeda. Proporsi bergantung pada pilihan faktor dan kelengkapan isian. Proyeksi tahunan = hasil bulanan × 12.'));
  for(const f of new Map(lines.map(l=>[l.factor.id,l.factor])).values())details.append(mode==='demo'?el('p',{},f.label+' · faktor sintetis '+f.value):sourceInfo(f));
  out.append(details,el('div',{class:'buttons'},el('button',{onclick:edit},'Hitung ulang'),el('button',{onclick:()=>window.print()},'Cetak ringkasan')));
  mount.append(out);title.focus();
}

