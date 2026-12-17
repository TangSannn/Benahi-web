const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const nav=$('#nav'),menu=$('#menu');
addEventListener('scroll',()=>nav.classList.toggle('s',scrollY>20),{passive:true});
$('#burger').onclick=()=>menu.classList.toggle('o');$$('a',menu).forEach(a=>a.onclick=()=>menu.classList.remove('o'));
// scrollspy
const links=$$('nav a[href^="#"]:not(.btn)'),secs=links.map(a=>$(a.getAttribute('href')));
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50%'}).observe&&secs.forEach(s=>s&&new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50%'}).observe(s));
// reveal + counter
const count=el=>{const t=+el.dataset.n;let c=0;const id=setInterval(()=>{c++;el.textContent=c;if(c>=t)clearInterval(id)},900/t)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('v');const n=$('[data-n]',e.target);if(n)count(n);io.unobserve(e.target)}),{threshold:.2});
$$('.reveal').forEach(el=>io.observe(el));
// hero carousel
const imgs=$$('#heroPhone img'),dots=$$('#heroDots button');let hi=0,timer;
const show=i=>{hi=i;imgs.forEach((m,k)=>m.classList.toggle('on',k===i));dots.forEach((d,k)=>d.classList.toggle('on',k===i))};
const run=()=>{clearInterval(timer);timer=setInterval(()=>show((hi+1)%imgs.length),3000)};
dots.forEach((d,i)=>d.onclick=()=>{show(i);run()});run();
// kategori
const info={'Ruang Kelas':'Meja, kursi, papan tulis, plafon, pintu, atau jendela.','Laboratorium':'Komputer serta fasilitas dan peralatan laboratorium.','Toilet':'Keran, wastafel, saluran air, dan fasilitas sanitasi.','Fasilitas Umum':'Lampu, lorong, tangga, dan area bersama.','Area Parkir':'Permukaan jalan, marka, dan fasilitas parkir.','Perpustakaan':'Rak, meja, kursi, dan fasilitas ruangan.','Lainnya':'Kerusakan yang belum tercakup kategori lain.'};
$$('.chip').forEach(c=>c.onclick=()=>{$$('.chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');$('#chipInfo').textContent=info[c.textContent]});
// fitur: klik kartu untuk mengganti tampilan
let fTimer;const fImg=$('#featImg'),fDots=$('#featDots'),fCap=$('#featCap');
const showFeat=c=>{$$('.fc').forEach(x=>x.classList.toggle('on',x===c));fCap.textContent=c.dataset.t;const sh=c.dataset.s.split(',');let k=0;
const set=i=>{k=i;fImg.src='assets/img/'+sh[i]+'.jpg';$$('button',fDots).forEach((d,x)=>d.classList.toggle('on',x===i))};
fDots.innerHTML=sh.length>1?sh.map((_,i)=>'<button aria-label="Gambar '+(i+1)+'"></button>').join(''):'';
$$('button',fDots).forEach((d,i)=>d.onclick=()=>{clearInterval(fTimer);set(i)});set(0);clearInterval(fTimer);if(sh.length>1)fTimer=setInterval(()=>set((k+1)%sh.length),2600)};
$$('.fc').forEach(c=>c.onclick=()=>{showFeat(c);if(innerWidth<=860)$('.fside').scrollIntoView({behavior:'smooth',block:'center'})});showFeat($('.fc.on'));
// alur status
const steps=$$('.step');
steps.forEach((s,i)=>s.onclick=()=>{steps.forEach((x,k)=>{x.classList.toggle('on',k===i);x.classList.toggle('done',k<i)});$('#barFill').style.width=i*100+'%';$('#stepNote').innerHTML=`<h3>${s.dataset.h}</h3><p>${s.dataset.p}</p>`});
// lightbox
const lb=$('#lb');$$('#rail img').forEach(m=>m.onclick=()=>{$('img',lb).src=m.src;lb.classList.add('on')});lb.onclick=()=>lb.classList.remove('on');addEventListener('keydown',e=>e.key==='Escape'&&lb.classList.remove('on'));
