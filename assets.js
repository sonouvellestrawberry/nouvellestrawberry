/* =========================================================
   사진 자동 불러오기
   assets 폴더에 정해진 이름으로 사진을 올리기만 하면 끝.
   (예: assets/단체사진.jpg, assets/재현.jpg, assets/앨범1.png)
   config.js의 ASSETS에 직접 적은 경로가 있으면 그게 먼저야.
   ========================================================= */
window.PHOTO_NAMES = function(){
  const L=[]; // [파일 이름, 종류, 키, 설명]
  const a=(name,kind,key,desc)=>L.push([T(name),kind,key,T(desc)]);
  // 배경
  a('잠금화면','wall','lockWallpaper','잠금화면 배경 (세로)');
  a('홈화면','wall','homeWallpaper','홈 화면 배경 (세로)');
  a('채팅배경','wall','chatWallpaper','톡 채팅방 배경 (선택)');
  // 프로필 사진: 캐릭터 이름 그대로
  ['me','ex','mg','hj','js','so','ca','cb','dy','sis','ec','pd'].forEach(k=>a(CAST[k].s,'avatar',k,CAST[k].n+' 프로필 사진 (정사각형)'));
  a('커플프사','photo','meNow','{me.s} 프사가 커플 사진일 때 + 비공개 인스타 프사');
  a('{ex.s}옛날프사','photo','exOld','{ex.s} 프로필 기록 속 사귈 때 프사');
  a('{ex.s}지금프사','photo','exNow','{ex.s} 지금 프사 (없으면 {ex.s} 프로필 사진을 씀)');
  // 우리 앨범
  ALBUM_US.forEach(([k,d,c],i)=>a('앨범'+(i+1),'photo',k,d+' · '+c));
  // 최근 항목
  RECENT.forEach((k,i)=>a('최근'+(i+1),'photo',k,(PCAP[k]||['',''])[1]));
  // 단서 · 회상
  a('스토리캡처','photo','shot1','{ex.s} 친한 친구 스토리 캡처. 종로 반지 가게 쇼윈도, D-17');
  a('삭제된사진','photo','sleep','최근 삭제된 항목. 잠든 {ex.s}');
  a('응급실','photo','er','회상. 2020년 11월 응급실 복도');
  a('현관','photo','door','회상. 2026년 5월 집 현관');
  a('단체사진','photo','group','1일차 단체사진 (가로 4:3, 사람 누르는 단서)');
  a('추억공간','photo','xroom','3일차 추억 공간 (가로 4:3, 물건 누르는 단서) + 그 데이트 배경');
  a('질투_라온','photo','date2','2일차 공유 앨범. {ex.s}와 {ca.s} 라온 데이트');
  a('질투_강릉','photo','date5','5일차 공유 앨범. {ex.s}와 {dy.s} 강릉');
  // 데이트 장소 배경
  [['라온','raon','2일차 라온 (식사권)'],['횟집','fish','2일차 바닷가 횟집'],['루프탑','roof','2일차 루프탑, 노을'],['분식','bunsik','2일차 분식집'],
   ['바다','sea','5일차 강릉 바다'],['거실','living','밤 거실 (설렘, 진실게임)'],['마당','yard','밤 마당 (X와의 20분)'],['카페','cafe','6일차 X 지목 데이트 카페']]
   .forEach(([n,k,d])=>a('장소_'+n,'photo','pl_'+k,d+' · 세로 전체 화면'));
  // 인스타
  IG_PUB.forEach((p,i)=>a('인스타'+(i+1),'photo',p.k,'공개 인스타 게시물: '+p.c));
  // 음악
  a('플리커버','photo','cover','음악 앱 플레이리스트 커버');
  a('데모커버','photo','demo','음악 앱 데모 곡 커버');
  for(let i=0;i<10;i++) a('곡'+(i+1),'photo','t'+i,'음악 앱 '+(i+1)+'번째 곡 커버');
  // 트위터
  const tw=[['{mg.s}화장실','cry','1일차 {mg.s} 소개서 읽고 화장실 20분'],['첫마디','banter','1일차 {me.s} 첫마디 티격태격'],['편지다시읽기','reread','1일차 {me.s} 소개서 다시 넘겨보는 장면'],
    ['설거지','dish','1일차 {me.s}·{mg.s} 설거지 거품 장난'],['폰','phone','1일차 {ex.s} 폰 엎어놓는 장면'],['라온','raon','2일차 라온 데이트'],['광어','fish','2일차 횟집 수조 앞 {mg.s}'],
    ['분식','bunsik','2일차 분식집 떡볶이 내기'],['어묵','oden','2일차 {so.s} 어묵 국물'],['주머니','pocket','3일차 {ex.s} 왼쪽 주머니'],['표정','face','3일차 {ex.s} 표정 무너지는 장면'],
    ['진실게임','truth','5일차 진실게임 {ex.s} "…있어요."'],['바다','sea','5일차 {so.s} 바다'],['어깨','lean','5일차 {me.s}가 {js.s} 어깨에 기댐'],['손','hand','5일차 X와의 20분, 손 잡기'],
    ['반지인터뷰','ring','6일차 {ex.s} 반지 인터뷰'],['재회','reunion','7일차 재회 엔딩'],['{mg.s}{me.s}','mgme','7일차 {mg.s}·{me.s} 엔딩'],['{mg.s}{hj.s}재회','mghj','7일차 {mg.s}·{hj.s} 재회']];
  tw.forEach(([n,k,d])=>a('트윗_'+n,'photo','tw_'+k,'트위터: '+d));
  a('트윗_{ex.s}인터뷰','photo','tw_exint','트위터: 밤마다 올라오는 {ex.s} 속마음 인터뷰 캡처 (날마다 다르게: 트윗_{ex.s}인터뷰1~7)');
  for(let d=1;d<=7;d++) a('트윗_{ex.s}인터뷰'+d,'photo','tw_exint'+d,'');
  ['mg','hj','js','so'].forEach(k=>a('트윗_'+CAST[k].s+'인터뷰','photo','tw_int_'+k,'트위터: '+CAST[k].s+' 속마음 인터뷰 캡처'));
  // 앱 아이콘
  Object.keys(APPS).forEach(k=>a('아이콘_'+String(APPS[k].l).replace(/\s/g,''),'icon',k,APPS[k].l+' 앱 아이콘 (정사각형)'));
  return L;
};

