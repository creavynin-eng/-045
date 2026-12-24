const $=s=>document.querySelector(s);
// hero depth
const scene=$('#scene');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const move=(x,y)=>scene.querySelectorAll('.layer').forEach(l=>l.style.transform=`translate3d(${x*l.dataset.d}px,${y*l.dataset.d}px,0) rotateY(${x*8}deg) rotateX(${-y*8}deg)`);
 const hero=$('.hero');
 hero.addEventListener('pointermove',e=>move(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5));
 hero.addEventListener('pointerleave',()=>move(0,0));
 addEventListener('scroll',()=>{if(scrollY<innerHeight&&matchMedia('(hover: none)').matches)move(0,-scrollY/innerHeight*.6)},{passive:true});
}
// salah hearts
['Fajr','Dhuhr','Asr','Maghrib','Isha'].forEach(n=>{
 const b=document.createElement('button');b.innerHTML=`<b>♥</b>${n}`;b.setAttribute('aria-pressed','false');
 b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
  const k=document.querySelectorAll('#hearts [aria-pressed=true]').length;
  $('#msg').textContent=k===5?'All 5 filled. Alhamdulillah ♡':`${k} of 5 filled`};
 $('#hearts').append(b)});
// sticker board
const board=$('#board');let top_=1;
[[40,8,-8],[72,7,10],[24,30,6],[55,30,-6],[78,35,8],[8,42,-10],[36,58,4],[70,80,-5]].forEach(([x,y,r],i)=>{
 const s=new Image();s.src=`sticker-${i}.png`;s.alt='Sticker';s.className='drag';s.tabIndex=0;s.draggable=false;
 s.style.cssText=`--x:${x};--y:${y};--r:${r}deg`;board.append(s)});
const items=[...board.querySelectorAll('.drag')];
const start=items.map(e=>[e.style.getPropertyValue('--x'),e.style.getPropertyValue('--y')]);
function place(el,px,py){
 const x=Math.max(0,Math.min(px,board.clientWidth-el.offsetWidth)),y=Math.max(0,Math.min(py,board.clientHeight-el.offsetHeight));
 el.style.setProperty('--x',x/board.clientWidth*100);el.style.setProperty('--y',y/board.clientHeight*100)}
items.forEach(el=>{
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);el.classList.add('lift');el.style.zIndex=++top_;
  const dx=e.clientX-el.offsetLeft,dy=e.clientY-el.offsetTop;
  el.onpointermove=m=>place(el,m.clientX-dx,m.clientY-dy)};
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=()=>{el.onpointermove=null;el.classList.remove('lift')};
 el.onkeydown=e=>{const d={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];
  if(d){e.preventDefault();place(el,el.offsetLeft+d[0],el.offsetTop+d[1])}}});
$('#reset').onclick=()=>items.forEach((e,i)=>{e.style.setProperty('--x',start[i][0]);e.style.setProperty('--y',start[i][1])});
// order list
const list=new Set();
function draw(){$('#count').textContent=list.size;const u=$('#list');u.innerHTML=list.size?'':'<li>Nothing yet. Add something you love.</li>';
 list.forEach(n=>{const li=document.createElement('li'),b=document.createElement('button');li.textContent=n;b.textContent='Remove';b.onclick=()=>{list.delete(n);draw()};li.append(b);u.append(li)})}
document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{list.add(b.dataset.add);draw();const t=b.textContent;b.textContent='Added ♡';setTimeout(()=>b.textContent=t,1200)});
$('#send').onclick=()=>{
 if(!list.size){$('#status').textContent='Add at least one item first.';return}
 const msg=`Assalamu alaikum! I’d like to order: ${[...list].join(', ')}. Could you share prices?`;
 navigator.clipboard?.writeText(msg).then(()=>$('#status').textContent='Copied. Paste it in their DMs.',()=>$('#status').textContent=msg);
 if(!navigator.clipboard)$('#status').textContent=msg;
 window.open('https://ig.me/m/duaanddoodles.in','_blank','noopener')};
draw();
