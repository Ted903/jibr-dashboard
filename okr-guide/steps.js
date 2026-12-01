// 장면 대본: text = 자막, say = 음성(없으면 text), shot = 화면, cam = 카메라 초점, hl = 강조, cur = 커서 동작
window.STEPS = [
  // 0. 오프닝
  {sc:0, type:'title', title:'온라인팀 OKR 대시보드', sub:'신입 사원 사용 가이드 · 약 4분',
   text:'안녕하세요. 온라인팀 OKR 대시보드 사용법을 4분 안에 알려 드릴게요.',
   say:'안녕하세요. 온라인팀 오케이알 대시보드 사용법을, 4분 안에 알려 드릴게요.'},

  // 1. 대시보드 한눈에
  {sc:1, shot:'s01_overview', cam:'full', hl:['card1','card2'],
   text:'이 대시보드는 매일 아침 회의 때, 팀원 모두의 할 일을 한 화면에서 함께 보는 곳입니다.'},
  {sc:1, shot:'s01_overview', cam:'nav', hl:['morning','log','dash','okr'], num:true,
   text:'왼쪽 메뉴에서 아침 회의, 회의 로그, 대시보드, 팀원 OKR 관리로 이동할 수 있어요.',
   say:'왼쪽 메뉴에서 아침 회의, 회의 로그, 대시보드, 팀원 오케이알 관리로 이동할 수 있어요.'},
  {sc:1, shot:'s01_overview', cam:'full', hl:[], cur:{to:'morning', click:true, thenHl:['card1','card2']},
   text:'출근하면 먼저 아침 회의 화면을 열고, 내 이름이 적힌 카드를 찾으면 됩니다.'},

  // 2. 내 카드 읽는 법
  {sc:2, shot:'s02_card', cam:'card', hl:['todoSec','rep'], num:true,
   text:'카드 하나가 한 사람의 하루입니다. 위에서부터 할 일, 중요 업무, 반복 업무 순서로 나뉘어 있어요.'},
  {sc:2, shot:'s02_card', cam:'header', hl:['count'],
   text:'오른쪽 위 숫자는 오늘 끝낸 일과 전체 할 일의 개수예요.'},
  {sc:2, shot:'s02_card', cam:'todoSec', hl:['zoneHigh','zoneMid','zoneLow'], num:true,
   text:'할 일은 긴급도에 따라 높음, 중간, 낮음 칸으로 자동 정리됩니다.'},

  // 3. 할 일 추가
  {sc:3, shot:'s02_card', cam:'todoSec', hl:[], cur:{to:'addTodo', click:true, then:'s03_addmodal', thenCam:'modal', thenHl:['member']},
   text:'할 일을 적으려면 할 일 옆의 추가 버튼을 누릅니다.'},
  {sc:3, shot:'s03_addmodal', cam:'modal', hl:['text','preview'], num:true,
   text:'한 줄에 하나씩 적으면, 여러 줄을 한 번에 각각 등록할 수 있어요.'},
  {sc:3, shot:'s03_addmodal', cam:'modal', hl:['prio'],
   text:'긴급도는 셋 중에 고릅니다. 높음은 오늘 반드시, 중간은 오늘 안에, 낮음은 여유 있을 때 할 일이에요.'},
  {sc:3, shot:'s03_addmodal', cam:'modal', hl:[], cur:{to:'save', click:true, then:'s04_added', thenCam:'todoSec', thenHl:['new1','new2']},
   text:'추가 버튼을 누르면 카드에 바로 들어갑니다.'},
  {sc:3, shot:'s04_added', cam:'card', hl:['card'],
   text:'따로 저장하지 않아도 입력하는 즉시 저장되고, 다른 팀원 화면에도 바로 보여요.'},

  // 4. 긴급도 · 오늘 집중 · 옮기기
  {sc:4, shot:'s04_added', cam:'todoSec', hl:[], cur:{to:'chipQ', click:true, then:'s05_prio', thenCam:'todoSec', thenHl:['rowQ']},
   text:'긴급도 칩을 누를 때마다 높음, 중간, 낮음 순서로 바뀝니다.'},
  {sc:4, shot:'s05_prio', cam:'todoSec', hl:[], cur:{to:'@s04_added.starP', click:true, then:'s06_focus', thenCam:'todoSec', thenHl:['focusZone']},
   text:'오늘 꼭 끝낼 일은 별표를 누르세요. 맨 위 오늘 집중 칸으로 올라갑니다.'},
  {sc:4, shot:'s06_focus', cam:'todoSec', hl:['focusZone'],
   text:'오늘 집중은 다섯 개 이내로 고르는 게 좋아요. 높음이 너무 많으면 경고가 뜹니다.'},
  {sc:4, shot:'s07_hover', cam:'todoSec', hl:['drag'], cur:{to:'drag', click:false},
   text:'왼쪽 점 손잡이를 잡고 끌면, 다른 긴급도 칸이나 다른 사람 카드로 옮길 수도 있어요.'},

  // 5. 수정 · 보류 · 삭제
  {sc:5, shot:'s07_hover', cam:'rowM', hl:['edit','holdBtn','del'], num:true,
   text:'할 일에 마우스를 올리면 버튼 세 개가 보입니다. 연필은 수정, 일시정지는 보류, 엑스는 삭제예요.'},
  {sc:5, shot:'s07_hover', cam:'todoSec', hl:[], cur:{to:'holdBtn', click:true, then:'s08_hold', thenCam:'todoSec', thenHl:['hold']},
   text:'당장은 못 하지만 지우기 아까운 일은 보류함에 넣어 두세요. 보류함을 열면 다시 꺼낼 수 있어요.'},

  // 6. 완료 체크 · 이월
  {sc:6, shot:'s08_hold', cam:'card', hl:[], cur:{to:'@s09_done.cbA', click:true, then:'s09_done', thenCam:'card', thenHl:['rowA','count']},
   text:'일을 끝내면 왼쪽 동그라미를 눌러 체크합니다. 완료 개수도 함께 올라가요.'},
  {sc:6, shot:'s09_done', cam:'todoSec', hl:['chipD2'],
   text:'오늘 못 끝낸 일은 다음 날로 자동으로 넘어가고, D+숫자로 며칠째인지 표시됩니다.',
   say:'오늘 못 끝낸 일은 다음 날로 자동으로 넘어가고, 디 플러스 숫자로 며칠째인지 표시됩니다.'},
  {sc:6, shot:'s09_done', cam:'todoSec', hl:['chipD'],
   text:'7일 이상이면 노란색, 14일 이상이면 빨간색이 됩니다. 빨간 일은 회의 때 꼭 이야기해 주세요.',
   say:'칠 일 이상이면 노란색, 십사 일 이상이면 빨간색이 됩니다. 빨간 일은 회의 때 꼭 이야기해 주세요.'},

  // 7. 중요 업무 · 반복 업무
  {sc:7, shot:'s10_keyrep', cam:'keyrep', hl:['keySec'],
   text:'중요 업무에는 이번 주나 이번 달처럼 길게 가져갈 큰 일을 적어 둡니다.'},
  {sc:7, shot:'s10_keyrep', cam:'keyrep', hl:['repSec'], cur:{to:'chipW', click:true, then:'s11_weekly', thenCam:'keyrep', thenHl:['repRow']},
   text:'반복 업무는 매일, 매주, 매달 하는 일이에요. 일, 주, 월 버튼을 누르면 단위별로 볼 수 있어요.'},
  {sc:7, shot:'s11_weekly', cam:'keyrep', hl:['badge'],
   text:'항목 앞의 작은 배지를 누르면 반복 주기를 바꿀 수 있습니다.'},

  // 8. 회의 저장 · 회의 로그
  {sc:8, shot:'s01_overview', cam:'top', hl:[], cur:{to:'finish', click:true, then:'s12_saved', thenCam:'top', thenHl:['saved']},
   text:'회의가 끝나면 오른쪽 위 회의 완료 저장을 누릅니다.'},
  {sc:8, shot:'s12_saved', cam:'top', hl:['tabs'],
   text:'위쪽 날짜 버튼으로 지난 회의를 다시 볼 수 있고, 저장된 날에는 체크 표시가 붙어요.'},
  {sc:8, shot:'s13_log', cam:'full', hl:['log','copy'], num:true,
   text:'회의 로그 메뉴에서는 날짜별 기록을 모아 보고, 구글챗 형식으로 복사할 수도 있습니다.'},
  {sc:8, shot:'s12_saved', cam:'full', hl:['card1'],
   text:'팀원 카드 순서는 매일 아침 9시 30분 구글챗 게시에도 그대로 쓰입니다.',
   say:'팀원 카드 순서는, 매일 아침 아홉시 삼십분 구글챗 게시에도 그대로 쓰입니다.'},

  // 9. 휴대폰
  {sc:9, type:'phone', shot:'m01_picker',
   text:'휴대폰에서도 같은 주소로 열 수 있어요. 처음 열면, 나는 누구인가요 창에서 내 이름을 고르세요.'},
  {sc:9, type:'phone', shot:'m02_me',
   text:'그러면 내 카드가 맨 위에 펼쳐지고, 아래 할 일 버튼으로 바로 추가할 수 있습니다.'},

  // 10. 마무리
  {sc:10, type:'outro',
   text:'마지막으로 세 가지만 기억하세요. 아침에 오늘 할 일 적기, 오늘 집중은 다섯 개 이내, 끝낸 일은 바로 체크.',
   say:'마지막으로 세 가지만 기억하세요. 하나, 아침에 오늘 할 일 적기. 둘, 오늘 집중은 다섯 개 이내. 셋, 끝낸 일은 바로 체크.'},
  {sc:10, type:'outro',
   text:'궁금한 점은 팀장님께 편하게 물어보세요. 감사합니다.'}
];
window.SCENES = ['오프닝','대시보드 한눈에','내 카드 읽는 법','할 일 추가','긴급도 · 오늘 집중','수정 · 보류 · 삭제','완료 체크 · 이월','중요 업무 · 반복 업무','회의 저장 · 회의 로그','휴대폰에서 쓰기','마무리'];
