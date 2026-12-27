
(()=>{
const main=document.querySelector('main'),hubEl=document.getElementById('learningHub');
const el=(tag,id,html)=>{const e=document.createElement(tag);e.id=id;e.innerHTML=html;return e};
const home=el('section','atlasHome','<h1>Chọn khu vực</h1><div class="cards"><button data-v="lessons">📚 Bài học<small>Học và tích điểm</small></button><button data-v="gacha">🎁 Gacha<small>Sắp ra mắt</small></button><button data-v="arena">⚔️ Đấu trường<small>Sắp ra mắt</small></button></div>');
const soon=el('section','soon','');main.prepend(home,soon);
const side=el('nav','side',[['home','🏠 Trang chính'],['friends','🔍 Tìm bạn bè'],['battle','🎯 Solo'],['progress','🏆 Thành tích'],['rank','📊 Bảng Rank']].map(([v,n])=>`<button data-v="${v}">${n}</button>`).join('')+'<div id="pts"></div>');
document.querySelector('header').after(side);
document.addEventListener('click',e=>{if(e.target.id==='toAcc'){e.stopPropagation();leave()}},true);
const key=()=>{let u=null;try{u=localStorage.getItem('historyAtlasSessionUser')}catch(e){}return 'atlasDone:'+(u||'guest')};
const load=()=>{try{completedLessons=JSON.parse(localStorage.getItem(key()))||[]}catch(e){}document.getElementById('pts').textContent=`🪙 ${completedLessons.length*5} điểm`};
const open0=openLesson;
openLesson=i=>{load();open0(i);const b=document.getElementById('markLesson');if(!completedLessons.includes(i))b.textContent='Đánh dấu đã học (+5 điểm)';b.onclick=()=>{load();if(!completedLessons.includes(i))completedLessons.push(i);try{localStorage.setItem(key(),JSON.stringify(completedLessons))}catch(e){}openLesson(i)}};
const prog0=renderProgress;
renderProgress=()=>{load();prog0();hub.insertAdjacentHTML('afterbegin',`<h2>🪙 ${completedLessons.length*5} điểm</h2><p>Mỗi bài học hoàn thành được 5 điểm. Điểm sẽ dùng cho Gacha ở bản cập nhật sau.</p>`)};
function show(v){
 load();document.body.dataset.view=v;
 const social=['friends','battle','rank','account'].includes(v);
 [...main.children].forEach(c=>{let on=v==='home'?c===home:v==='gacha'||v==='arena'?c===soon:social?c.id==='knowledgeSocial':v==='progress'?c===hubEl:c!==home&&c!==soon&&c.id!=='knowledgeSocial';c.toggleAttribute('data-off',!on)});
 soon.innerHTML=`<h1>${v==='gacha'?'🎁 Gacha':'⚔️ Đấu trường'}</h1><h2>Coming soon</h2><p>Sẽ ra mắt ở bản cập nhật sau.</p>`;
 if(social)document.querySelector(`#socialTabs [data-page="${v}"]`)?.click();
 if(v==='progress'||v==='lessons'){hubTab=v==='progress'?'progress':'lessons';renderHub()}
 hubEl.querySelector('.hub-tabs').style.display=v==='progress'?'none':'';
 hubEl.querySelector('[data-tab=progress]').style.display='none';
 side.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));
 scrollTo(0,0);window.dispatchEvent(new Event('resize'));
}
document.querySelectorAll('#side [data-v],#atlasHome [data-v]').forEach(b=>b.onclick=()=>show(b.dataset.v));
const box=document.querySelector('.allcountries');
box.insertAdjacentHTML('beforeend','<input id="cfind" class="hub-input" placeholder="Gõ tên quốc gia..."><div id="letters"></div><div id="names"></div>');
const names=Object.keys(curated).sort((a,b)=>a.localeCompare(b)),find=document.getElementById('cfind'),letters=document.getElementById('letters'),list=document.getElementById('names');
let letter='V';
const draw=()=>{const q=norm(find.value);list.innerHTML=names.filter(n=>q?norm(n).includes(q):norm(n)[0]===letter.toLowerCase()).map(n=>`<button>${n}</button>`).join('')||'Không tìm thấy.';[...list.querySelectorAll('button')].forEach(b=>b.onclick=()=>{openByKey(b.textContent);document.getElementById('profile').scrollIntoView({behavior:'smooth'})});[...letters.children].forEach(b=>b.classList.toggle('on',!q&&b.textContent===letter))};
letters.innerHTML=[...new Set(names.map(n=>norm(n)[0].toUpperCase()))].map(l=>`<button>${l}</button>`).join('');
[...letters.children].forEach(b=>b.onclick=()=>{letter=b.textContent;find.value='';draw()});
find.oninput=draw;draw();show('home');
})();
