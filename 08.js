
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],R=document.documentElement,B=document.body;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,FINE=matchMedia('(pointer:fine)').matches;
const LS={g:(k,d)=>{try{const v=localStorage.getItem('ha_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},s:(k,v)=>{try{localStorage.setItem('ha_'+k,JSON.stringify(v))}catch(e){}}};
const hue=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))%360;return h},E=window.EBOOK||{};
let mx=-99,my=-99,AC,snd=LS.g('snd',false),xp=LS.g('xp',0),acc=LS.g('acc',null),ai=0,sr=0,pr=0;
/* âm thanh */
function beep(t){if(!snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime,f={click:[520,380],pop:[300,620],ok:[523,784],bad:[220,160]}[t]||[440,440];o.type=t=='bad'?'triangle':'sine';o.frequency.setValueAtTime(f[0],n);o.frequency.exponentialRampToValueAtTime(f[1],n+.09);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(.05,n+.01);g.gain.exponentialRampToValueAtTime(.0001,n+.16);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+.18)}catch(e){}}
/* toast xếp chồng */
const tw=document.createElement('div');tw.className='toasts';B.append(tw);
function toast(m,ic='✨',ms=3600){while(tw.children.length>=4)tw.firstChild.remove();const t=document.createElement('div');t.className='toast';t.innerHTML=`<span>${ic}</span><p>${m}</p><i style="animation-duration:${ms}ms"></i>`;tw.append(t);let x0=null,dx=0;const kill=()=>{t.classList.add('out');setTimeout(()=>t.remove(),260)},to=setTimeout(kill,ms);
t.onpointerdown=e=>{x0=e.clientX;t.setPointerCapture(e.pointerId)};t.onpointermove=e=>{if(x0==null)return;dx=e.clientX-x0;t.style.transition='none';t.style.transform=`translateX(${dx}px)`;t.style.opacity=1-Math.abs(dx)/220};t.onpointerup=()=>{x0=null;t.style.transition='';if(Math.abs(dx)>70){clearTimeout(to);kill()}else{t.style.transform='';t.style.opacity=''}dx=0}}
/* pháo giấy */
const cv=document.createElement('canvas');cv.className='confetti';B.append(cv);const cx=cv.getContext('2d');let P=[],run=0;
const fit=()=>{cv.width=innerWidth;cv.height=innerHeight};fit();addEventListener('resize',fit);
function burst(x=innerWidth/2,y=innerHeight/3,n=80){if(RM)return;const c=['#d6ad60','#68b7c8','#e0584a','#65c99a','#f5f0e6','#8f7be0'];for(let i=0;i<n;i++){const a=Math.random()*6.28,v=4+Math.random()*7;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-5,r:3+Math.random()*4,c:c[i%6],q:Math.random()*6,l:1})}if(!run){run=1;lp()}}
function lp(){cx.clearRect(0,0,cv.width,cv.height);P=P.filter(p=>p.l>0);for(const p of P){p.vy+=.22;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.q+=.2;p.l-=.011;cx.save();cx.globalAlpha=Math.max(p.l,0);cx.translate(p.x,p.y);cx.rotate(p.q);cx.fillStyle=p.c;cx.fillRect(-p.r,-p.r/2,p.r*2,p.r);cx.restore()}P.length?requestAnimationFrame(lp):run=0}
/* ảnh minh họa SVG sinh theo quốc gia */
function art(n){const h0=hue(n),id='g'+ai++;let s=h0*977+String(n).length*131;const r=()=>(s=(s*16807)%2147483647)/2147483647;let L='',S='';
for(let k=0;k<3;k++){let p=`M0 200L0 ${120+k*22}`;for(let x=0;x<=640;x+=40)p+=`L${x} ${100+k*26-r()*(60-k*14)}`;L+=`<path d="${p}L640 200Z" fill="hsl(${h0+k*18} ${50-k*8}% ${30-k*7}%)" opacity="${.95-k*.1}"/>`}
for(let i=0;i<26;i++)S+=`<circle cx="${r()*640|0}" cy="${r()*90|0}" r="${.6+r()*1.4}" fill="#fff" opacity="${.3+r()*.6}"/>`;
return `<svg viewBox="0 0 640 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${h0} 55% 14%)"/><stop offset=".7" stop-color="hsl(${(h0+50)%360} 70% 42%)"/><stop offset="1" stop-color="hsl(${(h0+70)%360} 80% 60%)"/></linearGradient></defs><rect width="640" height="200" fill="url(#${id})"/>${S}<circle cx="${120+r()*400|0}" cy="${60+r()*20|0}" r="${22+r()*10|0}" fill="hsl(${(h0+170)%360} 95% 78%)" opacity=".9"/>${L}</svg>`}
const iso=`<svg class="iso" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 14 104 38 60 62 16 38Z" style="fill:var(--gold)" opacity=".85"/><path d="M16 38 60 62 60 108 16 84Z" style="fill:var(--gold)" opacity=".35"/><path d="M104 38 60 62 60 108 104 84Z" style="fill:var(--cyan)" opacity=".4"/><circle cx="60" cy="58" r="16" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2"/><ellipse cx="60" cy="58" rx="7" ry="16" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/></svg>`;
/* biểu đồ nhịp sự kiện */
function spark(key){const d=curated[key]||[],ys=d.map(e=>yr(e[0]));if(d.length<2||ys.some(y=>y==null))return'';const mn=Math.min(...ys),mxy=Math.max(...ys),sp=(mxy-mn)||1,W=300,H=70,pt=ys.map((y,i)=>[8+(y-mn)/sp*(W-16),H-10-i/(ys.length-1)*(H-24)]),ln=pt.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(''),f=y=>y<0?-y+' TCN':y;
return `<div class="spark"><small>Nhịp sự kiện đã biên soạn · ${f(mn)} → ${f(mxy)}</small><svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--ac)" stop-opacity=".45"/><stop offset="1" style="stop-color:var(--ac)" stop-opacity="0"/></linearGradient></defs><path class="sa" d="${ln}L${pt.at(-1)[0]} ${H}L${pt[0][0]} ${H}Z" fill="url(#sg)"/><path class="sl" pathLength="1" d="${ln}"/>${pt.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" data-t="${d[i][0]} · ${d[i][1]}"/>`).join('')}</svg></div>`}
const tip=document.createElement('div');tip.className='tip';B.append(tip);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.3});
/* mascot */
const MS=`<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--gold)"/><stop offset="1" style="stop-color:var(--cyan)"/></linearGradient></defs><path d="M28 30 36 8 48 22M52 22 64 8 72 30Z" fill="url(#mg)"/><ellipse cx="50" cy="60" rx="36" ry="34" fill="url(#mg)"/><ellipse cx="50" cy="70" rx="22" ry="20" fill="#fff" opacity=".25"/><g class="eyes"><circle cx="36" cy="50" r="11" fill="#fff"/><circle cx="64" cy="50" r="11" fill="#fff"/><circle class="pu" cx="36" cy="50" r="5" fill="#0b1d2d"/><circle class="pu" cx="64" cy="50" r="5" fill="#0b1d2d"/></g><path class="joy" d="M26 52q10-13 20 0M54 52q10-13 20 0" stroke="#0b1d2d" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M45 62h10l-5 9z" fill="#ffcf7a"/><ellipse class="wl" cx="20" cy="74" rx="9" ry="15" fill="url(#mg)" stroke="#0b1d2d" stroke-opacity=".25"/><ellipse class="wr" cx="80" cy="74" rx="9" ry="15" fill="url(#mg)" stroke="#0b1d2d" stroke-opacity=".25"/></svg>`;
const mas=document.createElement('div');mas.className='mas';mas.title='Sử Ký — linh vật của Atlas';mas.innerHTML=`<div class="say"></div>${MS}`;B.append(mas);
function say(t,ms=2800){const s=$('.say',mas);s.textContent=t;s.classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>s.classList.remove('on'),ms)}
function cheer(t){mas.classList.add('joy');say(t||'Tuyệt vời!');setTimeout(()=>mas.classList.remove('joy'),1600)}
mas.onclick=()=>{cheer('Cùng khám phá nào!');beep('pop')};
/* HUD, presence, nút lệnh trên header */
const tb=$('#themeBtn');let pn=4;
tb.insertAdjacentHTML('beforebegin',`<div class="live" title="Số liệu minh họa"><span class="av"><i style="--h:30"></i><i style="--h:190"></i><i style="--h:300"></i></span><u></u><span id="lvn">Đang có ${pn} người cùng xem</span></div><div class="hud" title="Điểm kinh nghiệm · chuỗi ngày học"></div><button class="cmdk" title="Bảng lệnh">⌘K</button>`);
const hud=$('.hud'),st=LS.g('st',{d:'',n:0}),td=new Date().toDateString();
if(st.d!==td){st.n=st.d===new Date(Date.now()-864e5).toDateString()?st.n+1:1;st.d=td;LS.s('st',st)}
function drawHud(){const p=xp%100;hud.innerHTML=`<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" class="rb"/><circle cx="18" cy="18" r="15" class="rf" style="stroke-dashoffset:${94.2*(1-p/100)}"/></svg><b>${Math.floor(xp/100)+1}</b><span>Lv · 🔥${st.n} ngày</span>`}drawHud();
function addXP(n,w){const l=Math.floor(xp/100);xp+=n;LS.s('xp',xp);drawHud();if(Math.floor(xp/100)>l){burst();beep('ok');toast(`Lên cấp ${l+2}!`,'🏆')}else toast(`+${n} XP · ${w}`,'⭐',2200)}
setInterval(()=>{pn=Math.max(2,Math.min(12,pn+(Math.random()<.5?-1:1)));$('#lvn').textContent=`Đang có ${pn} người cùng xem`},6000);
/* ambient theo giờ + màu nhấn */
const hr=new Date().getHours(),AM=hr>=5&&hr<10?['#7fd1e8','#ffe6a8','#9bb8ff','buổi sáng trong trẻo']:hr>=10&&hr<16?['#68b7c8','#9bd3b0','#d6ad60','ban ngày cân bằng']:hr>=16&&hr<19?['#ff9d5c','#ffcf7a','#d0687a','chiều vàng ấm']:['#3b5bdb','#5b3fa0','#0e7490','tối dịu mắt'];
['--b1','--b2','--b3'].forEach((v,i)=>R.style.setProperty(v,AM[i]));
const ACS=[['Vàng',40],['Ngọc',178],['Hồng',335],['Tím',262],['Lục',150]];
function applyAccent(){if(acc==null){R.style.removeProperty('--gold');return}const d=R.dataset.theme=='dark';R.style.setProperty('--gold',`hsl(${acc} ${d?62:75}% ${d?62:30}%)`)}
function setAcc(h){acc=h<0?null:h;LS.s('acc',acc);applyAccent();beep('pop');toast('Đã đổi màu nhấn','🎨',2000)}
/* đổi giao diện lan tỏa */
function toggleTheme(e){const nx=R.dataset.theme=='dark'?'light':'dark',go=()=>{setTheme(nx);applyAccent()};beep('pop');if(!document.startViewTransition||RM){go();return}
const x=e&&e.clientX!=null?e.clientX:innerWidth-60,y=e&&e.clientY!=null?e.clientY:30,r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
document.startViewTransition(go).ready.then(()=>R.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`]},{duration:650,easing:'ease-in-out',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})}
tb.onclick=toggleTheme;applyAccent();
/* dock */
B.insertAdjacentHTML('beforeend',`<div class="dock"><button data-a="snd" title="Âm thanh">${snd?'🔊':'🔇'}</button><button data-a="acc" title="Màu nhấn">🎨</button><div class="sw">${ACS.map(a=>`<button data-h="${a[1]}" style="background:hsl(${a[1]} 70% 55%)" title="${a[0]}"></button>`).join('')}<button data-h="-1" title="Mặc định">↺</button></div><button data-a="lay" title="Bố cục xếp dọc / song song">◧</button><button data-a="cmd" title="Bảng lệnh (Ctrl+K)">⌘</button></div>`);
const dock=$('.dock');
function toggleSnd(){snd=!snd;LS.s('snd',snd);$('[data-a=snd]').textContent=snd?'🔊':'🔇';beep('ok');toast(snd?'Đã bật âm thanh':'Đã tắt âm thanh',snd?'🔊':'🔇',1800)}
const lay=()=>{B.classList.toggle('wide');toast(B.classList.contains('wide')?'Bố cục xếp dọc':'Bố cục song song','◧',1800)};
dock.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.h!=null)return setAcc(+b.dataset.h);({snd:toggleSnd,acc:()=>dock.classList.toggle('open'),lay,cmd:cOpen})[b.dataset.a]?.()};
$('.cmdk').onclick=()=>cOpen();
/* hồ sơ bách khoa */
function openBook(){const k=aliases[selected]||selected,b=E[k];if(!b){toast('Quốc gia này chưa có mục từ trong e-book đã nạp','📖');return}
const ic=['📍','👥','⏳'],d=document.createElement('div');d.className='bk';d.innerHTML=`<div class="bkc"><button class="x" aria-label="Đóng">✕</button><div class="banner">${art(b.t)}<div class="bn"><small>Mục từ ${b.n} · Bộ sách điện tử bách khoa</small><h2>${b.t}</h2></div></div><div class="bkb"><p class="off">${b.o}</p><div class="bento">${b.r.map((r,i)=>`<div class="bc rise" style="--i:${i}"><h5>${ic[i]||'•'} ${r[0]}</h5><p>${r[1]}</p></div>`).join('')}</div>${b.im?`<figure role="img" aria-label="${b.im[0]}">${art(b.im[1]+b.n)}<figcaption>${b.im[1]}</figcaption></figure>`:''}${b.s.map((s,i)=>`<section class="rise" style="--i:${i+3}"><h4>${s[0]}</h4>${s[1]}</section>`).join('')}</div></div>`;
B.append(d);B.style.overflow='hidden';const c=()=>{d.remove();B.style.overflow=''};d.onclick=e=>{if(e.target==d||e.target.closest('.x'))c()};d._c=c;beep('pop');cheer('Cùng đọc nhé!')}
document.addEventListener('click',e=>{if(e.target.closest('[data-bk]'))openBook();if(e.target.closest('button,.event,summary,.chip2'))beep('click')});
/* bảng lệnh Ctrl+K */
B.insertAdjacentHTML('beforeend',`<div class="cmd" hidden><div class="cmdb"><input placeholder="Gõ lệnh hoặc tên quốc gia…" aria-label="Bảng lệnh"><ul></ul><div class="kh"><kbd>↑↓</kbd> chọn · <kbd>Enter</kbd> chạy · <kbd>Esc</kbd> đóng</div></div></div>`);
const cm=$('.cmd'),ci=$('.cmd input'),ul=$('.cmd ul');let ix=0,cl=[];
const jump=k=>{$(`.hub-tab[data-tab=${k}]`).click();$('#learningHub').scrollIntoView({behavior:'smooth'})};
const cmds=()=>[{t:'Đổi giao diện sáng/tối',i:'🌓',f:()=>toggleTheme()},{t:'Bật/tắt xoay địa cầu',i:'🌐',f:()=>$('#autoRotate').click()},{t:'Đặt lại góc nhìn địa cầu',i:'🧭',f:()=>$('#resetView').click()},{t:'Bật/tắt âm thanh',i:'🔊',f:toggleSnd},{t:'Đổi bố cục xếp dọc / song song',i:'◧',f:lay},{t:'Mở hồ sơ bách khoa quốc gia đang chọn',i:'📖',f:openBook},{t:'Bắn pháo giấy',i:'🎉',f:()=>{burst();cheer()}},
...[['lessons','Bài học lớp 6–12'],['games','Mini game'],['library','Thư viện lịch sử'],['progress','Thành tích']].map(a=>({t:a[1],i:'📚',s:'Học tập',f:()=>jump(a[0])})),...ACS.map(a=>({t:'Màu nhấn: '+a[0],i:'🎨',f:()=>setAcc(a[1])})),...Object.keys(curated).map(k=>({t:k,i:'📍',s:'Quốc gia',f:()=>openByKey(k)}))];
function cR(){const q=norm(ci.value);cl=cmds().filter(c=>norm(c.t+' '+(c.s||'')).includes(q)).slice(0,40);ix=Math.max(0,Math.min(ix,cl.length-1));ul.innerHTML=cl.map((c,i)=>`<li class="${i==ix?'a':''}" data-i="${i}"><span>${c.i}</span>${c.t}<small>${c.s||'Lệnh'}</small></li>`).join('')||'<li>Không có kết quả</li>';const a=$('.a',ul);a&&a.scrollIntoView({block:'nearest'})}
function cOpen(){cm.hidden=false;ci.value='';ix=0;cR();ci.focus();beep('pop')}const cC=()=>cm.hidden=true;
ci.oninput=()=>{ix=0;cR()};ul.onclick=e=>{const l=e.target.closest('li[data-i]');if(l){const c=cl[+l.dataset.i];cC();c.f()}};cm.onclick=e=>{if(e.target==cm)cC()};
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='k'){e.preventDefault();cm.hidden?cOpen():cC();return}
if(e.key=='Escape'){cC();const b=$('.bk');b&&b._c()}if(cm.hidden)return;if(e.key=='ArrowDown'){e.preventDefault();ix=Math.min(ix+1,cl.length-1);cR()}if(e.key=='ArrowUp'){e.preventDefault();ix=Math.max(ix-1,0);cR()}if(e.key=='Enter'){const c=cl[ix];if(c){cC();c.f()}}});
/* con trỏ tùy biến */
if(FINE&&!RM){const r=document.createElement('div');r.className='cur';r.innerHTML='<span></span>';B.append(r);let x=0,y=0;const lab=r.firstChild;
(function t(){x+=(mx-x)*.2;y+=(my-y)*.2;r.style.transform=`translate(${x}px,${y}px)`;requestAnimationFrame(t)})();
addEventListener('pointermove',()=>r.classList.add('on'),{passive:true});
document.addEventListener('pointerover',e=>{const t=e.target.closest&&e.target.closest('canvas,.event,.hub-card,button,summary,.spark circle,input,select');r.classList.toggle('big',!!t&&!t.matches('input,select'));lab.textContent=!t?'':t.matches('canvas')?'Kéo':t.matches('.event')?'Mở':t.matches('.hub-card')?'Xem':''})}
/* spotlight, tilt 3D + glare, nam châm, mắt linh vật */
const MG='.themebtn,.hub-tab,#resetView,#autoRotate,.hub-card button,.dock button,.cmdk,.bk-open';
addEventListener('pointermove',e=>{if(e.pointerType=='touch')return;mx=e.clientX;my=e.clientY;const T=e.target;if(T.closest){
const p=T.closest('.panel'),c=T.closest('.hub-card,.event,.fact');[p,c].forEach(el=>{if(!el)return;const b=el.getBoundingClientRect();el.style.setProperty('--mx',mx-b.left+'px');el.style.setProperty('--my',my-b.top+'px')});
if(FINE&&c&&c.matches('.hub-card,.fact')&&!c.querySelector('select,input')){const b=c.getBoundingClientRect();c.style.transform=`perspective(700px) rotateX(${(.5-(my-b.top)/b.height)*9}deg) rotateY(${((mx-b.left)/b.width-.5)*11}deg) scale(1.025)`}
const sc=T.closest('.spark circle');if(sc){tip.textContent=sc.dataset.t;tip.style.left=mx+14+'px';tip.style.top=my+14+'px';tip.classList.add('on')}else tip.classList.remove('on')}
if(!pr)pr=requestAnimationFrame(()=>{pr=0;if(FINE)$$(MG).forEach(el=>{const b=el.getBoundingClientRect(),dx=mx-(b.left+b.width/2),dy=my-(b.top+b.height/2);el.style.translate=Math.hypot(dx,dy)<80?`${dx*.22}px ${dy*.22}px`:''});const m=mas.getBoundingClientRect(),dx=mx-(m.left+m.width/2),dy=my-(m.top+m.height/2),d=Math.min(3.6,Math.hypot(dx,dy)/40),a=Math.atan2(dy,dx),s=$('svg',mas);s.style.setProperty('--px',Math.cos(a)*d+'px');s.style.setProperty('--py',Math.sin(a)*d+'px')})},{passive:true});
document.addEventListener('pointerout',e=>{const t=e.target.closest&&e.target.closest('.hub-card,.fact');if(t&&!t.contains(e.relatedTarget))t.style.transform=''});
/* cuộn: parallax, tiến trình, trọng lượng chữ */
addEventListener('scroll',()=>{if(sr)return;sr=requestAnimationFrame(()=>{sr=0;const y=scrollY,h=R.scrollHeight-innerHeight;R.style.setProperty('--sy',y);R.style.setProperty('--sp',h>0?y/h:0);R.style.setProperty('--sw',Math.round(560+Math.min(y,600)*.35))})},{passive:true});
/* stagger + trang trí hồ sơ + theo dõi game */
const hubEl=$('#hubContent'),prof=$('#profile'),quick=$('#quickCountries'),seen=new WeakSet();let lastCL=0;
function stag(){$$('#profile .event,#profile .fact,#hubContent .hub-card,#hubContent .lesson-body,#hubContent .game-stat span').forEach(el=>{if(el.dataset.s)return;el.dataset.s=1;el.classList.add('rise');el.style.setProperty('--i',Math.min([...el.parentElement.children].indexOf(el),14))})}
function decorate(){obs.disconnect();const key=aliases[selected]||selected;
if(selected&&!$('.banner',prof)){prof.insertAdjacentHTML('afterbegin',`<div class="banner">${art(selected)}<div class="bn"><small>${(curated[key]||[]).length} mốc lịch sử</small><b>${selected}</b></div>${E[key]?'<button class="bk-open" data-bk>📖 Hồ sơ bách khoa</button>':''}</div>`);const f=$('.facts',prof);f&&f.insertAdjacentHTML('afterend',spark(key));const sp=$('.spark',prof);sp&&io.observe(sp)}
else if(!selected){const e=$('.empty',prof);e&&!$('.iso',e)&&e.insertAdjacentHTML('afterbegin',iso)}
stag();$$('button',quick).forEach(b=>{b.style.setProperty('--h',hue(b.dataset.country));b.classList.toggle('on',!!selected&&(b.dataset.country==selected||b.dataset.country==key))});
const gs=$('#gameStage');if(gs){if(gs.textContent.includes('Hoàn thành thử thách')){if(!gs.dataset.done){gs.dataset.done=1;burst();beep('ok');addXP(25,'Hoàn thành thử thách');cheer('Xuất sắc!')}}else delete gs.dataset.done}
$$('.fb.ok',hubEl).forEach(f=>{if(seen.has(f))return;seen.add(f);const b=f.getBoundingClientRect();burst(b.left+b.width/2,b.top,28);beep('ok');addXP(10,'Trả lời đúng');cheer('Chính xác!')});
$$('.fb.bad',hubEl).forEach(f=>{if(seen.has(f))return;seen.add(f);beep('bad');say('Không sao, đọc phần giải thích nhé!')});
if(typeof completedLessons!='undefined'){if(completedLessons.length>lastCL){burst();addXP(20,'Hoàn thành bài học')}lastCL=completedLessons.length}
go()}
const obs=new MutationObserver(()=>decorate());
function go(){obs.observe(prof,{childList:true});obs.observe(hubEl,{childList:true,subtree:true});obs.observe(quick,{childList:true})}
/* chuyển cảnh chia sẻ khi mở quốc gia */
const _cc=window.chooseCountry;
window.chooseCountry=function(n){if(!n)return;const a=arguments,run=()=>{_cc.apply(null,a)};beep('pop');
if(document.startViewTransition&&!RM){try{document.startViewTransition(()=>{run();decorate()})}catch(e){run()}}else run();
toast(`Mở hồ sơ <b>${n}</b>`,'📍',2400);say(`Chào ${n}!`)};
/* skeleton bản đồ + khởi động */
const gv=$('#globeViz');if(gv){gv.insertAdjacentHTML('beforeend','<div class="skel"><b>Đang dựng địa cầu…</b></div>');const sk=$('.skel',gv),done=()=>{sk.classList.add('off');setTimeout(()=>sk.remove(),700)};
new MutationObserver((m,o)=>{const t=$('#loadStatus').textContent;if(/sẵn sàng|chưa tải được|Không tải|Lỗi/.test(t)){done();o.disconnect()}}).observe($('#loadStatus'),{childList:true,characterData:true,subtree:true});setTimeout(done,2500)}
$('.intro').classList.add('rise');
$('#countrySearch').addEventListener('focus',()=>{mas.classList.add('shy');say('Mình không nhìn lén đâu 🙈')});$('#countrySearch').addEventListener('blur',()=>mas.classList.remove('shy'));
decorate();
setTimeout(()=>say('Xin chào! Chọn một quốc gia trên địa cầu nhé 🌍',4500),1200);
setTimeout(()=>toast(`Chế độ ambient: ${AM[3]}. Nhấn <kbd>Ctrl</kbd>+<kbd>K</kbd> để mở bảng lệnh`,'🎹',5200),2200);
})();
