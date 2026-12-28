/* =========================================================
   스토리 파일 (1일차)
   - {me} = 풀네임, {me.s} = 짧은 이름, {me.s|이가} = 이름+조사
   - 조사 종류: 이가 은는 을를 과와 아야 이 으로 이랑
   ========================================================= */

/* ---------- 게임 시작 시 이미 폰에 있는 대화 ---------- */
const H = (f,x,tm,extra={}) => Object.assign({f,x,tm},extra);
window.HISTORY = {
  ex:{msgs:[
    {d:'2026년 4월 27일 월요일'},
    H('ex','오늘 늦어?','오후 7:12'),
    H('me','응 믹스 끝나야 돼','오후 7:40'),
    H('ex','밥은','오후 7:40'),
    H('me','먹었어','오후 9:02'),
    H('ex','안 먹었잖아','오후 9:02'),
    H('ex','파스타 사 갈게. 너 좋아하는 데','오후 9:03'),
    H('me','ㅋㅋ 응','오후 9:30'),
    {d:'2026년 5월 8일 금요일'},
    H('ex','아까 한 말 진심이야?','오후 11:31'),
    H('me','뭐가','오후 11:33'),
    H('ex','결혼이 속박이라는 거','오후 11:33'),
    H('me','그렇게 말한 적 없어\n아직은 싫다고 한 거지','오후 11:35'),
    H('ex','그러니까\n나랑 하는 게','오후 11:35'),
    H('me','형은 왜 항상 결론을 혼자 내려','오후 11:38'),
    H('ex','넌 왜 항상 대답을 안 하는데','오후 11:38'),
    H('me','그만하자 오늘은','오후 11:44'),
    H('ex','오늘만?','오후 11:44'),
    H('me','그래 그만하자','오후 11:51'),
    H('ex','알겠어','오후 11:52'),
    {d:'2026년 5월 9일 토요일'},
    {sys:'부재중 음성통화 3건 · 오전 2:13'},
    H('ex','','오전 2:15',{del:true}),
  ]},
  sis:{msgs:[
    {d:'2026년 8월 9일 일요일'},
    H('sis','내일이지?','오후 10:02'),
    H('me','응','오후 10:30'),
    H('sis','짐은 다 쌌고?','오후 10:30'),
    H('me','대충','오후 10:41'),
    H('sis','감기약 챙겨 너 여름마다 걸리잖아','오후 10:42'),
  ]},
  ec:{msgs:[
    {d:'2026년 8월 7일 금요일'},
    H('ec','형 데모 2절 비어있는 거 맞죠?','오후 4:20'),
    H('me','ㅇㅇ 가사 아직','오후 6:01'),
  ]},
  pd:{msgs:[
    {d:'2026년 7월 21일 화요일'},
    H('pd','안녕하세요, {pd}입니다. 출연이 최종 확정되었습니다. 축하드립니다.','오후 2:00'),
    H('pd','X 소개서 제출 감사합니다. 제출하신 내용 확인 부탁드립니다.','오후 2:01'),
    H('pd','','오후 2:01',{kind:'letter',data:'mine'}),
    H('me','네 확인했습니다','오후 5:12'),
  ]},
  house:{msgs:[]}, mg:{msgs:[]}, hj:{msgs:[]}, js:{msgs:[]}, so:{msgs:[]},
};

/* ---------- 프로필 (톡 친구 목록) ---------- */
window.PROFILES = {
  me:{status:'', hist:[{img:'meNow',d:'2025년 8월 2일',x:'바다. 뒷모습 두 개.'}]},
  ex:{status:'.', hist:[
      {img:'exNow',d:'2026년 5월 9일 오전 2:30',x:'검은 화면. 아무것도 없다.'},
      {img:'exOld',d:'2025년 8월 2일',x:'같은 바다. 같은 날. 내 프사랑 같은 사진.'}],
     statusHist:[['2026년 5월 9일','.'],['2026년 4월 30일','5.19'],['2025년 12월 31일','올해도 고마웠어']]},
  mg:{status:'오늘도 무사히'}, hj:{status:'천천히, 오래'}, js:{status:'☀︎'}, so:{status:'막내 아님 (막내임)'},
  ca:{status:''}, cb:{status:'.'}, sis:{status:'우리 집 강아지 세계 최고'}, ec:{status:'마감 마감 마감'}, pd:{status:'{pd}'}
};

