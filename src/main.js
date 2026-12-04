import {loadJson} from './modules/assets.js';
import {mountWizard} from './modules/wizard.js';
import {timeline,stories} from './modules/storytelling.js';
import {sourceInfo} from './modules/dom.js';
const menu=document.querySelector('#menu'),nav=document.querySelector('#navlinks');
function showMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Tutup navigasi':'Buka navigasi');}
menu.onclick=()=>showMenu(!nav.classList.contains('open'));
nav.onclick=()=>showMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){showMenu(false);menu.focus();}});
let ticking=false;
function progress(){
  ticking=false;const length=document.documentElement.scrollHeight-innerHeight;
  document.querySelector('#scroll-progress').style.width=(length>0?100*scrollY/length:0)+'%';
  let active=null;for(const a of nav.querySelectorAll('a'))if(document.querySelector(a.hash).getBoundingClientRect().top<=110)active=a;
  nav.querySelectorAll('a').forEach(a=>{if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(progress);}},{passive:true});progress();
const icons={calculator:'M5 3h14v18H5z M8 6h8v3H8z M8 13h1m3 0h1m3 0h.1M8 17h1m3 0h1m3 0h.1',book:'M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1z M12 6v14',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M2 12h20 M12 2q-9 10 0 20 9-10 0-20z',pin:'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z M14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',zap:'M13 2 4 14h7l-1 8 10-14h-8z',bus:'M4 17V5q8-4 16 0v12z M4 12h16 M7 17v4m10-4v4 M7 15h1m8 0h1',leaf:'M3 20q1-16 17-17 1 16-13 16 M3 21 15 9'};
function drawIcons(){document.querySelectorAll('[data-icon]').forEach(old=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');for(const [k,v] of Object.entries({class:'icon',viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.7','stroke-linejoin':'round','stroke-linecap':'round','aria-hidden':'true'}))s.setAttribute(k,v);const p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d',icons[old.dataset.icon]);s.append(p);old.replaceWith(s);});}drawIcons();
const data=name=>loadJson('src/data/'+name+'.json');
const [real,sample,stats]=await Promise.allSettled(['emission-factors','demo','environment-stats'].map(data));
const factors=real.status==='fulfilled'?real.value:[];
stories(factors);drawIcons();
if(sample.status==='fulfilled'||factors.length)mountWizard(factors,sample.value||[]);
else document.querySelector('#wizard').textContent='Data kalkulator gagal dimuat. Muat ulang halaman untuk mencoba kembali.';
const registry=document.querySelector('#factor-list');if(factors.length)registry.replaceChildren(...factors.map(sourceInfo));else registry.textContent='Sumber faktor produksi gagal dimuat. Mode demo tersedia ketika data sintetis berhasil dimuat.';
if(stats.status==='fulfilled' && stats.value.points?.length){timeline(stats.value);const latest=stats.value.points.filter(p=>Number.isFinite(p.value)).at(-1);if(latest){const card=document.createElement('a');card.className='glance';card.href='#data';const title=document.createElement('small');title.textContent='LISTRIK NASIONAL · '+latest.year;const strong=document.createElement('strong');strong.textContent=new Intl.NumberFormat('id-ID').format(latest.value);const unit=document.createElement('span');unit.textContent=stats.value.unit;card.append(title,strong,unit);document.querySelector('.earth-panel').append(card);}}
else document.querySelector('#timeline').textContent='Data linimasa belum tersedia. Kalkulator tetap dapat digunakan.';
const scene=document.querySelector('#earth-wrap');
function enableEarth(){import('./modules/mapbox.js').then(s=>s.initHeroGlobe()).catch(()=>{});}
if('IntersectionObserver'in window){const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();enableEarth();}});io.observe(scene);}else enableEarth();



