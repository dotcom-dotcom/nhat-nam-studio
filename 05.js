
(()=> {
 const $=s=>document.querySelector(s), root=$('#socialContent'), tabs=$('#socialTabs'), outerAuth=$('#outerAuth'), authRoot=$('#outerAuthContent');
 const STORE='historyAtlasCommunityDemoV1', BACKUP=STORE+'_backup', STORE_VERSION=2;
 let db={users:[],requests:[],friendships:[],matches:[]}, current=localStorage.getItem('historyAtlasSessionUser')||null, page='rank', battle=null, battleTimer=null, authMode='login';
 const validDB=x=>x&&typeof x==='object'&&Array.isArray(x.users)&&Array.isArray(x.requests)&&Array.isArray(x.friendships)&&Array.isArray(x.matches);
 // Khôi phục từ bản chính; nếu lỗi/thiếu dữ liệu thì thử bản sao dự phòng.
 try{
   const primary=JSON.parse(localStorage.getItem(STORE)||'null');
   const backup=JSON.parse(localStorage.getItem(BACKUP)||'null');
   if(validDB(primary)) db={...db,...primary};
   else if(validDB(backup)) db={...db,...backup};
   db.users=db.users.filter(x=>x&&x.id&&x.username);
 }catch(e){
   try{const backup=JSON.parse(localStorage.getItem(BACKUP)||'null');if(validDB(backup))db={...db,...backup}}catch(_){}
 }
 const save=()=>{
   try{
     const payload=JSON.stringify(db);
     localStorage.setItem(BACKUP,payload);
     localStorage.setItem(STORE,payload);
     return true;
   }catch(e){show('Không thể lưu: bộ nhớ trình duyệt có thể đã đầy hoặc bị chặn. Hãy xuất bản sao lưu và giải phóng dung lượng.');return false}
 };
 const exportBackup=()=>{
   const data={app:'HISTORY_ATLAS_COMMUNITY',version:STORE_VERSION,exportedAt:new Date().toISOString(),data:db};
   const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
   const url=URL.createObjectURL(blob),a=document.createElement('a');
   a.href=url;a.download='history-atlas-backup-'+new Date().toISOString().slice(0,10)+'.json';
   document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
   show('Đã xuất bản sao lưu. Hãy cất file JSON ở nơi an toàn và không chia sẻ cho người khác.');
 };
 const importBackup=file=>{
   if(!file)return;
   const reader=new FileReader();
   reader.onload=()=>{
     try{
       const raw=JSON.parse(reader.result),incoming=raw?.data||raw;
       if(!validDB(incoming))throw Error('Định dạng không hợp lệ');
       const users=[...db.users],ids=new Set(users.map(u=>u.id)),names=new Set(users.map(u=>String(u.username).toLowerCase()));
       let added=0;
       for(const u of incoming.users){
         if(!u||!u.id||!u.username)continue;
         if(ids.has(u.id)||names.has(String(u.username).toLowerCase()))continue;
         users.push(u);ids.add(u.id);names.add(String(u.username).toLowerCase());added++;
       }
       const mergeUnique=(a,b,key)=>{const seen=new Set(a.map(x=>JSON.stringify(key(x))));for(const x of b){const k=JSON.stringify(key(x));if(!seen.has(k)){a.push(x);seen.add(k)}}return a};
       db.users=users;
       db.requests=mergeUnique(db.requests,incoming.requests||[],x=>[x.from,x.to]);
       db.friendships=mergeUnique(db.friendships,incoming.friendships||[],x=>[...(x||[])].sort());
       db.matches=mergeUnique(db.matches,incoming.matches||[],x=>[x.user,x.score,x.correct,x.wrong,x.blank,x.date||'']);
       save();render();show('Đã nhập bản sao lưu. Thêm '+added+' tài khoản mới; tài khoản trùng ID/Username được giữ nguyên để tránh ghi đè.');
     }catch(e){show('Không thể nhập file: file JSON không đúng định dạng HISTORY EAB.')}
   };
   reader.readAsText(file);
 };
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const show=(m)=>{const host=me()?root:authRoot;let n=host?.querySelector('#socialNotice');if(!n&&host){n=document.createElement('div');n.id='socialNotice';n.className=me()?'social-status':'outer-auth-notice';host.prepend(n)}if(n)n.textContent=m};
 const me=()=>db.users.find(u=>u.id===current);
 const friends=()=>db.friendships.filter(f=>f.includes(current)).map(f=>f.find(x=>x!==current));
 const rating=u=>u?.rating??0;
 const badge=u=>u?.avatar||'🌍';
  const TIERS=[['Nghiệp dư',0,'🔰','Dưới 1.000'],['Đồng',1000,'🥉','1.000–1.499'],['Bạc',1500,'🥈','1.500–2.499'],['Vàng',2500,'🥇','2.500–3.499'],['Bạch kim',3500,'💠','3.500–4.499'],['Cao thủ',4500,'⚔️','4.500–5.499'],['Đại cao thủ',5500,'🛡️','5.500–13.499'],['Huyền thoại',13500,'👑','13.500–18.999'],['Siêu Huyền thoại',19000,'🌟','19.000–24.999'],['Immortal',25000,'♾️','Từ 25.000']];
  const tier=u=>[...TIERS].reverse().find(t=>rating(u)>=t[1])||TIERS[0];
  const tierName=u=>`${tier(u)[2]} ${tier(u)[0]}`;
  const tierNext=u=>{const n=TIERS.find(t=>t[1]>rating(u));return n?`Còn ${n[1]-rating(u)} điểm để lên ${n[0]}`:'Bạn đang ở rank cao nhất'};
 const field=(label,id,type='text',placeholder='')=>`<div class="social-field"><label for="${id}">${label}</label><input id="${id}" type="${type}" placeholder="${placeholder}" autocomplete="off"></div>`;
 const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
 const legacy=async(pw,salt)=>crypto?.subtle?hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(pw+':'+salt))):btoa(unescape(encodeURIComponent(pw+':'+salt)));
 const hash=async(pw,salt)=>{if(!crypto?.subtle)return null;const e=new TextEncoder(),k=await crypto.subtle.importKey('raw',e.encode(pw),'PBKDF2',false,['deriveBits']);return 'p2$'+hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode(salt),iterations:210000},k,256))};
 const verify=async(pw,u)=>{if(String(u.passHash).startsWith('p2$'))return await hash(pw,u.salt)===u.passHash;if(await legacy(pw,u.salt)!==u.passHash)return false;const h=await hash(pw,u.salt);if(h){u.passHash=h;save()}return true};
 const genId=()=>{let n=1;const used=new Set(db.users.map(u=>u.id));while(n<9999999999&&used.has(String(n).padStart(10,'0')))n++;return n>9999999999?null:String(n).padStart(10,'0')};
 function renderAccount(){
  const u=me();
  if(u&&!document.body.classList.contains('eab-onboarding-login')){authRoot.innerHTML='';return}
  const register=authMode==='register';
  authRoot.innerHTML=`<div class="eab-auth-panel" aria-label="${register?'Tạo tài khoản':'Đăng nhập'}">
    <h2><span class="eab-auth-user">${register?'✦':'♟'}</span>${register?'Tạo tài khoản':'Đăng nhập'}</h2>
    ${register?`${field('Tên tài khoản','regUser','text','Tên đăng nhập duy nhất')}${field('Mật khẩu','regPass','password','Ít nhất 8 ký tự')}${field('Tên hiển thị (không bắt buộc)','regDisplay','text','Tên sẽ hiển thị trong game')}<button class="eab-auth-primary" id="registerBtn">Tạo tài khoản <span>➜</span></button><p class="eab-auth-switch">Đã có tài khoản? <button type="button" id="showLogin">Đăng nhập</button></p>`:
    `${field('ID 10 chữ số hoặc Username','loginName','text','Tên tài khoản hoặc ID')}${field('Mật khẩu','loginPass','password','Mật khẩu của bạn')}<div class="eab-auth-options"><span>Lưu trên trình duyệt này · Đừng dùng mật khẩu thật</span></div><button class="eab-auth-primary" id="loginBtn">➜ &nbsp; Đăng nhập</button><p class="eab-auth-switch">Chưa có tài khoản? <button type="button" id="showRegister">Đăng ký tài khoản</button></p>`}
    <button class="outer-auth-guest" id="guestBtn">Vào game không cần tài khoản</button>
    <div class="eab-auth-foot">HISTORY EAB <span>✦</span> EDUCATION AND BATTLE</div>
  </div>`;
  const showMode=mode=>{authMode=mode;renderAccount()};
  $('#showRegister')?.addEventListener('click',()=>showMode('register'));
  $('#showLogin')?.addEventListener('click',()=>showMode('login'));
  $('#guestBtn')?.addEventListener('click',()=>{guest=true;try{sessionStorage.setItem('atlasGuest','1')}catch(e){}render();finishOnboarding()});
  $('#registerBtn')?.addEventListener('click',async()=>{const username=$('#regUser').value.trim(),pw=$('#regPass').value,display=$('#regDisplay').value.trim();if(!/^[a-zA-Z0-9_.-]{3,20}$/.test(username))return show('Username: 3–20 ký tự, chỉ gồm chữ, số, dấu chấm, gạch dưới hoặc gạch ngang.');if(db.users.some(u=>u.username.toLowerCase()===username.toLowerCase()))return show('Username đã tồn tại. Hãy chọn tên khác.');if(pw.length<8)return show('Mật khẩu cần ít nhất 8 ký tự.');const id=genId();if(!id)return show('Đã hết ID khả dụng.');const salt=Math.random().toString(36).slice(2),passHash=await hash(pw,salt);if(!passHash)return show('Trình duyệt này không hỗ trợ mã hóa an toàn. Hãy mở bằng Chrome, Edge hoặc Firefox bản mới.');const u={id,username,display:display||username,avatar:'🧭',salt,passHash,rating:0,wins:0,losses:0,draws:0,matches:0};db.users.push(u);current=id;localStorage.setItem('historyAtlasSessionUser',id);save();render();show('Tạo tài khoản thành công. ID của bạn: '+id);finishOnboarding()});
  $('#loginBtn')?.addEventListener('click',async()=>{const name=$('#loginName').value.trim(),pw=$('#loginPass').value;const u=db.users.find(x=>x.id===name||x.username.toLowerCase()===name.toLowerCase());if(!u||!await verify(pw,u))return show('Thông tin đăng nhập không chính xác.');current=u.id;localStorage.setItem('historyAtlasSessionUser',u.id);render();show('Đăng nhập thành công.');finishOnboarding()});
  $('#loginPass')?.addEventListener('keydown',e=>{if(e.key==='Enter')$('#loginBtn')?.click()});
  $('#regPass')?.addEventListener('keydown',e=>{if(e.key==='Enter')$('#registerBtn')?.click()});
}
function renderFriends(){if(!me()){root.innerHTML='<div class="social-card"><h3>BẠN BÈ</h3><p>Đăng nhập để tìm kiếm và kết bạn.</p><button id="toAcc">Đăng nhập</button></div>';$('#toAcc').onclick=()=>show('Hãy đăng nhập ở màn hình bên ngoài game để sử dụng tính năng này.');return}
 const fs=friends(),incoming=db.requests.filter(r=>r.to===current),outgoing=db.requests.filter(r=>r.from===current);
 root.innerHTML=`<div class="social-grid"><article class="social-card"><h3>TÌM NGƯỜI DÙNG</h3>${field('Tìm theo ID, Username hoặc tên hiển thị','friendSearch','text','Nhập thông tin tìm kiếm')}<div id="friendResults" class="social-list"></div></article><article class="social-card"><h3>BẠN BÈ (${fs.length})</h3><div class="social-list">${fs.map(id=>{const u=db.users.find(x=>x.id===id);return u?`<div class="social-user"><div><b>${badge(u)} ${esc(u.display)}</b><small>@${esc(u.username)} · ${u.id} · Rating ${rating(u)}</small></div><button data-unfriend="${id}">Hủy bạn</button></div>`:''}).join('')||'<p class="social-muted">Chưa có bạn bè.</p>'}</div></article><article class="social-card"><h3>LỜI MỜI ĐÃ NHẬN (${incoming.length})</h3><div class="social-list">${incoming.map(r=>{const u=db.users.find(x=>x.id===r.from);return `<div class="social-user"><div><b>${esc(u?.display||u?.username)}</b><small>${u?.id||''}</small></div><span><button data-accept="${r.from}">Chấp nhận</button> <button data-reject="${r.from}">Từ chối</button></span></div>`}).join('')||'<p class="social-muted">Không có lời mời mới.</p>'}</div></article><article class="social-card"><h3>LỜI MỜI ĐÃ GỬI (${outgoing.length})</h3><p>${outgoing.map(r=>db.users.find(u=>u.id===r.to)?.username||r.to).join(', ')||'Chưa gửi lời mời nào.'}</p></article></div>`;
 const draw=()=>{const q=$('#friendSearch').value.trim().toLowerCase();const hits=db.users.filter(u=>u.id!==current&&q&&(u.id.includes(q)||u.username.toLowerCase().includes(q)||u.display.toLowerCase().includes(q))).slice(0,10);$('#friendResults').innerHTML=hits.map(u=>{const isF=fs.includes(u.id),sent=db.requests.some(r=>r.from===current&&r.to===u.id);return `<div class="social-user"><div><b>${badge(u)} ${esc(u.display)}</b><small>@${esc(u.username)} · ID ${u.id} · Rating ${rating(u)} · ${u.matches} trận</small></div>${isF?'<span>Bạn bè</span>':sent?'<span>Đã gửi</span>':`<button data-add="${u.id}">Kết bạn</button>`}</div>`}).join('')||'<p class="social-muted">Nhập từ khóa để tìm tài khoản đã đăng ký trên trình duyệt này.</p>';$('#friendResults').querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{db.requests.push({from:current,to:b.dataset.add});save();renderFriends();show('Đã gửi lời mời kết bạn.')})};
 $('#friendSearch').oninput=draw;draw();
 $('#friendSearch').onkeydown=e=>{if(e.key!=='Enter')return;const q=e.target.value.trim().toLowerCase();const u=db.users.find(x=>x.username.toLowerCase()===q);
  if(!u)return show('Không tìm thấy tài khoản này.');if(u.id===current)return show('Đây là tài khoản của bạn.');if(friends().includes(u.id))return show('Hai bạn đã là bạn bè.');
  if(db.requests.some(r=>r.from===u.id&&r.to===current))return show('Người này đã mời bạn, hãy bấm Chấp nhận.');
  if(!db.requests.some(r=>r.from===current&&r.to===u.id)){db.requests.push({from:current,to:u.id});save();renderFriends()}show('Đã gửi lời mời đến @'+u.username)};
 root.querySelectorAll('[data-accept]').forEach(b=>b.onclick=()=>{const id=b.dataset.accept;db.requests=db.requests.filter(r=>!(r.from===id&&r.to===current));db.friendships.push([current,id]);(db.notices=db.notices||[]).push({to:id,text:'Đã kết bạn thành công với @'+me().username+'!'});save();show('Đã kết bạn thành công!');renderFriends()});
 root.querySelectorAll('[data-reject]').forEach(b=>b.onclick=()=>{const id=b.dataset.reject;db.requests=db.requests.filter(r=>!(r.from===id&&r.to===current));save();renderFriends()});
 root.querySelectorAll('[data-unfriend]').forEach(b=>b.onclick=()=>{const id=b.dataset.unfriend;db.friendships=db.friendships.filter(f=>!f.includes(id)||!f.includes(current));save();renderFriends()});
 }
 const sampleQ=[
 ['Thủ đô của Nhật Bản là thành phố nào?',['Kyoto','Tokyo','Osaka','Hiroshima'],1,'Tokyo là thủ đô và trung tâm chính trị của Nhật Bản.'],
 ['Quốc gia nào có hình dáng thường được ví như chiếc ủng?',['Hy Lạp','Tây Ban Nha','Ý','Bồ Đào Nha'],2,'Bán đảo Ý thường được ví với hình chiếc ủng.'],
 ['Ai Cập nằm chủ yếu trên châu lục nào?',['Châu Phi','Châu Âu','Châu Á','Châu Đại Dương'],0,'Phần lớn lãnh thổ Ai Cập nằm ở đông bắc châu Phi; bán đảo Sinai thuộc châu Á.'],
 ['Thủ đô của Canada là gì?',['Toronto','Vancouver','Ottawa','Montreal'],2,'Ottawa là thủ đô của Canada.'],
 ['Quốc gia nào có quốc kỳ hình lá phong?',['Australia','Canada','Đan Mạch','Thụy Sĩ'],1,'Lá phong đỏ là biểu tượng nổi bật trên quốc kỳ Canada.'],
 ['Brazil thuộc khu vực nào?',['Trung Mỹ','Nam Mỹ','Bắc Mỹ','Caribe'],1,'Brazil là quốc gia có diện tích lớn nhất Nam Mỹ.'],
 ['Thủ đô của Australia là thành phố nào?',['Sydney','Melbourne','Canberra','Perth'],2,'Canberra là thủ đô Australia, không phải Sydney hay Melbourne.'],
 ['Dãy núi Himalaya nằm ở châu lục nào?',['Châu Phi','Châu Á','Châu Âu','Nam Mỹ'],1,'Himalaya nằm ở châu Á và có đỉnh Everest.'],
 ['Quốc gia nào nổi tiếng với kim tự tháp Giza?',['Mexico','Ai Cập','Ấn Độ','Iraq'],1,'Quần thể kim tự tháp Giza nằm gần Cairo, Ai Cập.'],
 ['Thủ đô của Việt Nam là gì?',['Huế','TP. Hồ Chí Minh','Đà Nẵng','Hà Nội'],3,'Hà Nội là thủ đô của Việt Nam.'],
 ['Quốc gia nào có thủ đô là Seoul?',['Trung Quốc','Hàn Quốc','Triều Tiên','Mông Cổ'],1,'Seoul là thủ đô của Hàn Quốc.'],
 ['Đồng tiền yên (yen) được sử dụng ở đâu?',['Nhật Bản','Thái Lan','Hàn Quốc','Singapore'],0,'Yên là đơn vị tiền tệ của Nhật Bản.'],
 ['Quốc gia nào có diện tích lớn nhất thế giới?',['Canada','Trung Quốc','Nga','Hoa Kỳ'],2,'Nga là quốc gia có diện tích lớn nhất thế giới.'],
 ['Thủ đô của Pháp là gì?',['Lyon','Paris','Marseille','Nice'],1,'Paris là thủ đô của Pháp.'],
 ['New Zealand nằm ở khu vực nào?',['Châu Đại Dương','Châu Âu','Châu Phi','Nam Á'],0,'New Zealand là quốc đảo thuộc khu vực châu Đại Dương.'],
 ['Quốc gia nào có thủ đô là Bangkok?',['Lào','Campuchia','Thái Lan','Myanmar'],2,'Bangkok là thủ đô của Thái Lan.'],
 ['Đảo quốc Iceland thuộc châu lục nào?',['Châu Á','Châu Âu','Châu Phi','Nam Mỹ'],1,'Iceland là một quốc đảo ở Bắc Đại Tây Dương, thuộc châu Âu.'],
 ['Thủ đô của Argentina là gì?',['Lima','Santiago','Buenos Aires','Bogotá'],2,'Buenos Aires là thủ đô của Argentina.'],
 ['Quốc gia nào giáp Việt Nam ở phía tây?',['Lào','Nhật Bản','Philippines','Indonesia'],0,'Lào nằm ở phía tây Việt Nam; Campuchia nằm về phía tây nam.'],
 ['Địa danh Machu Picchu thuộc quốc gia nào?',['Chile','Peru','Bolivia','Ecuador'],1,'Machu Picchu là di tích Inca nổi tiếng ở Peru.']
 ];
 function renderBattle(){
  if(!me()){root.innerHTML='<div class="social-card"><h3>SOLO / ĐẤU NHÓM</h3><p>Đăng nhập để chơi và lưu thành tích cá nhân.</p><button id="toAcc">Đăng nhập</button></div>';$('#toAcc').onclick=()=>show('Hãy đăng nhập ở màn hình bên ngoài game để sử dụng tính năng này.');return}
  if(!battle){root.innerHTML=`<div class="social-grid"><article class="social-card"><h3>🌍 THỬ THÁCH QUỐC GIA</h3><p>Trả lời nhanh câu hỏi về thủ đô, địa lý và biểu tượng các quốc gia. Mỗi câu có đồng hồ đếm ngược riêng!</p><div class="social-field"><label>Chế độ chơi</label><select id="playerCount"><option value="1">Solo · 1 người</option><option value="3">Đấu nhóm · 3 người</option><option value="4">Đấu nhóm · 4 người</option><option value="5">Đấu nhóm · 5 người</option></select></div><div class="social-field"><label>Thời gian mỗi câu</label><select id="questionTime"><option value="10">10 giây · Nhanh</option><option value="15" selected>15 giây · Tiêu chuẩn</option><option value="20">20 giây · Thoải mái</option><option value="30">30 giây · Thử thách kiến thức</option></select></div><div class="social-field"><label>Số câu hỏi</label><select id="battleCount"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></div><div id="playerNames"></div><div class="social-actions"><button id="createRoom">🚀 Bắt đầu chơi</button></div></article><article class="social-card"><h3>🎯 LUẬT CHƠI</h3><div class="social-question"><b>Solo</b><p>Chơi một mình, tích điểm và xem kết quả sau khi hoàn thành.</p></div><div class="social-question"><b>Đấu nhóm 3–5 người</b><p>Chơi luân phiên trên cùng thiết bị. Mỗi người trả lời cùng bộ câu hỏi; điểm số sẽ được so sánh ở bảng kết quả.</p></div><p class="social-muted">Mẹo: trả lời đúng được 5 điểm. Hết giờ hoặc trả lời sai không được điểm.</p></article></div>`;
   const nameFields=()=>{const n=Number($('#playerCount').value);$('#playerNames').innerHTML=n===1?'<p class="social-muted">Tên người chơi: '+esc(me().display||me().username)+'</p>':Array.from({length:n},(_,i)=>`<div class="social-field"><label>Người chơi ${i+1}</label><input class="player-name" maxlength="24" value="${i===0?esc(me().display||me().username):'Người chơi '+(i+1)}" placeholder="Tên người chơi ${i+1}"></div>`).join('')};$('#playerCount').onchange=nameFields;nameFields();
   $('#createRoom').onclick=()=>{const n=Number($('#playerCount').value),names=n===1?[me().display||me().username]:[...root.querySelectorAll('.player-name')].map((x,i)=>x.value.trim()||'Người chơi '+(i+1));const count=Number($('#battleCount').value),pool=[...sampleQ].sort(()=>Math.random()-.5);battle={players:names.map(name=>({name,answers:{},score:0,correct:0})),player:0,questions:pool.slice(0,count).map((q,i)=>({...q,id:i})),index:0,seconds:Number($('#questionTime').value),left:Number($('#questionTime').value),level:1};if(battleTimer)clearInterval(battleTimer);renderBattle();startQuestionClock()};return}
  const q=battle.questions[battle.index],player=battle.players[battle.player],answered=player.answers[q.id]!==undefined;
  root.innerHTML=`<div class="social-card"><div class="social-stat"><div><strong>${battle.player+1}/${battle.players.length}</strong><span>Lượt người chơi</span></div><div><strong>${battle.index+1}/${battle.questions.length}</strong><span>Câu hỏi</span></div><div><strong id="battleClock">${battle.left}s</strong><span>Thời gian còn lại</span></div></div><div class="social-question"><div class="social-muted">${battle.players.length===1?'SOLO':'ĐẤU NHÓM'} · ĐẾN LƯỢT: ${esc(player.name.toUpperCase())}</div><h3>${esc(q[0])}</h3>${q[1].map((a,i)=>`<button class="social-option ${player.answers[q.id]===i?'chosen':''}" data-answer="${i}" ${answered?'disabled':''}>${'ABCD'[i]}. ${esc(a)}</button>`).join('')}<p class="social-muted">${answered?'Đã khóa câu trả lời.':`Chọn đáp án trước khi hết ${battle.seconds} giây.`}</p></div><div class="social-actions"><button id="skipQ">${battle.index===battle.questions.length-1?'Kết thúc lượt':'Bỏ qua câu'}</button><button id="cancelBattle">Thoát trò chơi</button></div></div>`;
  root.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{if(player.answers[q.id]!==undefined)return;player.answers[q.id]=Number(b.dataset.answer);if(Number(b.dataset.answer)===q[2]){player.score+=5;player.correct++}nextTurn()});
  $('#skipQ').onclick=()=>nextTurn();$('#cancelBattle').onclick=()=>{battle=null;if(battleTimer)clearInterval(battleTimer);battleTimer=null;renderBattle()};
 }
 function startQuestionClock(){if(battleTimer)clearInterval(battleTimer);battleTimer=setInterval(()=>{if(!battle){clearInterval(battleTimer);battleTimer=null;return}battle.left--;const clock=$('#battleClock');if(clock)clock.textContent=Math.max(0,battle.left)+'s';if(battle.left<=0)nextTurn()},1000)}
 function nextTurn(){if(!battle)return;const q=battle.questions[battle.index],p=battle.players[battle.player];if(p.answers[q.id]===undefined)p.answers[q.id]=-1;
  if(battle.player<battle.players.length-1){battle.player++}else{battle.player=0;battle.index++}
  if(battle.index>=battle.questions.length){finishBattle();return}battle.left=battle.seconds;renderBattle()}
 function finishBattle(){if(battleTimer)clearInterval(battleTimer);battleTimer=null;const finished=battle,ranked=[...finished.players].sort((a,b)=>b.score-a.score);const solo=finished.players.length===1;const u=me();if(solo){u.matches=(u.matches||0)+1;u.wins=(u.wins||0)+(ranked[0].correct>finished.questions.length/2?1:0);u.rating=rating(u)+Math.max(-10,Math.min(20,ranked[0].score/5|0));db.matches.push({id:Date.now(),user:current,correct:ranked[0].correct,wrong:finished.questions.length-ranked[0].correct,blank:0,score:ranked[0].score,level:1,date:new Date().toISOString()});save()}battle=null;root.innerHTML=`<div class="social-card"><h3>🏆 ${solo?'KẾT QUẢ SOLO':'BẢNG KẾT QUẢ ĐẤU NHÓM'}</h3><div class="social-grid">${ranked.map((p,i)=>`<article class="social-question"><div class="social-muted">${solo?'KẾT QUẢ':`HẠNG ${i+1}`}</div><h2>${i===0&&!solo?'🥇 ':''}${esc(p.name)}</h2><div class="social-stat"><div><strong>${p.score}</strong><span>Điểm</span></div><div><strong>${p.correct}</strong><span>Đúng</span></div><div><strong>${finished.questions.length-p.correct}</strong><span>Chưa đúng / bỏ qua</span></div></div></article>`).join('')}</div><h3>ĐÁP ÁN & KIẾN THỨC</h3>${finished.questions.map((q,i)=>`<div class="social-question"><b>${i+1}. ${esc(q[0])}</b><p>Đáp án đúng: <b>${esc(q[1][q[2]])}</b></p><p>${esc(q[3])}</p></div>`).join('')}<div class="social-actions"><button id="againBattle">🔁 Chơi lại</button><button id="backBattle">Quay lại chế độ</button></div></div>`;$('#againBattle').onclick=()=>renderBattle();$('#backBattle').onclick=()=>{battle=null;renderBattle()};show('Trò chơi đã hoàn thành!')}
 function renderRank(){const users=[...db.users].sort((a,b)=>rating(b)-rating(a));root.innerHTML=`<div class="social-card"><h3>BẢNG XẾP HẠNG RATING · THIẾT BỊ NÀY</h3><p class="social-muted">Hiển thị tài khoản đã lưu hoặc nhập trên trình duyệt này; chưa phải bảng xếp hạng trực tuyến.</p><table class="social-rank"><thead><tr><th>#</th><th>Người chơi</th><th>Rating</th><th>Trận</th><th>Thắng</th></tr></thead><tbody>${users.map((u,i)=>`<tr><td>${i+1}</td><td>${badge(u)} ${esc(u.display)}<br><small>@${esc(u.username)} · ${u.id}</small></td><td>${rating(u)}<br><small>${tierName(u)}</small></td><td>${u.matches||0}</td><td>${u.wins||0}</td></tr>`).join('')||'<tr><td colspan="5">Chưa có tài khoản nào.</td></tr>'}</tbody></table></div><div class="social-card" style="margin-top:12px"><h3>CÁC MỨC RANK</h3><table class="social-rank"><thead><tr><th>Rank</th><th>Rating</th></tr></thead><tbody>${TIERS.map(t=>`<tr${me()&&tier(me())===t?' style="background:#d6ad6033;font-weight:700"':''}><td>${t[2]} ${t[0]}</td><td>${t[3]}</td></tr>`).join('')}</tbody></table></div><div class="social-card" style="margin-top:12px"><h3>LỊCH SỬ GẦN ĐÂY</h3>${db.matches.slice(-10).reverse().map(m=>`<p>${esc(db.users.find(u=>u.id===m.user)?.username||m.user)} · ${m.score} điểm · đúng ${m.correct}, sai ${m.wrong}, bỏ ${m.blank}</p>`).join('')||'<p>Chưa có trận đấu.</p>'}</div>`}
 function go(p){page=p;tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.page===p));render()}
 window.__eabCinematicBoot=true;
 document.body.classList.add('eab-cinematic-boot');
 let guest=false;try{guest=sessionStorage.getItem('atlasGuest')==='1'}catch(e){}
 window.eabOpenLoginGate=()=>{
   if(!outerAuth)return;
   authMode='login';
   outerAuth.hidden=false;
   outerAuth.style.display='flex';
   document.body.classList.add('eab-auth-open','eab-onboarding-login');
   document.body.style.overflow='hidden';
   renderAccount();
 };
 function finishOnboarding(){
   window.dispatchEvent(new CustomEvent('eab-auth-complete'));
 }
 function syncAuthShell(){
   // The cinematic onboarding flow owns the first screens. Do not let the
   // original auth gate appear underneath/before HNH Studio.
   if(window.__eabCinematicBoot){
     if(outerAuth)outerAuth.hidden=true;
     document.body.classList.remove('eab-auth-open','eab-onboarding-login');
     document.body.style.overflow='';
     return;
   }
   const locked=!me()&&!guest;
   if(outerAuth)outerAuth.hidden=!locked;
   document.body.classList.toggle('eab-auth-open',locked);
   document.body.style.overflow=locked?'hidden':'';
   if(locked)renderAccount();else if(authRoot)authRoot.innerHTML='';
 }
 function render(){
   syncAuthShell();
   if(!me()&&!guest)return;
   if(page==='friends')renderFriends();
   if(page==='battle')renderBattle();
   if(page==='rank')renderRank();
 }
 tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>go(b.dataset.page));
 render();