/* ---------- 편지 ---------- */
window.LETTERS = {
  theirs:{title:'X 소개서 · {ex}', body:[
`세상에서 제일 사랑하는 사람입니다.`,
`어릴 때 마냥 좋았던 연애를 거쳐 이제는 서로에게 익숙하고 편안한 사이가 되었다고 생각했습니다. 그런데 꼭 그렇지만은 않았나 봅니다.`,
`{me.s|이}는 자유로운 게 가장 잘 어울리는 고양이 같은 사람입니다. 때로는 혼자만의 시간을 보내는 걸 좋아하지만, 언제나 다시 제 곁으로 돌아오는 사랑스러운 친구입니다. 좋아하는 일을 할 때면 시간 가는 줄도 모르고, 가끔은 그런 모습이 신기하기도 합니다. 겉은 차가워 보여도 속은 누구보다 따뜻합니다. 생각보다 여리고, 사소한 일에도 기뻐할 줄 아는 사람입니다.`,
`다만 가끔은 제가 아는 것보다 더 많은 것을 바라던 사람일지도 모르겠습니다. 조금 더 자유롭고 싶었을 수도 있고, 조금 더 많은 사랑을 받고 싶었을 수도 있겠습니다.`,
`부디 {me.s|이가} 좋아하는 것들을 마음껏 좋아할 수 있게 해주세요. 그리고 최대한 많은 사랑을 나눠주시길 바랍니다.`,
`그만큼 돌려주는 아이란 걸 너무 늦게 깨달았습니다.`]},
  mine:{title:'X 소개서 · {me} (제출본)', body:[
`{ex.s|이}는 제가 가장 오랫동안 사랑했던 사람입니다.`,
`{ex.s|이}는 참 변함없는 사람입니다. 좋아하는 것도, 싫어하는 것도 분명하고 한 번 자기 사람이라고 생각하면 쉽게 놓지 못합니다. 가끔은 그런 고집이 답답하기도 했지만, 돌이켜보면 제가 가장 안심할 수 있었던 이유이기도 했습니다. 표현이 많은 사람은 아닙니다. 좋아한다는 말을 먼저 해주는 일도 드물고, 가끔은 무슨 생각을 하는지 도통 알 수 없을 때도 있습니다. 그래도 {ex.s|이}는 늘 자기 방식대로 저를 아껴주는 사람이었습니다. 제가 무심코 흘려 말한 것들을 기억하고, 별것 아닌 일에도 걱정해 주고, 제가 돌아갈 곳을 만들어 주는 사람이었습니다.`,
`{ex.s|이}는 좋은 사람입니다. 그리고 제가 오랫동안 사랑했던 사람이라는 사실은 변하지 않습니다.`,
`앞으로도 {ex.s|이가} 자신이 좋아하는 것들을 잃지 않고 지냈으면 좋겠습니다. 조금은 더 자주 웃고, 가끔은 본인이 얼마나 사랑받을 만한 사람인지도 알았으면 합니다.`,
`오래 사랑했습니다. 그만큼 오래 행복했습니다. 다음 사람도 꼭 그걸 느낄 수 있으면 좋겠습니다.`]}
};

