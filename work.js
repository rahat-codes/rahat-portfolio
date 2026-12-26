// Each record powers the project index, case study, and lab.
function portfolioWork(t, github) {
  return [
    {
      art:() => '<img src="dob.png" alt="">', demo:t => campusDemo(0,t), mount:(root,t) => mountCampusDemo(root,0,t),
      title: 'DOB Attendance',
      short: t('QR 출석', 'Check-in'),
      url:'https://dob-hub.vercel.app/',
      source:github+'/dob-attendance-participation-hub',
      stack:'React · TypeScript · Firebase Auth · Firestore · Express',
      category:t('웹 앱 · 동아리에서 사용 중','Web app · In use at DOB'),
      summary:t('제가 공동 창립한 동아리에서 쓰는 QR 출석 앱입니다.','I built the QR check-in app we use at Den of Builders, the student community I co-founded.'),
      question:t('한 사람이 같은 QR을 두 번 찍으면 어떻게 될까요?', 'What happens if someone checks in twice?'),
      decision:t('운영진이 모임을 열면 화면의 QR 코드가 주기적으로 바뀝니다. 회원이 휴대폰으로 스캔하면 Firestore 규칙에서 회원 자격과 세션 상태, 코드 유효 시간을 확인합니다. 출석 기록을 한 번만 저장하므로 같은 코드를 다시 찍어도 참석 인원이 늘지 않습니다.', 'When I open a workshop session, the kiosk displays a rotating QR code. Firestore rules check membership, session status and token expiry. Each member gets one record per session, even if they scan twice.'),
      result:t('참여 현황은 공개해도 회원 정보는 보호해야 합니다.', 'A public leaderboard needs very little data.'),
      detail:t('월별 참여 현황을 보여 주기 위해 회원 명부 전체를 공개할 필요는 없습니다. 공개용 순위 데이터를 별도로 만들어 운영진은 출석 내역을 관리하고 회원은 공개 화면에서 참여 현황만 확인할 수 있도록 했습니다.', 'Members want to see how often they take part. Organizers also need private contact details. I separated those records and gave the public leaderboard its own collection so visitors can follow participation without access to the member directory.'),
      other:'#community',more:t('Den of Builders 활동 보기','Meet Den of Builders')
    },
    {
      art:() => illustration(1), demo:t => campusDemo(1,t), mount:(root,t) => mountCampusDemo(root,1,t),
      title:'CampusAR',
      short:t('길 찾기','Routing'),
      url:github+'/campusar',
      stack:'Flutter · Dart · SQLite · FastAPI · PostgreSQL',
      category:t('모바일 시제품 · 가상 지도','Mobile prototype · Sample map'),
      summary:t('인터넷 연결 없이 건물을 찾고 보행 경로를 계산하는 캠퍼스 앱입니다.','Students can search for a building and get a walking route even with their phone in airplane mode.'),
      question:t('네트워크가 끊겨도 길을 찾을 수 있을까요?', 'What still works in airplane mode?'),
      decision:t('앱을 처음 열면 건물과 보행로 데이터를 기기의 SQLite에 저장합니다. 휴대폰은 Dart로 구현한 A* 알고리즘으로 경로를 계산합니다. 서버에서도 같은 가중치로 계산할 수 있도록 Python으로 구현했습니다.', 'I bundled building and footpath data with the app and loaded it into SQLite on first launch. I wrote the A* pathfinder in Dart for the phone and mirrored it in Python for the server. Both use the same path weights.'),
      result:t('경로 계산과 내 위치 추적을 구분했습니다.', 'A route is only part of the walk.'),
      detail:t('인터넷 없이도 경로를 계획할 수 있지만 실시간 안내에는 GPS가 필요합니다. 카메라 화면의 화살표는 GPS와 나침반으로 대략적인 방향을 알려 줍니다. 시제품은 가상 지도를 사용하며 실제 동명대학교 교내 경로를 안내하지 않습니다.', 'The phone can plan the path offline. Following it live still requires a GPS fix, and the camera arrow uses the compass to estimate direction. This prototype uses fictional building data. I kept the graph separate so another campus could supply its own paths.'),
      other:github+'/free_campus_map',more:t('OpenStreetMap 기반 시제품','My OpenStreetMap prototype')
    },
    {
      art:() => illustration(2), demo:t => experimentDemo(2,t), mount:(root,t) => mountExperimentDemo(root,2,t),
      title:t('닭 질병 이미지 분류','Chicken Disease Classification'),
      short:'VGG16',
      url:github+'/Chicken-Disease-Classification-Project',
      stack:'Python · TensorFlow · Keras · VGG16 · YAML',
      category:t('컴퓨터 비전 · 시제품','Computer vision · Prototype'),
      summary:t('VGG16을 이용한 두 클래스 이미지 분류에서 입력 크기가 모델에 미치는 영향을 살펴봅니다.','A transfer learning prototype that shows how input resolution changes the size of a two-class image classifier.'),
      question:t('이미지를 키우면 학습할 값이 얼마나 늘어날까요?', 'What does a larger image cost?'),
      decision:t('이미지 압축 파일을 불러와 ImageNet으로 사전 학습한 VGG16의 가중치를 고정하고, 특징을 펼쳐 두 클래스의 확률을 출력하는 층을 연결했습니다. 입력 크기와 학습률은 별도의 설정 파일에서 조정합니다.', 'I separated data ingestion from model preparation, froze the ImageNet weights in VGG16 and attached a two-class softmax layer. The input size and learning rate live in a configuration file.'),
      result:t('출력층의 크기부터 확인합니다.', 'The last layer tells the story.'),
      detail:t('한 변이 224픽셀인 이미지에서 마지막 특징 맵의 크기는 7 × 7 × 512입니다. 이를 펼치면 출력층의 학습 대상은 가중치 50,176개와 편향 2개입니다. 위 도구는 모델 구조를 계산하는 예시이며 질병 진단 기능은 없습니다.', 'At 224 pixels per side, VGG16 produces a 7 × 7 × 512 feature map. Flattening it gives the final layer 50,176 weights and two biases. The calculator above explores the architecture. The prototype has no published diagnostic performance.'),
      other:'#research',more:t('모델 평가 연구','How I evaluate models')
    },
    {
      art:() => illustration(3), demo:t => experimentDemo(3,t), mount:(root,t) => mountExperimentDemo(root,3,t),
      title:t('스마트 책상 환경 제어 시스템','Adaptive Smart Desk Environment System'),
      short:t('스마트 책상','Smart desk'),
      url:github+'/Adaptive-Smart-Desk-Environment-System',
      stack:'C++ · Arduino · PWM · '+t('조도 · 소리 · 동작 센서','Light, sound & motion sensors'),
      category:t('임베디드 시스템','Embedded system'),
      summary:t('사람의 움직임과 주변 밝기, 소음에 반응해 조명과 부저를 제어하는 책상입니다.','A desk that adjusts its light to the room and responds to noise when someone is there.'),
      question:t('아무도 없는 책상이 소음에 반응해야 할까요?', 'Should an empty desk react to noise?'),
      decision:t('400밀리초마다 센서 값을 읽고 동작 감지 여부를 먼저 확인합니다. 움직임이 감지되지 않으면 조명과 부저를 끕니다. 사람이 감지되면 주변이 어두워질수록 조명을 밝힙니다.', 'I check the motion sensor first in a loop that samples every 400 milliseconds. When it detects no movement, the light and buzzer stay off. When it detects someone, the LED gets brighter as the room gets darker.'),
      result:t('경계값에서 시험해 보세요.', 'Try the boundary.'),
      detail:t('소리 센서 값을 600에 맞춘 다음 601로 올려 보세요. 움직임이 있을 때 600을 넘어야 부저가 켜집니다. 이 값은 데시벨이 아니라 0부터 1023까지의 센서 측정값입니다.', 'Set the sound input to 600, then raise it to 601. With motion detected, that single step switches the buzzer on. The threshold uses the raw sensor reading on a scale of 0 to 1,023. It does not measure decibels.')
    },
    {
      art:receiptArt, demo:receiptDemo, mount:mountReceiptDemo,
      title:t('영수증 스캐너','Receipt Scanner'),
      short:t('영수증','Receipts'),
      url:github+'/receipt-scanner',
      stack:'Flutter · Dart · ML Kit · Drift · SQLite',
      category:t('모바일 앱 · 한국어와 영어','Mobile app · Korean & English'),
      summary:t('한국어와 영어 영수증에서 가게 이름, 날짜, 결제금액을 읽고 기기에 저장하는 앱입니다.','I built a Flutter app that reads Korean and English receipts and keeps a searchable spending history on the phone.'),
      question:t('영수증에서 가장 큰 숫자가 결제금액일까요?', 'What if the biggest number is the cash tendered?'),
      decision:t('모바일 프로그래밍 기말 과제로 만든 앱입니다. ML Kit로 기기에서 문자를 읽고, ‘결제금액’이나 ‘Total’이 있는 줄을 먼저 확인합니다. ‘부가세’, ‘소계’, ‘거스름돈’이 있는 줄은 후보에서 제외합니다.', 'For my mobile programming final, I used ML Kit to read the text on the phone. My parser looks for labels like 결제금액 and Total, skipping lines for tax, subtotals and change. A customer can pay with a ₩10,000 bill for a ₩6,500 meal. Only one amount belongs in their spending history.'),
      result:t('저장하기 전에 확인할 수 있습니다.', 'Let the person holding the receipt decide.'),
      detail:t('인식 결과가 불확실하면 해당 칸을 강조해 수정할 수 있습니다. 확인한 기록은 Drift와 SQLite를 통해 기기에 저장합니다. 선택 기능인 Gemini를 켠 경우에만 인식률이 낮은 텍스트에서 카드 번호와 전화번호를 가린 뒤 외부로 보냅니다.', 'The app flags uncertain fields for review before saving to the local SQLite database. An optional Gemini fallback can send masked text for a second pass. The example above works entirely in the browser using sample text.'),
      other:github+'/receipt-scanner/blob/main/lib/data/parsing/total_extractor.dart',more:t('결제금액 추출 코드','Read the extraction rules')
    },
    {...visionWork(t,github), art:visionArt, demo:visionDemo, mount:mountVisionDemo},
    {...motoWork(t,github), art:motoArt, demo:motoDemo, mount:mountMotoDemo},
    {...tasksWork(t,github), art:tasksArt, demo:tasksDemo, mount:mountTasksDemo}
  ]
}

function labPage(works,t,heading){
  return `<div class="inner lab-page">
    ${heading(t(works.length+'개 프로젝트 체험',works.length+' interactive projects'), t('실험실','Lab'))}
    <div class="filters" role="group" aria-label="${t('실험 선택','Choose a demo')}">
    ${works.map((p,i)=>`<button type="button" aria-pressed="false" data-demo="${i}">${p.short}</button>`).join('')}</div>
    <div class="banner"></div><a class="lab-link"></a>
  </div>`
}
function switchDemo(main,works,i,t){
  const root=main.querySelector('.banner')
  main.querySelectorAll('[data-demo]').forEach(el=>el.setAttribute('aria-pressed', Number(el.dataset.demo)===i))
  root.innerHTML=works[i].demo(t)
  works[i].mount(root,t)
  const a=main.querySelector('.lab-link')
  a.href='#project-'+(i+1)
  a.innerHTML=works[i].title+' '+arrow
}