(function loadPhotos(){
  const norm=s=>String(s).normalize('NFC').replace(/\.[a-z0-9]+$/i,'').replace(/[\s_\-]+/g,'').toLowerCase();
  const OK=/\.(jpe?g|png|webp|gif|avif)$/i;
  function apply(files){
    const by={}; files.forEach(f=>{ if(OK.test(f)) by[norm(f)]=f; });
    let n=0;
    PHOTO_NAMES().forEach(([name,kind,key])=>{
      const f=by[norm(name)]||by[norm(key)]; if(!f) return;
      const url='assets/'+f.split('/').map(encodeURIComponent).join('/');
      if(kind==='wall'){ if(!ASSETS[key]){ ASSETS[key]=url; n++; } }
      else { const box=kind==='avatar'?ASSETS.avatars:kind==='icon'?ASSETS.icons:ASSETS.photos; if(!box[key]){ box[key]=url; n++; } }
    });
    if(n){ try{ render(); }catch(e){} }
    window.__photoFiles=files; if(window.__photoListOpen) showPhotoList();
  }
  // 깃허브 페이지면 저장소의 assets 폴더 목록을 한 번에 가져와
  const repo=(window.SHOW&&SHOW.repo)||(()=>{ const h=location.hostname; if(!/\.github\.io$/.test(h)) return '';
    const owner=h.split('.')[0]; const seg=location.pathname.split('/').filter(Boolean)[0]; return owner+'/'+(seg&&!/\.html?$/.test(seg)?seg:h); })();
  if(!repo) return;
  const CK='hslog_assets_'+repo;
  try{ const c=JSON.parse(localStorage.getItem(CK)||'null'); if(c&&c.files) apply(c.files); if(c&&Date.now()-c.t<5*60*1000) return; }catch(e){}
  const get=b=>fetch('https://api.github.com/repos/'+repo+'/git/trees/'+b+'?recursive=1').then(r=>r.ok?r.json():Promise.reject(r.status));
  get('main').catch(()=>get('master')).then(j=>{
    const files=(j.tree||[]).filter(x=>x.type==='blob'&&x.path.startsWith('assets/')).map(x=>x.path.slice(7));
    try{ localStorage.setItem(CK,JSON.stringify({t:Date.now(),files})); }catch(e){}
    apply(files);
  }).catch(()=>{});
})();

/* 사진 체크리스트: 주소 끝에 #사진 을 붙이면 열려 */
function showPhotoList(){
  window.__photoListOpen=true;
  let el=document.getElementById('photolist'); if(!el){ el=document.createElement('div'); el.id='photolist'; document.body.appendChild(el); }
  const L=PHOTO_NAMES().filter(r=>r[3]);
  const has=([n,kind,key])=>kind==='wall'?ASSETS[key]:(kind==='avatar'?ASSETS.avatars:kind==='icon'?ASSETS.icons:ASSETS.photos)[key];
  const groups=[['배경','wall'],['프로필 사진','avatar'],['사진','photo'],['앱 아이콘 (선택)','icon']];
  const done=L.filter(has).length;
  el.innerHTML=`<div class="pl-in"><div class="pl-hd"><b>사진 체크리스트</b><span>${done} / ${L.length}</span><button onclick="document.getElementById('photolist').remove();window.__photoListOpen=false;history.replaceState(null,'',location.pathname)">닫기</button></div>
  <p class="pl-help">깃허브 <b>assets</b> 폴더에 <b>왼쪽 이름 그대로</b> 사진을 올리면 돼. jpg, png 다 돼. 올리고 1~2분 뒤 새로고침.</p>
  ${groups.map(([g,kind])=>{ const rows=L.filter(r=>r[1]===kind); return `<h4>${g}</h4>`+rows.map(r=>{ const u=has(r); return `<div class="pl-row ${u?'ok':''}"><div class="pl-th" style="${u?`background-image:url('${u}')`:''}">${u?'':'?'}</div><div><b>${esc(r[0])}</b><small>${esc(r[3])}</small></div><i>${u?'✓':''}</i></div>`; }).join(''); }).join('')}
  </div>`;
}
addEventListener('hashchange',()=>{ if(/사진|photos/.test(decodeURIComponent(location.hash))) showPhotoList(); });
addEventListener('load',()=>{ if(/사진|photos/.test(decodeURIComponent(location.hash+location.search))) showPhotoList(); });