/* ---------- 단서 ---------- */
window.CLUES = {
  cal:{t:'캘린더 · 5월 19일',x:'8주년 날, {ex.s|이가} 만든 일정 두 개. "18:00 종로"와 "19:30 라온 2인 예약". 종로엔 왜 간다고 했을까.',h:'캘린더에서 5월로 넘겨봐요. 8주년이 있던 달.'},
  calls:{t:'통화 기록 · 5월 9일 새벽',x:'헤어진 다음 날 새벽 2시 13분, {ex.s}에게서 부재중 전화 3통.',h:'전화 앱 최근 기록에 빨간 글씨가 있어요.'},
  del:{t:'삭제된 메시지',x:'부재중 전화 2분 뒤, {ex.s|이가} 보냈다가 지운 메시지가 하나 있다.',h:'{ex.s|과}의 대화방 맨 아래를 눌러봐요.'},
  status:{t:'상태메시지 기록',x:'{ex.s}의 4월 30일 상태메시지는 "5.19". 8주년 날짜. 헤어진 다음 날 "."으로 바뀌었다.',h:'톡 친구 목록에서 {ex.s}의 프로필을 열어봐요.'},
  playlist:{t:'공유 플레이리스트',x:'"퇴근길 {me.s}". 헤어지고 석 달이 지났는데 {ex.s|이가} 사흘 전에 곡을 하나 더 넣었다. 제목은 "여름 감기".',h:'음악 앱 보관함을 열어봐요.'},
  memo:{t:'가사 메모 수정 기록',x:'5월 2일 버전에는 있었는데 지운 줄. "다 좋은데 이게 변할까 봐 / 결혼하고 나서 네가 날 안 좋아하면"',h:'메모 앱 가사 폴더, 버전 기록을 확인해봐요.'},
  story:{t:'스크린샷 · 5월 2일',x:'{ex.s}의 친한 친구 스토리. 종로 골목, 불 켜진 쇼윈도. "D-17". 5월 19일까지 17일. 그땐 무슨 뜻인지 몰랐다.',h:'사진 앱에 스크린샷 앨범이 있어요.'},
  photo:{t:'단체사진',x:'다들 카메라를 보는데 {ex.s}만 내 쪽을 보고 있다.',h:'공유 앨범의 단체사진, 사람을 하나씩 눌러봐요.'},
  typing:{t:'입력 중…',x:'{ex.s|과}의 대화방에 "입력 중"이 떴다가 사라졌다.',h:'입소 후에 {ex.s|과}의 대화방을 한 번 열어봐요.'},
  poll:{t:'저녁 투표',x:'{ex.s}의 투표는 파스타. 내가 제일 좋아하는 거.',h:'저녁 투표에서 항목을 눌러 누가 골랐는지 봐요.'},
  reread:{t:'소개서 마지막 문장',x:'"그만큼 돌려주는 아이란 걸 너무 늦게 깨달았습니다." 건조한 글인 줄 알았는데.',h:'소개서를 다 읽고 다시 읽어봐요.'},
  cried:{t:'단톡 한 줄',x:'"저는 좀 울었어요." 다른 사람은 아무도 모른다. 누구 편지를 읽고 울었는지.',h:''},
  roommate:{t:'룸메이트의 증언',x:'{mg.s} 말로는, {ex.s|이가} 방에서 계속 편지만 보고 있다.',h:''},
  sms:{t:'두 번째 문자',x:'"에어컨 세게 틀고 자지 마요." 내가 여름 감기 잘 걸리는 걸 아는 사람은 이 집에 한 명.',h:''},
};
window.SIDE = {
  hjmg:'{hj.s} 씨의 시선이 계속 {mg.s} 씨 쪽. 혹시 둘이…?',
  cajs:'{ca.s} 씨와 {js.s} 씨, 묘하게 가깝다.',
  hjtext:'{hj.s} 씨 말투가 {mg.s} 씨한테만 반말 직전이다.',
  hjcry:'{mg.s} 씨가 우는 걸 보고 {hj.s} 씨가 "울 줄 알았어요"라고 했다. 원래 알던 사람처럼.',
  mgletter:'{mg.s} 씨의 X는 그를 "다정하고 활발한 사람"이라고 썼다. {mg.s} 씨는 "그 사람한텐 그게 좀 시끄러웠을 텐데"라고 했다. 조용한 걸 좋아하는 사람. {hj.s} 씨?',
};

/* 특정 메시지에 공감(길게 누르기)을 남기면 생기는 효과 */
window.REACT_FX = {
  exCried:{'❤️':{dist:1,reactEx:'heart'},'😢':{dist:1,reactEx:'sad'},'😆':{dist:-1,reactEx:'laugh'},'👍':{reactEx:'like'},'😮':{reactEx:'wow'}},
  hjKnew:{'*':{hj:1,reactHj:true}},
  mgCrying:{'😆':{mg:1,reactMg:true},'*':{mg:1}},
  mgDenial:{'😆':{mg:1},'❤️':{mg:2,mgSoft:true}},
};

/* =========================================================
   스크립트
   msg: [대화방, 보내는 사람, 내용, {추가}]   choice: 선택지   wait: 조건 대기
   ========================================================= */
