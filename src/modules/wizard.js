import {categories,names,categoryResult,calculate,format} from './calculator.js';
import {el,choose,field,gasLabel} from './dom.js';
import {showReport} from './report.js';
export function mountWizard(production,demo) {
  const mount=document.querySelector('#wizard'),report=document.querySelector('#report');
  let mode='production',step=0;
  const factors=()=>mode==='demo'?demo:production;
  function newRow(c){return {factor:factors().find(f=>f.category===c && (mode==='demo'||f.verified))?.id||'',amount:'',people:'1',household:false,trips:'',period:'month'};}
  function blank(){return Object.fromEntries(categories.map(c=>[c,{skip:false,rows:[newRow(c)]}]));}
  const sessions={production:blank()};
  const active=()=>sessions[mode];
  const clearReport=()=>{report.hidden=true;report.replaceChildren();};
  const input=(title,row,key,options={})=>field(title,el('input',{type:'number',inputmode:options.integer?'numeric':'decimal',min:options.integer?1:0,step:options.integer?1:'any',value:row[key],oninput:e=>{row[key]=e.target.value;clearReport();}}));
  function render(focus=false) {
    mount.replaceChildren();
    const steps=[...categories.map(c=>names[c]),'Tinjau'];
    const nav=el('ol',{class:'stepnav','aria-label':'Langkah kalkulator'},...steps.map((s,i)=>el('li',{'aria-current':step===i?'step':null},(i+1)+'. '+s)));
    const modeSel=choose([['production','Faktor terverifikasi'],['demo','DEMO sintetis']],mode,m=>{mode=m;sessions[m]??=blank();step=0;clearReport();render(true);},{id:'mode'});
    const body=el('div',{class:'wizard-body'}),heading=el('h3',{tabindex:-1},step===3?'Tinjau aktivitasmu':steps[step]);
    mount.append(el('div',{class:'wizard-top'},nav,el('label',{class:'mode-pick'},'Mode',modeSel)),body);
    if(mode==='demo')body.append(el('p',{class:'demo-notice'},'DEMO · Angka sintetis untuk latihan perhitungan.'));
    body.append(heading);
    const err=el('p',{class:'error',role:'alert',tabindex:-1,hidden:true});
    if(step===3){
      for(const c of categories){
        const entry=active()[c];
        const list=categoryResult(c,entry,factors(),mode);
        const review=el('div',{class:'reviewrow'},el('strong',{},names[c]));
        if(entry.skip)review.append(el('p',{},'Tidak menggunakan.'));
        for(const line of list)review.append(el('p',{},line.factor.label+' · '+format(line.activity)+' '+line.factor.unit+' pribadi/bulan × '+String(line.factor.value).replace('.',',')+' = '+format(line.value)+' kg '+gasLabel(line.gas)));
        review.append(el('button',{class:'textbtn',onclick:()=>{step=categories.indexOf(c);clearReport();render(true);}},'Ubah '+names[c].toLowerCase()));
        body.append(review);
      }
    }else{
      const c=categories[step],entry=active()[c];
      const hints={electricity:'Gunakan kWh pada tagihan bulanan. Pilih alokasi sesuai data yang kamu miliki.',transport:'Catat jarak satu arah dan frekuensi. Untuk pulang-pergi, hitung dua perjalanan.',food:'Masukkan berat tiap jenis pangan dalam kilogram per bulan.'};
      body.append(el('p',{class:'muted'},hints[c]),el('label',{class:'check'},el('input',{type:'checkbox',checked:entry.skip,onchange:e=>{entry.skip=e.target.checked;clearReport();render();bodyFocus('.check input');}}),'Tidak menggunakan '+names[c].toLowerCase()+' pada bulan ini'));
      if(!entry.skip){
        const options=factors().filter(f=>f.category===c && (mode==='demo'||f.verified)).map(f=>[f.id,f.label]);
        for(const [i,row] of entry.rows.entries()){
          const factor=factors().find(f=>f.id===row.factor);
          const set=el('fieldset',{class:'entry'},el('legend',{},names[c]+(c==='electricity'?'':' '+(i+1))));
          const grid=el('div',{class:'field-grid'});
          function changeAndFocus(key,val,id){row[key]=val;clearReport();render();bodyFocus('#'+id);}
          const id='factor-'+i;
          grid.append(field(c==='electricity'?'Faktor jaringan':'Jenis '+(c==='food'?'pangan':'kendaraan'),choose(options,row.factor,v=>changeAndFocus('factor',v,id),{id})));
          if(c==='electricity'){
            grid.append(field('Alokasi listrik',choose([['personal','Pemakaian pribadi'],['household','Bagi rata per penghuni']],row.household?'household':'personal',v=>changeAndFocus('household',v==='household','allocation'),{id:'allocation'})),input('Pemakaian (kWh/bulan)',row,'amount'));
            if(row.household)grid.append(input('Jumlah penghuni',row,'people',{integer:true}));
          }else if(c==='transport'){
            grid.append(input('Jarak sekali jalan (km)',row,'amount'),input('Frekuensi perjalanan',row,'trips'),field('Periode frekuensi',choose([['month','Per bulan'],['week','Per minggu'],['day','Per hari']],row.period,v=>{row.period=v;clearReport();})));
            if(factor?.unit==='vehicle-km')grid.append(input('Orang di kendaraan (termasuk pengemudi)',row,'people',{integer:true}));
          }else grid.append(input('Berat (kg/bulan)',row,'amount'));
          set.append(grid);
          if(factor)set.append(el('p',{class:'source-note'},[factor.geography,factor.year, String(factor.value).replace('.',',')+' kg '+gasLabel(factor.gasBasis)+'/'+factor.unit,factor.scope].filter(Boolean).join(' · ')));
          if(c!=='electricity' && entry.rows.length>1)set.append(el('button',{class:'textbtn',onclick:()=>{entry.rows.splice(i,1);clearReport();render();bodyFocus('.add');}},'Hapus baris '+(i+1)));
          body.append(set);
        }
        if(c!=='electricity')body.append(el('button',{class:'add',onclick:()=>{entry.rows.push(newRow(c));clearReport();render();bodyFocus('#factor-'+(entry.rows.length-1));}},'+ Tambah '+(c==='food'?'pangan':'perjalanan')));
      }
    }
    body.append(err);
    function next(){
      try {
        if(step<3){categoryResult(categories[step],active()[categories[step]],factors(),mode);step++;render(true);}
        else {showReport(report,calculate(active(),factors(),mode),mode,()=>{step=0;clearReport();render(true);});}
      }catch(e){err.textContent=e.message;err.hidden=false;err.focus();}
    }
    const reset=el('button',{class:'textbtn',onclick:()=>{if(window.confirm('Kosongkan semua isian pada mode ini?')){sessions[mode]=blank();step=0;clearReport();render(true);}}},'Reset isian');
    body.append(el('div',{class:'wizard-foot'},reset,el('div',{class:'buttons'},step>0?el('button',{onclick:()=>{step--;clearReport();render(true);}},'Kembali'):null,el('button',{class:'button',onclick:next},step===3?'Hitung hasil':'Lanjut'))));
    if(focus)heading.focus();
  }
  function bodyFocus(query){mount.querySelector(query)?.focus();}
  render();
}

