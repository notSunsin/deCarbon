import {loadJson} from './assets.js';
export async function initEarth(){
  const canvas=document.querySelector('#earth'),wrap=canvas.parentElement,ctx=canvas.getContext('2d');
  if(!ctx)return;
  const dots=await loadJson('public/assets/images/world-dots.json');
  const rad=Math.PI/180,pairs=dots.map(([x,y])=>[x*rad,Math.sin(y*rad),Math.cos(y*rad)]);
  let lon=110,lat=12,width=0,drag=null,frame=0;
  function draw(){
    frame=0;width=wrap.clientWidth;if(!width)return;
    const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=canvas.width;ctx.setTransform(dpr,0,0,dpr,0,0);
    const c=width/2,r=width*.443,angle=lon*rad,s=Math.sin(lat*rad),k=Math.cos(lat*rad);
    function project(x,sy,cy){const a=x-angle;return [c+r*cy*Math.sin(a),c-r*(sy*k-cy*s*Math.cos(a)),s*sy+k*cy*Math.cos(a)];}
    const g=ctx.createRadialGradient(c-.39*r,c-.44*r,.04*r,c+.07*r,c+.14*r,r*1.22);
    g.addColorStop(0,'#83a581');g.addColorStop(.39,'#547f64');g.addColorStop(.8,'#235541');g.addColorStop(1,'#143b30');
    ctx.beginPath();ctx.arc(c,c,r,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#abc7a6';ctx.lineWidth=.8;ctx.stroke();
    function curve(coords){ctx.beginPath();let gap=true;for(const [x,y] of coords){const [px,py,z]=project(x*rad,Math.sin(y*rad),Math.cos(y*rad));if(z<=0){gap=true;continue;}if(gap)ctx.moveTo(px,py);else ctx.lineTo(px,py);gap=false;}ctx.stroke();}
    ctx.strokeStyle='rgba(214,238,197,.24)';ctx.lineWidth=.65;
    for(let y=-75;y<90;y+=15)curve(Array.from({length:181},(_,i)=>[i*2-180,y]));
    for(let x=-180;x<180;x+=20)curve(Array.from({length:91},(_,i)=>[x,i*2-90]));
    ctx.fillStyle='#d2e8b9';ctx.beginPath();
    for(const [x,sy,cy] of pairs){const [px,py,z]=project(x,sy,cy);if(z<=0)continue;const dot=width*.0031*(.65+.35*z);ctx.moveTo(px+dot,py);ctx.arc(px,py,dot,0,Math.PI*2);}ctx.fill();
    const [mx,my,mz]=project(112.75*rad,Math.sin(-7.25*rad),Math.cos(-7.25*rad));
    if(mz>.14){ctx.beginPath();ctx.arc(mx,my,7,0,Math.PI*2);ctx.fillStyle='#e6ffc65c';ctx.fill();ctx.beginPath();ctx.arc(mx,my,3.1,0,Math.PI*2);ctx.fillStyle='#f4ffce';ctx.fill();
      const right=mx<c+width*.19,dx=right?1:-1,lx=mx+dx*width*.09,ly=my+width*.09;ctx.beginPath();ctx.moveTo(mx,my);ctx.lineTo(lx,ly);ctx.lineTo(lx+dx*9,ly);ctx.strokeStyle='#e6f6ce';ctx.lineWidth=1.1;ctx.stroke();
      const fs=Math.max(9,width*.027);ctx.font='600 '+fs+'px monospace';const tw=ctx.measureText('SURABAYA').width;let tx=right?lx+8:lx-tw-15;ctx.fillStyle='#e9f4db';ctx.fillRect(tx,ly-fs,tw+9,fs+7);ctx.fillStyle='#204c39';ctx.fillText('SURABAYA',tx+4,ly+1);}
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(draw);}
  function rotate(delta){lon+=delta;schedule();}
  canvas.hidden=false;wrap.querySelector('img').hidden=true;document.querySelector('.earth-control').hidden=false;
  canvas.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,lon,lat};canvas.setPointerCapture(e.pointerId);};
  canvas.onpointermove=e=>{if(drag){lon=drag.lon-(e.clientX-drag.x)*.45;lat=Math.max(-75,Math.min(75,drag.lat+(e.clientY-drag.y)*.35));schedule();}};
  canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;};
  canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key)){e.preventDefault();if(e.key==='Home'){lon=110;lat=12;}else if(e.key==='ArrowUp'||e.key==='ArrowDown')lat=Math.max(-75,Math.min(75,lat+(e.key==='ArrowUp'?10:-10)));else lon+=e.key==='ArrowLeft'?-15:15;schedule();}};
  document.querySelector('#earth-prev').onclick=()=>rotate(-15);document.querySelector('#earth-next').onclick=()=>rotate(15);
  if('ResizeObserver' in window)new ResizeObserver(schedule).observe(wrap);else window.addEventListener('resize',schedule);schedule();
}


