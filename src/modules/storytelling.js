import {asset} from './assets.js';
import {el} from './dom.js';
export function timeline(data){
  const root=document.querySelector('#timeline');
  const points=data.points, fmt=n=>new Intl.NumberFormat('id-ID').format(n);
  let idx=points.length-1,timer=null;
  const year=el('span',{class:'label'}),figure=el('div',{class:'data-number'}),chart=document.createElementNS('http://www.w3.org/2000/svg','svg');
  chart.setAttribute('viewBox','0 0 520 150');chart.setAttribute('class','dataviz');chart.setAttribute('role','img');
  const play=el('button',{'aria-label':'Putar linimasa'},'▶'),slider=el('input',{type:'range',min:0,max:points.length-1,value:idx,'aria-label':'Tahun data'});
  const source=el('a',{target:'_blank',rel:'noopener'},'Buka sumber tahun terpilih');
  const values=points.map(p=>p.value).filter(Number.isFinite),low=Math.min(...values),high=Math.max(...values);
  const X=i=>28+464*i/(points.length-1||1),Y=v=>102-76*(v-low)/(high-low||1);
  function svg(tag,attrs,txt){const n=document.createElementNS(chart.namespaceURI,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));if(txt)n.textContent=txt;return n;}
  function draw(){
    const current=points[idx];year.textContent='TAHUN '+current.year;figure.textContent=Number.isFinite(current.value)?fmt(current.value):'—';slider.value=idx;slider.setAttribute('aria-valuetext',String(current.year));
    source.href=current.sourceUrl||data.sourceUrl;chart.setAttribute('aria-label',data.title+', tahun '+current.year+', '+figure.textContent+' '+data.unit);
    chart.replaceChildren();for(const y of [26,64,102])chart.append(svg('line',{x1:28,y1:y,x2:492,y2:y,stroke:'#bdcdbf','stroke-dasharray':'3 4'}));
    let d='',next=true;
    points.forEach((p,i)=>{if(!Number.isFinite(p.value)){next=true;return;}d+=(next?'M':'L')+X(i)+' '+Y(p.value)+' ';next=false;});
    if(points.every(p=>Number.isFinite(p.value)))chart.append(svg('path',{d:d+'L492 112L28 112Z',fill:'#b7dcad',opacity:.42}));
    chart.append(svg('path',{d,fill:'none',stroke:'#17744e','stroke-width':3.5,'stroke-linejoin':'round'}));
    points.forEach((p,i)=>{if(Number.isFinite(p.value)){
      if(i===idx)chart.append(svg('circle',{cx:X(i),cy:Y(p.value),r:11,fill:'#abd69d',opacity:.6}));
      chart.append(svg('circle',{cx:X(i),cy:Y(p.value),r:i===idx?5:3.5,fill:i===idx?'#114b35':'#fcfefa',stroke:'#18704d','stroke-width':2}));}
      chart.append(svg('text',{x:X(i),y:137,'text-anchor':'middle'},String(p.year)));});
  }
  function stop(){clearInterval(timer);timer=null;play.textContent='▶';play.setAttribute('aria-label','Putar linimasa');}
  function shift(by){idx=(idx+by+points.length)%points.length;draw();}
  play.onclick=()=>{if(timer){stop();return;}shift(1);play.textContent='Ⅱ';play.setAttribute('aria-label','Jeda linimasa');timer=setInterval(()=>shift(1),1800);};
  slider.oninput=()=>{stop();idx=Number(slider.value);draw();};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  if('IntersectionObserver' in window)new IntersectionObserver(e=>{if(!e[0].isIntersecting)stop();}).observe(root);
  const controls=el('div',{class:'controls'},play,el('button',{'aria-label':'Tahun sebelumnya',onclick:()=>{stop();shift(-1);}},'‹'),slider,el('button',{'aria-label':'Tahun berikutnya',onclick:()=>{stop();shift(1);}},'›'));
  const table=el('table',{},el('thead',{},el('tr',{},el('th',{scope:'col'},'Tahun'),el('th',{scope:'col'},data.unit),el('th',{scope:'col'},'Rujukan'))),el('tbody',{},...points.map(p=>el('tr',{},el('td',{},String(p.year)),el('td',{},Number.isFinite(p.value)?fmt(p.value):'Tidak tersedia'),el('td',{},el('a',{href:p.sourceUrl||data.sourceUrl,target:'_blank',rel:'noopener'},'Sumber '+p.year))))));
  root.replaceChildren(el('div',{},year,figure,el('div',{class:'unit'},data.unit),el('p',{class:'source-note'},data.sourceTitle,' · ',source)),el('div',{},chart,controls),el('details',{},el('summary',{},'Lihat tabel dan definisi indikator'),el('p',{},data.description),table));draw();
}
const topics=[
 ['electricity','Listrik','Tagihan listrik mencatat kWh. Jika digunakan bersama, bagi pemakaian dengan jumlah penghuni.','Baca tagihan, kenali pemakaian','Bandingkan kWh antartagihan dan tandai alat yang paling lama menyala.','id-grid-national','zap'],
 ['transport','Transportasi','Jarak, moda, frekuensi, dan jumlah penumpang menentukan bagian emisi perjalananmu.','Telusuri satu rute rutin','Catat perjalanan pulang dan pergi secara terpisah agar jaraknya terhitung tepat.','id-motor-ron92','bus'],
 ['food','Pangan','Berat dan jenis pangan menghubungkan isi piring dengan emisi rantai pasoknya.','Timbang sebelum berbelanja','Timbang bahan yang sering tersisa dan sesuaikan jumlah pembelian berikutnya.','world-rice','leaf']
];
export function stories(factors){
  const root=document.querySelector('#education');root.className='accordion';
  const articles=document.querySelector('#articles');let active=0;
  function set(index,focus=false){active=(index+topics.length)%topics.length;[...root.children].forEach((b,i)=>{b.classList.toggle('active',active===i);b.setAttribute('aria-expanded',String(i===active));});if(focus)root.children[active].focus();}
  topics.forEach(([id,title,description,headline,action,factorId,icon],i)=>{
    const panel=el('button',{class:'panel',onclick:()=>set(i),onkeydown:e=>{if(['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();set(e.key==='Home'?0:e.key==='End'?2:i+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1),true);}}},el('span',{class:'pic-icon'},el('i',{'data-icon':icon})),el('strong',{},title),el('small',{},description));
    panel.style.setProperty('--thumb','url("'+asset('public/assets/images/'+id+'.svg')+'")');root.append(panel);
    const f=factors.find(f=>f.id===factorId);
    articles.append(el('article',{},el('img',{src:asset('public/assets/images/'+id+'.svg'),width:460,height:240,alt:'',loading:'lazy'}),el('div',{class:'article-body'},el('small',{},title.toUpperCase()+' · REDAKSI DECARBONE'),el('h3',{},headline),el('p',{},action),f?el('a',{href:f.sourceUrl,target:'_blank',rel:'noopener'},'Dasar perhitungan · '+f.year):el('a',{href:'#metode'},'Metode perhitungan'))));
  });
  set(0);document.querySelector('#card-prev').onclick=()=>set(active-1);document.querySelector('#card-next').onclick=()=>set(active+1);
}


