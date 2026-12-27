
(()=>{
 const root=document.getElementById('eabResourceLoader'); if(!root)return;
 const fill=document.getElementById('eabLoaderFill'),pct=document.getElementById('eabLoaderPercent'),label=document.getElementById('eabLoaderLabel'),stage=document.getElementById('eabLoaderStage'),enter=document.getElementById('eabLoaderEnter'),retry=document.getElementById('eabLoaderRetry');
 const steps=[...root.querySelectorAll('[data-step]')];
 const names=['INITIALIZING SYSTEM','LOADING HISTORY DATA','INITIALIZING WORLD GLOBE','VERIFYING INTERFACE'];
 const messages=['Đang khởi tạo hệ thống...','Đang nạp dữ liệu lịch sử...','Đang khởi tạo địa cầu tương tác...','Đang hoàn tất và kiểm tra giao diện...'];
 const DURATION=25000; let ready=false,finished=false,loadingStarted=false,studioTimer=null,transitioning=false;
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 function paint(started){
  if(!loadingStarted)return;
  const elapsed=Math.max(0,performance.now()-started);
  const raw=Math.min(99,elapsed/DURATION*99),v=Math.floor(raw*10)/10;
  fill.style.width=v+'%'; pct.textContent=Math.floor(v)+'%';
  const idx=v<25?0:v<50?1:v<78?2:3;
  label.textContent=names[idx]; stage.textContent=messages[idx];
  steps.forEach((el,i)=>{const thresholds=[20,45,75,99];el.classList.toggle('done',v>=thresholds[i]);el.classList.toggle('active',i===idx)});
  if(ready&&elapsed>=DURATION&&!finished){
   finished=true;fill.style.width='100%';pct.textContent='100%';label.textContent='READY TO EXPLORE';stage.textContent='Hoàn tất khởi tạo. Chuẩn bị mở HISTORY EAB...';
   steps.forEach(el=>{el.classList.add('done');el.classList.remove('active')});enter.hidden=false;
   root.classList.add('eab-loader-hidden');
   setTimeout(()=>{root.remove();document.getElementById('eabWelcome')?.classList.add('is-visible');},650);
   return;
  }
  requestAnimationFrame(()=>paint(started));
 }
 async function bootResources(){
  ready=false;
  if(document.readyState!=='complete')await new Promise(resolve=>window.addEventListener('load',resolve,{once:true}));
  try{if(document.fonts?.ready)await Promise.race([document.fonts.ready,wait(3000)])}catch(e){}
  const imgs=[...document.images];
  if(imgs.length)await Promise.race([Promise.all(imgs.map(im=>im.complete?Promise.resolve():new Promise(resolve=>{im.addEventListener('load',resolve,{once:true});im.addEventListener('error',resolve,{once:true});setTimeout(resolve,5000)}))),wait(5500)]);
  const globeDeadline=Date.now()+8000;
  while(Date.now()<globeDeadline&&!document.getElementById('eabOfflineGlobe'))await wait(120);
  ready=true;
 }
 function showResourceLoader(){
  if(loadingStarted)return;
  loadingStarted=true;finished=false;
  root.classList.remove('eab-loader-hidden');
  fill.style.width='0%';pct.textContent='0%';label.textContent=names[0];stage.textContent=messages[0];
  steps.forEach((el,i)=>{el.classList.remove('done','active');if(i===0)el.classList.add('active')});
  const started=performance.now();
  bootResources().catch(()=>{ready=true});
  requestAnimationFrame(()=>paint(started));
 }
 function showLogin(){
  if(transitioning)return; transitioning=true; if(studioTimer)clearTimeout(studioTimer);
  window.__eabCinematicBoot=false;
  const studio=document.getElementById('hnhStudioIntro');
  studio?.classList.remove('is-visible');
  setTimeout(()=>{
   studio?.remove();
   document.getElementById('eabWelcome')?.classList.remove('is-visible');
   document.body.classList.add('eab-onboarding-login');
   if(window.eabOpenLoginGate) window.eabOpenLoginGate();
   else { const login=document.getElementById('outerAuth'); if(login){login.hidden=false;login.style.display='flex';document.body.classList.add('eab-auth-open');} }
   transitioning=false;
  },700);
 }
 function startStudio(){
  const studio=document.getElementById('hnhStudioIntro');
  if(!studio)return showLogin();
  studio.classList.add('is-visible');
  studioTimer=setTimeout(showLogin,6200);
 }
 document.getElementById('hnhStudioSkip')?.addEventListener('click',showLogin,{once:true});
 window.addEventListener('eab-auth-complete',()=>{
  document.body.classList.remove('eab-onboarding-login');
  const login=document.getElementById('outerAuth');
  if(login){login.hidden=true;login.style.display='none';}
  document.body.classList.remove('eab-auth-open');document.body.style.overflow='';
  showResourceLoader();
 },{once:true});
 enter.addEventListener('click',()=>{ if(finished){root.classList.add('eab-loader-hidden');setTimeout(()=>{root.remove();document.getElementById('eabWelcome')?.classList.add('is-visible')},650)} });
 retry.addEventListener('click',()=>location.reload());
 window.addEventListener('error',()=>{if(loadingStarted&&!ready){stage.textContent='Một số thành phần gặp lỗi. Đang hoàn tất bước kiểm tra...';ready=true}},{once:true});
 // Studio is intentionally the first screen. Login comes next, then resource loading.
 requestAnimationFrame(startStudio);
 document.getElementById('eabWelcomeContinue')?.addEventListener('click',()=>{
   document.getElementById('eabWelcome')?.classList.remove('is-visible');
   document.body.classList.remove('eab-cinematic-boot');
   document.body.classList.add('eab-cinematic-ready');
   document.body.style.overflow='';
 });
})();