const notify=()=>{const mine=(db.notices||[]).filter(n=>n.to===current);if(!mine.length)return;db.notices=db.notices.filter(n=>n.to!==current);save();setTimeout(()=>alert(mine.map(n=>n.text).join('\n')),50)};
 notify();setInterval(notify,2000);
 window.showRatingReward=function(n){
  n=Number(n)||0;
  if(!n)return;
  const el=document.createElement('div');
  el.className='eab-rating-reward';
  el.textContent=`+${n} Rating`;
  document.body.appendChild(el);
  const burst=document.createElement('div');
  burst.className='eab-rating-burst';
  document.body.appendChild(burst);
  setTimeout(()=>{el.remove();burst.remove()},1250);
};
window.addPoints=n=>{const amount=Number(n)||0;const u=me();if(u){u.rating=rating(u)+amount;save();showRatingReward(amount);if(page!=='battle')render();return u.rating}let r=0;try{r=Number(localStorage.getItem('historyEabGuestRating')||0);if(!Number.isFinite(r))r=0;r+=amount;localStorage.setItem('historyEabGuestRating',String(r))}catch(e){r+=amount}showRatingReward(amount);if(page!=='battle')render();return r};
 addEventListener('storage',e=>{if(e.key!==STORE||!e.newValue)return;try{const d=JSON.parse(e.newValue);if(validDB(d)){db=d;if(page==='friends')renderFriends();notify()}}catch(_){}});
})();