window.SCRIPT = {
  main:[
    {time:8*60+40},
    {start:'sis'},{start:'ec'},{start:'pd0'},
    {wait:()=>S.flags.pdOk && S.flags.sisDone, hint:['누나랑 제작진 메시지에 답해봐요.','톡 앱에 안 읽은 대화가 있어요.','입소 전에 폰을 둘러봐도 좋아요. 사진, 음악, 캘린더…']},
    {sleep:1500},
    {msg:['pd','pd','곧 숙소에 도착합니다. 10시 30분부터 외부 연락이 제한됩니다. 정리할 것이 있다면 지금 해주세요.']},
    {do:()=>{S.flags.pdNear=true;}},
    {wait:()=>S.flags.albumDecided, hint:['사진 앱의 "우리" 앨범을 열어봐요.','입소 전에 그 앨범을 어떻게 할지 정해야 해요.']},
    {sleep:1200},
    {do:()=>{S.time=10*60+30;S.focus=true;S.battery-=4;closeOutside();toast('집중 모드 · 촬영 중');}},
    {sleep:1800},
    {do:()=>{S.flags.inHouse=true;}},
    {start:'house1'},
    {wait:()=>done('house1')},
    {sleep:2500},{start:'mg1'},
    {wait:()=>done('mg1'), hint:['{mg.s} 씨가 1:1 메시지를 보냈어요.']},
    {sleep:2000},
    {do:()=>{S.time=14*60+10;S.battery-=6;}},
    {msg:['pd','pd','첫날 단체사진입니다 📸 공유 앨범에도 올려두었어요.']},
    {msg:['pd','pd','',{kind:'photo',data:'group'}]},
    {do:()=>{S.flags.groupPosted=true;}},
    {wait:()=>S.flags.sawGroup, hint:['제작진이 올린 단체사진을 열어봐요.','사진 속 사람을 눌러보면 뭔가 보여요.']},
    {sleep:2500},
    {do:()=>{S.time=16*60+20;}},
    {start:'so1'},
    {sleep:4000},
    {start:'house2'},
    {wait:()=>done('house2'), hint:['하우스 단톡에서 저녁 메뉴 투표가 열렸어요.']},
    {sleep:2000},
    {do:()=>{S.time=17*60+40;S.battery-=5;}},
    {msg:['pd','pd','X 소개서가 도착했습니다. 본인의 X가 작성한 소개서는 본인에게만 공개됩니다.']},
    {msg:['pd','pd','',{kind:'letter',data:'theirs'}]},
    {do:()=>{S.flags.letterPosted=true;}},
    {wait:()=>S.flags.letterDone, hint:['제작진 방에 소개서가 도착했어요.','편지를 끝까지 내리면 반응을 고를 수 있어요.']},
    {sleep:2000},
    {start:'house3'},
    {wait:()=>done('house3')},
    {sleep:1500},{start:'hj1'},
    {wait:()=>done('hj1'), hint:['{hj.s} 씨가 메시지를 보냈어요.']},
    {sleep:1500},
    {do:()=>{S.time=21*60+5;S.battery-=6;}},
    {msg:['pd','pd','방 배정 안내\n{ex.s} · {mg.s}\n{me.s} · {js.s}\n{hj.s} · {so.s}\n{ca.s} · {cb.s}']},
    {sleep:1800},
    {sheet:{inner:true,cap:'방에 혼자 있다. {js.s} 씨는 씻으러 갔다.',q:'편지를 아직 쥐고 있다.\n메모를 열었다.',o:[{l:'가사를 쓴다'}]}},
    {do:()=>{S.flags.memoOpen=true;}},
    {wait:()=>S.flags.memoDone, hint:['메모 앱 가사 폴더에 새 메모가 생겼어요.']},
    {sleep:1200},{start:'js1'},
    {sleep:5000},{start:'mg2'},
    {wait:()=>done('mg2')&&done('js1'), hint:['답장을 기다리는 사람이 있어요.']},
    {sleep:1500},
    {do:()=>{S.time=22*60;S.battery-=3;}},
    {msg:['pd','pd','첫 번째 문자를 보내주세요.\n받는 사람에게 보낸 사람은 공개되지 않습니다. 한 사람에게만, 한 번만 보낼 수 있어요.']},
    {do:()=>{S.flags.smsOpen=true;}},
    {wait:()=>S.sms.sent, hint:['메시지 앱에서 새 메시지를 써봐요.','메시지 앱 오른쪽 위 연필 버튼이에요.']},
    {sleep:3000},
    {do:()=>{S.time=22*60+40;}},
    {do:()=>receiveSms()},
    {wait:()=>S.sms.inbox.every(m=>m.read), hint:['문자가 도착했어요. 메시지 앱을 확인해봐요.']},
    {sleep:5000},
    {do:()=>{S.time=23*60+30;S.battery-=2;}},
    {sheet:{inner:true,cap:'오후 11:30 · 불이 꺼졌다',q:'오늘 하루가 끝났다.\n…아직 잠이 안 온다.',o:[{l:'폰을 내려놓는다'}]}},
    {do:()=>endDay()},
  ],
  pd0:[
    {msg:['pd','pd','[입소 안내] 오늘 10시 30분 입소 예정입니다.\n이번 시즌은 휴대폰을 사용하실 수 있어요. 단, 입소 후에는 외부 연락이 제한되고 출연자 간 연락만 가능합니다.',{d:DATES[1].full}],quick:true},
    {msg:['pd','pd','매일 밤 10시에는 익명 문자를 보내게 됩니다. 확인하셨으면 답장 부탁드려요.'],quick:true},
    {choice:'pd',o:[
      {l:'네 확인했습니다',fx:{pdOk:true}},
      {l:'네!! 잘 부탁드려요',fx:{pdOk:true}},
    ]},
    {msg:['pd','pd','감사합니다. 곧 뵙겠습니다 :)']},
  ],
  sis:[
    {msg:['sis','sis','도착했어?',{d:DATES[1].full}],quick:true},
    {msg:['sis','sis','진짜 괜찮은 거 맞지'],quick:true},
    {msg:['sis','sis','{ex.s}도 나오는 거 알고 가는 거잖아'],quick:true},
    {choice:'sis',o:[
      {l:'괜찮아. 다 끝난 얘기야',fx:{sisDone:true,sway:1},go:'fine'},
      {l:'몰라 나도',fx:{sisDone:true,dist:1},go:'honest'},
      {l:'걔 얘기 하지 마',fx:{sisDone:true,dist:-1},go:'nope'},
    ]},
    {label:'fine'},{msg:['sis','sis','다 끝난 얘기인 사람이 거길 왜 나가']},{msg:['sis','sis','ㅋㅋ 알겠어 알겠어']},{go:'end'},
    {label:'honest'},{msg:['sis','sis','그래 모르는 게 정상이지']},{msg:['sis','sis','7년이 어디 가냐']},{go:'end'},
    {label:'nope'},{msg:['sis','sis','넵']},{msg:['sis','sis','근데 너 프사 아직 안 바꿨더라']},{go:'end'},
    {label:'end'},
    {msg:['sis','sis','울고 싶으면 바로 전화해']},
    {msg:['sis','sis','아 전화 안 되지 ㅋㅋㅋ 그럼 그냥 울어']},
  ],
  ec:[
    {msg:['ec','ec','형 2절 가사 언제 줘요ㅠ',{d:DATES[1].full}],quick:true},
    {msg:['ec','ec','마감 다음 주 금요일인 거 아시죠'],quick:true},
    {choice:'ec',o:[
      {l:'들어가서 쓸게',fx:{}},
      {l:'메모에 써둔 거 있어. 근데 그거 못 써',fx:{ecMemo:true},go:'memo'},
      {l:'답장하지 않기',silent:true,fx:{ecIgnore:true},go:'end'},
    ]},
    {msg:['ec','ec','넵 화이팅 🙏']},{go:'end'},
    {label:'memo'},{msg:['ec','ec','왜요?']},{msg:['ec','ec','아 혹시…']},{msg:['ec','ec','아 아닙니다 ㅎㅎ 형 화이팅']},
    {label:'end'},
  ],
  house1:[
    {sys:['house','{pd.s}님이 "{pd.s} · 하우스"를 만들었습니다.']},
    {sys:['house','{me.s}님, {ex.s}님, {mg.s}님 외 5명이 들어왔습니다.']},
    {msg:['house','pd','출연자분들 반갑습니다. 이 방은 출연자 전용 방입니다. 첫 인사 부탁드려요 :)']},
    {msg:['house','so','안녕하세요!! 막내일 것 같은 {so}입니다 🙌'],d:2200},
    {msg:['house','hj','{hj}입니다. 잘 부탁드려요.'],d:2500},
    {msg:['house','mg','{mg}'],d:1800},
    {msg:['house','mg','근데 지금 다 거실에 있는데 단톡으로 인사하는 거 너무 웃기지 않나요'],d:1600},
    {msg:['house','js','ㅋㅋㅋㅋ인정'],d:1200},
    {msg:['house','ca','{ca}입니다~'],d:1800},
    {msg:['house','cb','{cb}입니다'],d:1500},
    {choice:'house',o:[
      {l:'{me}입니다. 저도 지금 거실이에요',fx:{}},
      {l:'{mg.s} 씨 그럼 말로 하세요 ㅋㅋ',fx:{mg:2,banter1:true},rx:['mg','😆'],go:'ban'},
      {l:'{me}입니다.',fx:{dist:-1}},
    ]},
    {go:'wait'},
    {label:'ban'},
    {msg:['house','mg','아 바로 공격 들어오네 ㅋㅋㅋㅋ']},
    {msg:['house','mg','마음에 들어요'],d:1200},
    {msg:['house','so','ㅋㅋㅋㅋㅋ 두 분 아는 사이예요??'],d:1500},
    {label:'wait'},
    {do:()=>{S.flags.holdOne=true;}},
    {sleep:5200},
    {msg:['house','ex','{ex}입니다.'],d:2600},
    {do:()=>{S.flags.holdOne=false;markGroupRead();}},
  ],
  mg1:[
    {msg:['mg','mg','{me.s} 씨 맞죠?']},
    {msg:['mg','mg','소파 끝에 왜 그렇게 붙어 앉아요 ㅋㅋ 떨어질 것 같던데']},
    {choice:'mg',timeout:45,onTimeout:2,o:[
      {l:'자리가 거기밖에 없었어요',fx:{mg:1}},
      {l:'{mg.s} 씨가 너무 부담스럽게 쳐다봐서요',fx:{mg:2,banter2:true}},
      {l:'읽고 답하지 않기',silent:true,fx:{mg:-1,mgRead:true},go:'ignored'},
    ]},
    {msg:['mg','mg','ㅋㅋㅋㅋㅋ 그건 인정']},{go:'q2'},
    {label:'ignored'},
    {sleep:4000},
    {msg:['mg','mg','읽씹 ㅋㅋㅋ 차갑네']},
    {msg:['mg','mg','좋아요 저 그런 거 좋아함']},
    {label:'q2'},
    {msg:['mg','mg','근데 우리 처음 보는 거 맞죠? 이상하게 편해서']},
    {choice:'mg',o:[
      {l:'처음 봐요. 제가 원래 낯을 안 가려요',fx:{mg:1}},
      {l:'편한 건 {mg.s} 씨 성격 때문인 듯',fx:{mg:2},rx:['mg','❤️']},
      {l:'편하면 좋은 거죠 뭐',fx:{mg:1,sway:1}},
    ]},
    {msg:['mg','mg','아 그리고']},
    {msg:['mg','mg','저기 맨 끝에 혼자 앉아 있는 분. {ex.s} 씨?']},
    {msg:['mg','mg','아까부터 폰만 보던데. 딱 X 있는 사람 같지 않아요?']},
    {choice:'mg',o:[
      {l:'글쎄요. 잘 모르겠는데',fx:{lie1:true}},
      {l:'왜요, 궁금해요?',fx:{mg:1},go:'curious'},
      {l:'그런 거 함부로 추측하면 안 돼요',fx:{mgSus:1},go:'serious'},
    ]},
    {msg:['mg','mg','하긴 첫날부터 알면 재미없지 ㅋㅋ']},{go:'end'},
    {label:'curious'},{msg:['mg','mg','저요? 저는 {me.s} 씨가 더 궁금한데']},{msg:['mg','mg','ㅋㅋ 농담']},{go:'end'},
    {label:'serious'},{msg:['mg','mg','오 갑자기 진지']},{msg:['mg','mg','알겠어요 ㅋㅋ 안 할게요']},
    {label:'end'},
  ],
  so1:[
    {msg:['so','so','형!! 아까 제 캐리어 들어주셔서 감사했어요 🥹']},
    {msg:['so','so','형이라고 불러도 되죠?? 나이 모르지만 형 같아서']},
    {choice:'so',timeout:60,onTimeout:2,o:[
      {l:'응 편하게 불러',fx:{so:2},rx:['so','❤️']},
      {l:'나이 공개 전까지는 비밀로 할게요 ㅋㅋ',fx:{so:1}},
      {l:'나중에 답하기',silent:true,fx:{soLate:true},go:'end'},
    ]},
    {msg:['so','so','헤헤 넵!!']},
    {label:'end'},
  ],
  house2:[
    {msg:['house','so','저녁 메뉴 투표 올릴게요!!']},
    {msg:['house','so','',{kind:'poll',data:'dinner'}]},
    {wait:()=>S.poll.dinner&&S.poll.dinner.me, hint:['단톡 투표에서 메뉴를 골라봐요.']},
    {do:()=>animatePoll()},
    {sleep:5200},
    {msg:['house','so','김치찌개 당첨 🎉']},
    {msg:['house','mg','삼겹살 진 거 인정 못 함'],d:1600},
    {msg:['house','hj','{mg.s} 씨 그럼 설거지 하세요'],d:2000},
    {do:()=>addSide('hjtext')},
    {msg:['house','mg','아 왜 저만'],d:1200},
    {choice:'house',o:[
      {l:'저도 {hj.s} 씨 의견에 한 표',fx:{hj:1,mg:1},rx:['hj','👍']},
      {l:'제가 같이 할게요',fx:{mg:2,dishes:true},rx:['mg','❤️']},
      {l:'구경만 하기',silent:true,fx:{}},
    ]},
  ],
  house3:[
    {msg:['house','so','소개서 읽고 우신 분…? 😭 저 울 뻔']},
    {msg:['house','js','저 울었어요 ㅋㅋㅋ 아직도 눈 부음'],d:2000},
    {msg:['house','ca','근데 {mg.s} 씨 지금 화장실에서 20분째 안 나와요'],d:2200},
    {msg:['house','so','ㅋㅋㅋㅋㅋㅋ {mg.s} 씨 괜찮아요??'],d:1400},
    {msg:['house','cb','휴지 한 통 들고 들어가는 거 봄'],d:1700},
    {msg:['house','js','아까 단톡으로 인사하는 거 웃기다던 사람 어디 갔어요 ㅋㅋㅋ'],d:1900},
    {msg:['house','so','{mg.s} 씨 답장 없음 = 아직 우는 중',{key:'mgCrying'}],d:1500},
    {msg:['house','hj','울 줄 알았어요.',{key:'hjKnew'}],d:3000},
    {do:()=>addSide('hjcry')},
    {msg:['house','so','{me.s} 형은요?? 울었어요??'],d:2000},
    {choice:'house',o:[
      {l:'저는 웃었어요 ㅋㅋ',fx:{laughed:true}},
      {l:'안 울었어요',fx:{}},
      {l:'{mg.s} 씨 문 앞에 휴지 더 갖다 놓을까요',fx:{mg:2,teaseMg:true},go:'tease'},
      {l:'답하지 않기',silent:true,fx:{}},
    ]},
    {go:'ex'},
    {label:'tease'},
    {msg:['house','js','ㅋㅋㅋㅋㅋㅋㅋ 제가 갖다 놓을게요'],d:1500},
    {msg:['house','ca','{me.s} 씨 은근 독하다'],d:1600},
    {label:'ex'},
    {sleep:2600},
    {msg:['house','ex','저는 좀 울었어요.',{key:'exCried'}],d:3400},
    {do:()=>{addClue('cried');S.st.under+=1;}},
    {msg:['house','so','헉 {ex.s} 씨 😭'],d:1500},
    {msg:['house','ca','오늘 우는 사람 왜 이렇게 많아 ㅋㅋㅋ'],d:1700},
  ],
  hj1:[
    {msg:['hj','hj','{me.s} 씨, 괜찮아요?']},
    {msg:['hj','hj','아까 소개서 받고 표정이 좀… 혹시 오지랖이면 무시해요.']},
    {choice:'hj',timeout:50,onTimeout:2,o:[
      {l:'괜찮아요. 신경 써주셔서 감사해요',fx:{hj:1}},
      {l:'…티 났어요?',fx:{hj:2,hjSaw:true},go:'saw'},
      {l:'읽고 답하지 않기',silent:true,fx:{hj:-1},go:'end'},
    ]},
    {msg:['hj','hj','다행이다. 필요하면 말해요.']},{go:'end'},
    {label:'saw'},
    {msg:['hj','hj','조금요. 저만 봤을 거예요.']},
    {msg:['hj','hj','저도 첫날 그랬어서. 아무 말 안 할게요.']},
    {label:'end'},
  ],
  js1:[
    {msg:['js','js','룸메님']},
    {msg:['js','js','혹시 몇 년생이에요? 나이 공개 전인데 궁금해서 잠이 안 옴']},
    {choice:'js',o:[
      {l:'비밀인데요',fx:{js:1},go:'secret'},
      {l:'그쪽부터 말하면요',fx:{js:2},go:'you'},
      {l:'읽고 눕기',silent:true,fx:{jsRead:true},go:'end'},
    ]},
    {label:'secret'},{msg:['js','js','아 치사해']},{msg:['js','js','그럼 저도 비밀 ㅋ']},{go:'next'},
    {label:'you'},{msg:['js','js','제가 먼저요? 싫은데요']},{msg:['js','js','…근데 느낌상 동갑일 듯. 말 놓을 각']},{do:()=>{S.flags.jsSameAge=true;}},
    {label:'next'},
    {msg:['js','js','그리고 저 코 골면 베개 던져도 됨. 대신 세게는 말고'],d:2000},
    {choice:'js',o:[
      {l:'벽돌 베개로 던질게요',fx:{js:2,jsBanter:true},rx:['js','😆']},
      {l:'저도 골면 던져요 그럼',fx:{js:1}},
    ]},
    {msg:['js','js','ㅋㅋㅋㅋㅋ 벌써 싸울 것 같네 좋아요']},
    {msg:['js','js','내일 아침 누가 먼저 일어나나 내기']},
    {label:'end'},
  ],
  mg2:[
    {msg:['mg','mg','단톡 다 봤어요']},
    {msg:['mg','mg','저 안 울었어요',{key:'mgDenial'}],d:1800},
    {msg:['mg','mg','휴지는 원래 많이 쓰는 편임'],d:1600},
    {choice:'mg',o:[
      {l:'네 안 우셨죠 ㅋㅋ',fx:{mg:2}},
      {l:'…괜찮아요?',fx:{mg:1,mgSoft:true},go:'soft'},
      {l:'읽기만 하기',silent:true,fx:{mg:-1},go:'room'},
    ]},
    {msg:['mg','mg','아 진짜 ㅋㅋㅋ 놀리지 마요']},{go:'room'},
    {label:'soft'},
    {msg:['mg','mg','…네']},
    {msg:['mg','mg','저보고 다정하고 활발한 사람이래요'],d:2400},
    {msg:['mg','mg','그 사람한텐 그게 좀 시끄러웠을 텐데'],d:2200},
    {do:()=>addSide('mgletter')},
    {msg:['mg','mg','아 이런 얘기 하면 안 되나 ㅋㅋ 잊어요'],d:1800},
    {label:'room'},
    {sleep:2500},
    {msg:['mg','mg','아 근데 살려줘요']},
    {msg:['mg','mg','룸메가 너무 조용해요']},
    {msg:['mg','mg','{ex.s} 씨 아까부터 침대에 앉아서 편지만 봐요. 사연 있는 사람 맞다니까'],d:2600},
    {choice:'mg',o:[
      {l:'그냥 두세요',fx:{mgSus:1,dist:1},go:'leave'},
      {l:'편지요?',fx:{},go:'ask'},
      {l:'{mg.s} 씨가 너무 시끄러운 거 아니고요?',fx:{mg:2}},
    ]},
    {msg:['mg','mg','저 오늘 한 마디도 안 했거든요 ㅋㅋ 울기만 함']},{go:'end'},
    {label:'leave'},{msg:['mg','mg','오…?']},{msg:['mg','mg','알겠어요 둘게요']},{msg:['mg','mg','근데 왜 {me.s} 씨가 편 들어요 ㅋㅋ']},{go:'end'},
    {label:'ask'},{msg:['mg','mg','네 접었다 폈다 계속']},{msg:['mg','mg','아까 다시 보니까 눈 빨개요. 저처럼']},{do:()=>addClue('roommate')},
    {label:'end'},
  ],
};

