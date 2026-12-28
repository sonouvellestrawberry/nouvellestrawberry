/* =========================================================
   감정 장치: 추억 회상 · 인터뷰 컷 · 질투 · 설렘 · 영상편지
   ========================================================= */

/* ---------- 매일 아침 "추억" 알림 → 회상 ----------
   photo: 사진 키, lines: 한 장씩 넘어가는 회상, end: 마지막 선택 */
window.MEMORIES = {
  1:{title:'우리의 여름 · 2023',photo:'us5',lines:[
    '2023년 여름, 양양.\n형이 처음으로 "우리 나중에"라는 말을 했다.',
    '"나중에 뭐?"\n물었더니 형은 웃기만 했다.',
    '그때 알았어야 했나.\n형이 말한 "나중"이 내가 생각한 것보다 훨씬 멀리 있었다는 거.'],
    end:[{l:'그날 바다 색이 기억난다',fx:{dist:1}},{l:'사진을 닫는다',fx:{}}]},
  2:{title:'7년 전 오늘 · 2019',photo:'us1',lines:[
    '2019년 5월 19일, 학교 정문 앞.\n형이 고백하다가 말을 세 번 더듬었다.',
    '"그러니까, 그러니까 나랑…"',
    '그 "그러니까"는 7년 내내 그대로였다.\n형은 중요한 말 앞에서 꼭 한 번 멈췄다.'],
    end:[{l:'"그러니까" 다음 말을 기다리던 게 좋았다',fx:{dist:1,mem2:true}},{l:'이제 기다리지 않는다',fx:{dist:-1}}]},
  3:{title:'이사한 날 · 2022',photo:'us4',lines:[
    '2022년 3월. 둘이 처음 같이 산 집.\n박스 위에 앉아서, 컵 두 개부터 샀다.',
    '형은 파란색, 나는 하얀색.',
    '형이 컵을 닦으면서 말했다.\n"이제 너 돌아올 데 생겼네."'],
    end:[{l:'그 집 현관 비밀번호를 아직 외운다',fx:{dist:1}},{l:'그 집은 이제 없다',fx:{dist:-1}}]},
  4:{title:'2020년 11월',photo:'er',lines:[
    '2020년 11월. 형이 땅콩 든 과자를 잘못 먹었다.',
    '응급실 접수대에서 보호자 칸에 이름을 썼다.\n"관계" 칸 앞에서 펜이 멈췄다.',
    '애인. 친구. 동거인.\n어느 것도 맞지 않았다. 그날 처음으로, 이름 없는 관계가 무서웠다.'],
    end:[{l:'그래서 결혼이 무서웠던 걸까',fx:{under:1,mem4:true}},{l:'생각하지 않는다',fx:{}}]},
  5:{title:'강릉 · 2021',photo:'us3',lines:[
    '2021년 8월, 강릉.\n둘 다 눈 감고 찍힌 사진. 다시 찍자고 했다.',
    '형이 싫다고 했다.\n"이게 좋아. 눈 감고도 같이 있는 거잖아."',
    '오늘 그 바다에 다시 간다.\n이번엔 다른 사람들이랑.'],
    end:[{l:'눈을 감아본다',fx:{dist:1}},{l:'창밖을 본다',fx:{}}]},
  6:{title:'2026년 5월',photo:'shot1',lines:[
    '5월 초. 형이 매일 늦게 들어왔다.\n종로에 들른다고 했다.',
    '나는 형이 나를 피한다고 생각했다.\n그래서 묻지 않았다.',
    ()=>S.clues.ring?'형은 반지를 고르고 있었다.\n나는 형이 떠날 준비를 하는 줄 알았다.':'형이 뭘 하는지, 끝까지 묻지 않았다.'],
    end:[{l:'물어볼걸',fx:{dist:1,under:1}},{l:'이제 와서',fx:{}}]},
  7:{title:'5월 8일',photo:'door',lines:[
    '5월 8일 밤.\n형이 현관에서 신발을 신다가 멈췄다.',
    '"…갈게."\n나는 대답하지 않았다.',
    '문이 닫히고 나서야 "가지 마"가 입 밖으로 나왔다.\n아무도 없는 현관에.'],
    end:[{l:'오늘은 대답할 거다',fx:{dist:2,mem7:true}},{l:'…',fx:{}}]},
};
function playMemory(d){
  const M=MEMORIES[d]; if(!M) return;
  S.memSeen=S.memSeen||{}; S.memSeen[d]=true; save();
  go({screen:'app',app:'photos',sub:'v:'+M.photo,items:[M.photo],idx:0,al:'recent',dark:true},'fadein');
  const lines=M.lines.map(l=>typeof l==='function'?l():l);
  const step=i=>{
    if(i<lines.length) localSheet({inner:true,cap:'추억 · '+M.title,q:lines[i],o:[{l:i<lines.length-1?'…':'계속',do:()=>setTimeout(()=>step(i+1),250)}]});
    else localSheet({inner:true,cap:'추억 · '+M.title,q:'',o:M.end.map(o=>({l:o.l,do:()=>{ applyFx(o.fx); save(); }}))});
  };
  setTimeout(()=>step(0),600);
}
window.PH_EXTRA=window.PH_EXTRA||{};
PH_EXTRA.er=()=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#dfe7ea"/><rect y="200" width="300" height="100" fill="#b9c4c9"/><rect x="20" y="40" width="260" height="20" fill="#fff" opacity=".8"/><rect x="40" y="90" width="80" height="110" fill="#c7d2d6"/><rect x="180" y="90" width="80" height="110" fill="#c7d2d6"/><rect x="130" y="150" width="40" height="50" fill="#8fa3ab"/><text x="150" y="56" font-size="12" text-anchor="middle" fill="#c33" font-family="sans-serif">응급실</text></svg>`;
PH_EXTRA.door=()=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#1c1a22"/><rect x="90" y="30" width="120" height="250" fill="#2e2a36" stroke="#4a4456" stroke-width="4"/><circle cx="190" cy="160" r="6" fill="#bba"/><rect y="270" width="300" height="30" fill="#3a3340"/><ellipse cx="130" cy="272" rx="18" ry="6" fill="#111"/><ellipse cx="170" cy="272" rx="18" ry="6" fill="#111"/><rect x="100" y="0" width="100" height="6" fill="#ffd98a" opacity=".4"/></svg>`;
const twoPpl=(bg,c1,c2,extra='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">${bg}${extra}<g><ellipse cx="160" cy="230" rx="38" ry="56" fill="${c1}"/><circle cx="160" cy="150" r="28" fill="#f0c9a6"/><path d="M132 146q28-38 56 0q-7-22-28-24q-21 2-28 24" fill="#2b211c"/></g><g><ellipse cx="245" cy="232" rx="38" ry="56" fill="${c2}"/><circle cx="238" cy="152" r="28" fill="#f0c9a6"/><path d="M210 148q28-38 56 0q-7-22-28-24q-21 2-28 24" fill="#2b211c"/><path d="M225 165q13 10 26 0" stroke="#7a4a3a" stroke-width="3" fill="none"/></g></svg>`;
PH_EXTRA.date2=()=>twoPpl('<rect width="400" height="300" fill="#3b2a24"/><rect y="200" width="400" height="100" fill="#5a3e32"/><circle cx="200" cy="60" r="40" fill="#ffcf8a" opacity=".35"/>',CAST.ca.c,CAST.ex.c,'<rect x="120" y="230" width="170" height="14" rx="4" fill="#e9d9c2"/><circle cx="200" cy="224" r="5" fill="#ffd98a"/>');
PH_EXTRA.date5=()=>twoPpl('<rect width="400" height="300" fill="#ffd8b5"/><rect y="150" width="400" height="80" fill="#4f7fa8"/><rect y="230" width="400" height="70" fill="#ead6b6"/>',CAST.dy.c,CAST.ex.c);
window.PCAP_EXTRA=({er:['2020년 11월 14일','응급실 복도'],door:['2026년 5월 8일','현관'],date2:['공유 앨범 · 첫 데이트 · 라온','{ex.s|과} {ca.s}'],date5:['공유 앨범 · 강릉 랜덤 데이트','{ex.s|과} {dy.s}']});

/* ---------- 태오 속마음 인터뷰 (밤마다 방송에서만) ---------- */
window.EX_INTERVIEW = {
  1:{near:'제가 울었다고 단톡에 쓴 거요?\n…걔가 볼 줄 알고 쓴 거예요.',far:'걔가 저를 한 번도 안 봐요.\n그래도 괜찮아요. 제가 보면 되니까.'},
  2:{near:'장바구니에 감기약 넣은 거요. 걔 매년 8월에 꼭 한 번 아파요.',far:'데이트 신청에 걔 이름 썼어요. 걔는 아니었고요.\n…예상은 했어요.'},
  3:{near:'추억 공간에서 걔가 컵을 오래 보더라고요.\n그 컵 제가 못 버렸어요.',far:'오늘 걔가 "신경 쓰지 마"라고 했어요.\n7년 동안 신경 쓴 것밖에 안 했는데.'},
  4:{near:'땅콩 얘기 나왔을 때요. 아직 기억하는구나.\n그거 하나로 오늘 버텼어요.',far:'메기 분이 잘해주세요. 고마운데…\n저는 커피를 연하게 먹는다고 말한 적이 없어요. 걔한테만.'},
  5:{near:'"있어요"라고 한 사람, 다들 아시잖아요.\n걔만 모르는 척해요.',far:'걔가 "아니요"라고 했어요.\n그래도 대답해준 게 어디예요.'},
};
window.SUITOR_INTERVIEW = {
  mg:['{me.s|이} 웃을 때 저도 모르게 따라 웃어요. 그게 좀 무서워요.','{me.s|이랑} 있으면 제가 시끄러운 게 괜찮은 사람이 돼요.'],
  hj:['{me.s} 씨는 슬플 때 더 조용해져요. 저랑 비슷해서 알아요.','기다리는 건 자신 있어요. 오래 걸려도.'],
  js:['친구요? 친구 맞죠. …근데 걔가 다른 사람이랑 웃으면 왜 짜증 나지.','장난칠 때만 걔가 진짜로 웃어요. 그래서 계속 장난쳐요.'],
  so:['형이 저를 동생으로만 보는 거 알아요. 그래도 해볼 거예요.','형 웃는 거 한 번 더 보려고 하루 종일 기다려요.'],
};
function topSuitor(){ return ['mg','hj','js','so'].sort((a,b)=>S.st[b]-S.st[a])[0]; }

/* ---------- 질투: 공유 앨범에 올라오는 데이트 사진 ---------- */
const jealousy=(photo,cap,q)=>[
  {msg:['pd','pd','오늘의 데이트 사진이 공유 앨범에 올라왔습니다.']},
  {msg:['pd','pd','',{kind:'photo',data:photo}]},
  {sheet:{inner:true,cap,q,o:[
    {l:'사진을 확대해서 본다',fx:{dist:1,sway:1,jealous:true}},
    {l:'닫는다',fx:{}},
    {l:'아무렇지 않게 공감을 누른다',fx:{dist:-1,coolFake:true}}]}},
];

/* ---------- 설렘: 밤에 거실로 불러내기 ---------- */
window.FLUTTER = {
  2:{
    mg:{ask:'자? 라면 끓일 건데 반 줄게',q:['거실 불은 꺼져 있고, 주방 불만 켜져 있었다.\n{mg.s|이가} 냄비째 들고 와서 젓가락 하나를 내밀었다.','"반은 니 거. 국물은 내 거."'],o:[{l:'국물까지 뺏어 먹는다',fx:{mg:2,flMg:true}},{l:'"너 우는 것보다 먹는 게 더 시끄럽다"',fx:{mg:1}}]},
    hj:{ask:'잠이 안 와서요. 베란다 나와 있어요',q:['{hj.s} 씨가 담요를 반 접어서 내 쪽으로 밀었다.\n아무 말도 하지 않았다.','한참 있다가 {hj.s} 씨가 말했다.\n"말 안 해도 되는 사람이 좋아요."'],o:[{l:'담요를 같이 덮는다',fx:{hj:2,flHj:true}},{l:'"저도요"',fx:{hj:1}}]},
    js:{ask:'야 거실. 게임 한 판. 진 사람 내일 설거지',q:['{js.s|이가} 게임기를 두 개 들고 있었다.\n세 판 내리 졌다. 두 판은 일부러.','"야 너 지금 져주는 거지?"\n{js.s|이가} 화면을 끄고 나를 봤다.'],o:[{l:'"아닌데?"',fx:{js:2,flJs:true}},{l:'"응"',fx:{js:1}}]},
    so:{ask:'형!! 자요?? 거실 천장 봐요 진짜 예뻐요',q:['{so.s|이가} 거실 바닥에 누워 있었다.\n천장에 야광 별 스티커. "제가 몰래 붙였어요!"','"형도 누워봐요. 여기서 보면 진짜 별 같아요."'],o:[{l:'옆에 눕는다',fx:{so:2,flSo:true}},{l:'"이거 제작진한테 혼난다"',fx:{so:1}}]},
  },
  4:{
    mg:{ask:'(룸메 침대에서) {me.s|아야} 자?',q:['불 끈 방. 침대 두 개 사이 1미터.\n"{me.s|아야}. 너 웃을 때 왼쪽만 보조개 생기는 거 알아?"','"…몰랐지? 나 그거 첫날부터 봤어."'],o:[{l:'"너 그런 것도 봐?"',fx:{mg:2,flMg:true}},{l:'자는 척한다',fx:{mg:1}}]},
    hj:{ask:'아직 안 자요? 물 마시러 나왔는데',q:['{hj.s} 씨가 내 컵에 물을 따라줬다. 미지근한 물.\n"자기 전엔 찬물 말고요."','"오늘 표정이 안 좋길래요. 이유는 안 물어볼게요."'],o:[{l:'"물어봐도 돼요"',fx:{hj:2,flHj:true}},{l:'"고마워요"',fx:{hj:1}}]},
    js:{ask:'야 방 바뀌니까 잠이 안 와',q:['방이 바뀌었는데 {js.s|이가} 우리 방 문을 두드렸다.\n"코골이 없으니까 너무 조용해서 못 자겠어."','{js.s|이가} 문간에 기대서 웃었다.\n"아 진짜 이상하다. 일주일도 안 됐는데."'],o:[{l:'"들어와"',fx:{js:2,flJs:true}},{l:'"가서 자"',fx:{js:1}}]},
    so:{ask:'형 옆에 앉아도 돼요?',q:['대답하기 전에 이미 옆에 앉아 있었다.\n{so.s|이가} 어깨를 살짝 기댔다. 진짜 살짝.','"형이 누구 생각하는지 알 것 같아요.\n그래도 오늘은 이렇게 있어도 돼요?"'],o:[{l:'그대로 둔다',fx:{so:2,flSo:true}},{l:'"…응"',fx:{so:1}}]},
  },
  6:{
    mg:{ask:'마지막 날 전날이라니까 또 눈물 남',q:['{mg.s|이가} 울면서 웃었다.\n"너 때문 아니야."','"…반은 너 때문이야."'],o:[{l:'눈물을 닦아준다',fx:{mg:3,flMg:true}},{l:'휴지를 건넨다',fx:{mg:1}}]},
    hj:{ask:'잠깐 나올래요?',q:['마당. {hj.s} 씨가 처음으로 먼저 말을 길게 했다.','"천천히 생각해요.\n저는 원래 오래 기다리는 사람이에요. 그게 장점이라고 들은 적은 없지만."'],o:[{l:'"저는 그게 좋아요"',fx:{hj:3,flHj:true}},{l:'"고마워요"',fx:{hj:1}}]},
    js:{ask:'야. 잠깐만',q:['처음으로 {js.s|이가} 장난을 안 쳤다.','"친구로 남든 뭐가 되든.\n너 울면 나한테 와. 그건 약속해."'],o:[{l:'"약속"',fx:{js:3,flJs:true}},{l:'"너나 울지 마"',fx:{js:1}}]},
    so:{ask:'형 오늘이 마지막 밤이에요',q:['{so.s|이가} 천장의 야광 별을 하나 떼서 내 손에 쥐여줬다.','"형이 누구 골라도 괜찮아요.\n근데 오늘까지는 저만 봐줘요."'],o:[{l:'별을 주머니에 넣는다',fx:{so:3,flSo:true}},{l:'"고마워, {so.s|아야}"',fx:{so:1}}]},
  },
};
function flutterSteps(d){
  const F=FLUTTER[d]; const out=[];
  out.push({if:()=>topSuitor()==='mg',go:'fl_mg'},{if:()=>topSuitor()==='hj',go:'fl_hj'},{if:()=>topSuitor()==='js',go:'fl_js'},{go:'fl_so'});
  ['mg','hj','js','so'].forEach(k=>{
    const s=F[k];
    out.push({label:'fl_'+k});
    out.push({msg:[k,k,s.ask]});
    out.push({choice:k,timeout:60,onTimeout:1,o:[{l:'나간다',fx:{}},{l:'자는 척하기',silent:true,fx:{},go:'fl_end'}]});
    out.push({scene:{place:'pl_living',who:k,title:'새벽 · 거실'}});
    s.q.forEach((q,i)=>out.push({sheet:{inner:true,cap:i===0?'새벽 0:40':'',q,o:i<s.q.length-1?[{l:'…'}]:s.o}}));
    out.push({scene:null});
    if(d===4) out.push({if:()=>S.st.dist>=3,go:'fl_door'});
    out.push({go:'fl_end'});
  });
  if(d===4) out.push({label:'fl_door'},{sheet:{inner:true,q:'방으로 돌아오는 길.\n형 방 문틈으로 불이 켜져 있었다.\n\n아직 안 자는 거다.',o:[{l:'…',fx:{dist:1}}]}});
  out.push({label:'fl_end'});
  return out;
}

/* ---------- 7일차: 태오 영상편지 ---------- */
LETTERS.video={title:'영상편지 · {ex} (받아쓰기)', body:()=>[
  '{me.s}아. 카메라 앞이라 이상하다.',
  '7년 동안 너한테 제일 많이 한 말이 "밥은"이더라.\n나는 그게 사랑한다는 말인 줄 알았어. 너는 몰랐을 수도 있겠다.',
  '결혼 얘기, 미안해.\n나는 너를 묶고 싶었던 게 아니라, 내가 돌아갈 데가 아직 있는지 확인하고 싶었던 것 같아.',
  S.clues.interview?'너 무서웠던 거, 인터뷰로 들었어.\n변할까 봐 무서웠다는 거. 나도 똑같았어.':'너 무서웠을 거라는 거, 이제야 조금 알 것 같아.',
  '오늘 네가 누구를 고르든, 감기약은 꼭 챙겨.',
  '…그러니까.\n잘 지내라는 말은, 아직 못 하겠다.'
]};

/* ---------- 스크립트에 끼워 넣기 ---------- */
(function inject(){
  const before=(arr,pred,steps)=>{ const i=arr.findIndex(pred); if(i<0) throw new Error('inject point'); arr.splice(i,0,...steps); };
  const nightPt=st=>st.msg&&st.msg[2]==='오늘의 문자를 보내주세요.';
  // 날마다 추억 알림 표시
  for(const d of [2,3,4,5,6,7]) SCRIPT['d'+d].splice(1,0,{do:()=>{ notifyRaw('mem','사진','추억 · '+MEMORIES[d].title,'지금'); }});
  // 2일차: 장보기 데이트 사진 (태오와 안 간 경우) + 설렘
  before(SCRIPT.d2,st=>st.msg&&st.msg[2]==='오늘 데이트 누구누구랑 했어요?? 저만 궁금해요?',[
    {if:()=>S.flags.dateWith==='ex',go:'nojeal2'},
    ...jealousy('date2','공유 앨범 · 첫 데이트','라온. 형이 {ca.s} 씨 앞에서 웃고 있다.\n저 자리, 우리 5주년에 앉았던 자리다.'),
    {label:'nojeal2'},
  ]);
  { const i=SCRIPT.d2.findIndex(nightPt); SCRIPT.d2.splice(i-1,0,...flutterSteps(2).map(x=>x.label?{label:x.label+'2'}:x.go?Object.assign({},x,{go:x.go+'2'}):x.choice?Object.assign({},x,{o:x.o.map(o=>o.go?Object.assign({},o,{go:o.go+'2'}):o)}):x)); }
  // 4일차 설렘 (+ 태오 방 불빛)
  { const i=SCRIPT.d4.findIndex(nightPt); SCRIPT.d4.splice(i-1,0,...flutterSteps(4)); }
  // 5일차: 강릉 랜덤 데이트 사진 (태오 × 도윤)
  before(SCRIPT.d5,st=>st.do&&String(st.do).includes('22*60'),jealousy('date5','공유 앨범 · 강릉','2021년, 같은 바다.\n그때 형 옆자리는 나였다.'));
  // 6일차 설렘
  { const i=SCRIPT.d6.findIndex(nightPt); SCRIPT.d6.splice(i-1,0,...flutterSteps(6)); }
  // 7일차: 최종 선택 전에 영상편지
  before(SCRIPT.d7,st=>st.msg&&st.msg[2]==='최종 선택을 해주세요.',[
    {msg:['pd','pd','최종 선택 전, X가 남긴 영상편지가 도착했습니다.']},
    {msg:['pd','pd','',{kind:'letter',data:'video'}]},
    {wait:()=>S.flags.videoSeen, hint:['제작진 방에 영상편지가 왔어요.']},
    {sleep:1500},
    {sheet:{inner:true,cap:'오후 5:00',q:'"잘 지내라는 말은, 아직 못 하겠다."\n\n화면이 꺼졌다. 손이 떨렸다.',o:[{l:'…'}]}},
  ]);
})();

/* ---------- 데이트 장소 배경 (assets로 바꾸려면 config.js photos에 pl_raon 등) ---------- */
(function(){
  const sky=(a,b)=>`<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="860" fill="url(#g)"/>`;
  const W=b=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 860" preserveAspectRatio="xMidYMid slice">${b}</svg>`;
  PH_EXTRA.pl_raon=()=>W(sky('#2a1c18','#5b3a2c')+[60,200,340].map(x=>`<circle cx="${x}" cy="140" r="70" fill="#ffcf8a" opacity=".18"/><rect x="${x-2}" y="0" width="4" height="120" fill="#000" opacity=".4"/><circle cx="${x}" cy="125" r="10" fill="#ffd98a"/>`).join('')+'<rect y="560" width="400" height="300" fill="#3a2620"/><rect x="40" y="540" width="320" height="22" rx="6" fill="#e9dccb"/><circle cx="200" cy="530" r="8" fill="#ffd27a"/><rect x="196" y="500" width="8" height="30" fill="#f4ecd8"/>');
  PH_EXTRA.pl_fish=()=>W(sky('#1d3a52','#0f2133')+'<rect x="30" y="180" width="340" height="260" rx="10" fill="#2f6f8f" opacity=".7"/>'+[0,1,2,3].map(i=>`<ellipse cx="${100+i*70}" cy="${280+(i%2)*60}" rx="26" ry="10" fill="#cfe6f0" opacity=".7"/>`).join('')+'<rect y="560" width="400" height="300" fill="#1b2a36"/><rect x="40" y="560" width="320" height="18" fill="#c7b8a2"/>');
  PH_EXTRA.pl_roof=()=>W(sky('#f6a77b','#3d2b55')+'<circle cx="300" cy="300" r="46" fill="#ffd9a0" opacity=".9"/>'+[0,1,2,3,4,5,6,7].map(i=>`<rect x="${i*52}" y="${430-((i*37)%90)}" width="44" height="${430+((i*37)%90)}" fill="#22183a"/>`).join('')+'<rect y="600" width="400" height="260" fill="#1a1426"/><path d="M0 600 Q200 560 400 600" stroke="#ffe7a6" stroke-width="2" fill="none" stroke-dasharray="2 14"/>');
  PH_EXTRA.pl_bunsik=()=>W(sky('#f7e3c4','#e8b77f')+'<rect x="0" y="120" width="400" height="60" fill="#d6443c"/><text x="200" y="162" font-size="34" fill="#fff" text-anchor="middle" font-weight="800" font-family="sans-serif">분식</text><rect y="560" width="400" height="300" fill="#b88a5a"/><ellipse cx="200" cy="560" rx="90" ry="22" fill="#d94b2b"/>');
  PH_EXTRA.pl_sea=()=>W(sky('#ffd3a5','#f6a28c')+'<circle cx="200" cy="380" r="60" fill="#ffe3b8"/><rect y="420" width="400" height="200" fill="#4f7fa8"/><path d="M0 470 Q100 455 200 470 T400 470" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/><rect y="620" width="400" height="240" fill="#ead6b6"/>');
  PH_EXTRA.pl_living=()=>W(sky('#151a2c','#262b44')+'<rect x="40" y="520" width="320" height="120" rx="20" fill="#3a3f5c"/><rect x="40" y="480" width="320" height="60" rx="20" fill="#454b6c"/>'+[[80,120],[300,90],[200,160],[120,220],[330,240],[250,60]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#d9ffb0" opacity=".9"/>`).join('')+'<rect x="300" y="380" width="40" height="100" fill="#ffcf8a" opacity=".25"/>');
  PH_EXTRA.pl_yard=()=>W(sky('#0b1020','#1d2540')+'<circle cx="320" cy="140" r="26" fill="#e9e2c6" opacity=".85"/>'+[[60,80],[150,200],[260,60],[90,300],[350,280]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join('')+'<rect y="600" width="400" height="260" fill="#1a2418"/><rect x="120" y="560" width="160" height="12" rx="4" fill="#6b5340"/><rect x="130" y="572" width="8" height="40" fill="#6b5340"/><rect x="262" y="572" width="8" height="40" fill="#6b5340"/><rect x="40" y="300" width="80" height="120" fill="#ffcf8a" opacity=".18"/>');
  PH_EXTRA.pl_cafe=()=>W(sky('#efe4d4','#cdb69a')+'<rect x="40" y="120" width="320" height="260" fill="#fff" opacity=".55"/><rect y="560" width="400" height="300" fill="#a3825f"/><rect x="80" y="545" width="240" height="16" rx="5" fill="#f4ecdf"/><rect x="150" y="510" width="26" height="34" rx="5" fill="#fff"/><rect x="226" y="510" width="26" height="34" rx="5" fill="#cfe3f1"/>');
})();