/* 익명 문자 선택지 */
window.SMS_OPTS = {
  ex:['소개서 잘 읽었어요.','잘 지냈어요?','오늘 우셨다면서요.'],
  mg:['소파 끝자리는 이제 안 앉을게요.','휴지 모자라면 말해요.','내일은 말로 해요. 단톡 말고.'],
  _:['오늘 덕분에 많이 웃었어요.','내일은 더 얘기해보고 싶어요.','첫날이라 긴장했는데, 고마웠어요.'],
};

/* 가사 메모: 곡 제목 → 첫 줄 → 둘째 줄 */
window.SONGS = ['Dear. My Darling','장난쳐','있잖아','Amnesia'];
window.LYRICS = {
  'Dear. My Darling':{
    l1:['My dear darling','이 글이 너에게 읽힐 쯤엔',"You're not darling anymore"],
    l2:['슥 훑고 툭 버려줘요','모르겠지만 너와는','Tango를 추는 듯 했고'],
    l2c:'시린 겨울 뒤 끝내 봄이'},
  '장난쳐':{
    l1:['I know I messed up what we had','예고도 없이, 장난쳐?','Love him like you used to love me'],
    l2:['Love him like you used to, 장난쳐?',"That's supposed to be me, close to you",'나 없이도, good day, good day'],
    l2c:'행복한 척이라고 말해줘'},
  '있잖아':{
    l1:['있잖아 말야','괜찮지 않은 얘기를 하려 해','아마 널 울릴지도 몰라'],
    l2:['우리 헤어져 왠지 넌 눈치챈 아픈 말','뾰로통한 표정부터 조용한 입술까지','꼭 한번을 웃겨보려 대사를 달달 외고'],
    l2c:'오래 널 못 보는 게 슬프지 않고 아프지 않아 난'},
  'Amnesia':{
    l1:['매일같이 반복되네','Think I have amnesia, amnesia, yeah','지겹지도 않게 다퉈 돌아서면 후회해, 희한해'],
    l2:['Oh 물어뜯고 할퀴고 늘 다투고','좋을 땐 또 뭐가 그리 좋다고','Think I have amnesia 약도 없다고'],
    l2c:'Sorry 미안 싹싹 빌어도'},
};
/* 6일차에 2절을 끝낼 때 쓰는 줄 */
LYRICS['Dear. My Darling'].l3=["I\'ll never love you again",'애쓰진 않을게요',"I'll never love you again"];
LYRICS['Dear. My Darling'].l4=['훑고 버려줘, baby, oh','그대는 행복해요','My darling, you'];
LYRICS['장난쳐'].l3=['나도 이제 새로운 사람이','생겼고, 아주 좋아 이 설렘이','네 눈에 박힌 하트, 딱 봐도 커플이야'];
LYRICS['장난쳐'].l4=['잠깐만, 이건 좀 반칙 (no way)','거짓 적선이라도 줘','나 없이도, good day, 장난쳐?'];
LYRICS['있잖아'].l3=['내일은 없이 밤을 지새곤 했지','몇 번을 날 되돌아 또 묻고 다시 물어봐도','첫사랑은 안 된다고 피하고 싶던 그 말을'];
LYRICS['있잖아'].l4=['넘기지도 못하고 벌써 난','너를 사랑하지 않아','사랑한 건 분명 맞아'];
LYRICS['Amnesia'].l3=['Oh, oh 답장 늦는다고 화내던','넌 한 시간째 뭐 하고 있는지','결국엔 자존심 버리고 전화를 걸어'];
LYRICS['Amnesia'].l4=['내가 원하던 사이는 이게 아니었는데','Oh 하루도 안 걸려 다시 only you','우린 그냥 천생연분인 거야'];
window.LYRIC_OPTS = ()=>{
  const n=S.notes; if(!n.title) return SONGS;
  const L=LYRICS[n.title]; const k=(n.lines||[]).length;
  if(k===0) return L.l1;
  if(k===1){ const a=L.l2.slice(); if(S.clues.cried) a[2]=L.l2c; return a; }
  if(k===2) return L.l3; return L.l4;
};
