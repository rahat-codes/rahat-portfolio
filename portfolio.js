const button = document.querySelector('#language')
let english = false
try { english = localStorage.getItem('portfolio-language') === 'en' } catch {}
const t = (ko,en) => english ? en : ko
const github = 'https://github.com/rahat-codes'
const email = 'rahatmdmahadihasan@gmail.com'
const linkedin = 'https://www.linkedin.com/in/rahat-md-mahadi-hasan/'
const arrow = '<span aria-hidden="true">↗</span>'

function render(){
  const name = t('라하트 마하디 하산','Rahat Md Mahadi Hasan')
  const uni = t('동명대학교','Tongmyong University')
  const society = t('한국전자통신학회','Korea Institute of Electronic Communication Sciences')
  const labels = {
    projects:t('프로젝트','Projects'), research:t('연구','Research'),
    profile:t('이력','Profile'), awards:t('수상 및 자격','Credentials'), contact:t('연락처','Contact')
  }
  document.documentElement.lang = t('ko','en')
  document.title = name+' | '+t('포트폴리오','Portfolio')
  button.querySelector('span').textContent = t('English','한국어')
  button.setAttribute('aria-label',t('영어로 변경 · English','Switch to Korean · 한국어'))
  const projects = [
    ['DOB Attendance','https://dob-hub.vercel.app','React · TypeScript · Tailwind · FastAPI · PostgreSQL · Docker · PWA'],
    ['CampusAR',github+'/campusar','Flutter · Dart · FastAPI · PostgreSQL · SQLite · Docker'],
    [t('닭 질병 이미지 분류','Chicken Disease Classification'),github+'/Chicken-Disease-Classification-Project','Python · Deep Learning · DVC'],
    [t('스마트 책상 환경 제어 시스템','Adaptive Smart Desk Environment System'),github+'/Adaptive-Smart-Desk-Environment-System','C++ · LED · '+t('센서 · 부저','Sensors · Buzzer')]
  ]
  const ongoing = t('현재','Present')
  const history = [
    ['2024.03 – '+ongoing,uni,t('인공지능·컴퓨터공학 전공 · 6학기 재학 중','AI & Computer Engineering · Sixth semester')],
    ['2026.06 – '+ongoing,'Den of Builders (DOB)',t('공동 창립자 겸 회장으로 기술 행사를 기획하고 협업 프로젝트를 관리하며 회원을 멘토링합니다.','As co-founder and president, I organize technical events, coordinate team projects and mentor members.')],
    ['2025.09.27 – '+ongoing,t('부마뚝닭갈비','Bumattuk Dakgalbi'),t('아르바이트로 고객 응대와 주문 처리, 매장 운영을 맡고 한국어로 고객 및 직원과 소통합니다.','I work part-time taking orders and helping run the restaurant, speaking Korean with customers and staff.')],
    ['2024.09 – '+ongoing,uni+' · Busan International College',t('학생 상담 견습생으로 국내외 학생의 복지를 지원하고 또래 상담과 학업 안내를 제공합니다.','As a student counseling trainee, I provide peer support, welfare assistance and academic guidance to Korean and international students.')],
    ['2026',t('부산 지산학 혁신대전','Busan Industry–Academia Innovation Expo')+' · BIX 2026',t('동명대·부경대·경성대 공동 PBL 프로젝트에서 여러 대학 학생들과 부산 소상공인의 현장 문제를 분석하고 기술 해결책을 개발했습니다.','I worked with students from Tongmyong, Pukyong National and Kyungsung universities to develop practical technology solutions for small businesses in Busan.')]
  ]
  const dean = term => t('성적우수상','Dean’s List')+' · '+term
  const awards = [
    ['2026.10',t('가을철종합학술대회 우수논문상','Outstanding Paper Award · Fall Conference'),society],
    ['2026.08',t('머신러닝 전문과정','Machine Learning Specialization'),'Coursera'],
    ['2026.04',dean('2025-2'),uni],['2025.09',dean('2025-1'),uni],
    ['2025.07','AI for Everyone','Coursera'],['2025.05',t('SOLIDWORKS 공인 어소시에이트','Certified SOLIDWORKS Associate')+' (CSWA)','Dassault Systèmes'],
    ['2025','Generative AI','iNeuroni.ai'],['2025.02',dean('2024-2'),uni],
    ['2024.12',t('장학증서','Scholarship Certificate'),uni],['2024.08',dean('2024-1'),uni],
    ['2024.05','Introduction to Generative AI','Amazon Web Services'],
    ['2023.09 – 2023.12',t('CS50 컴퓨터과학 입문 · Python과 알고리즘','CS50 Introduction to Computer Science · Python and Algorithms'),'Harvard University'],
    ['2023.05','IELTS','British Council']
  ]
  const research = `    <small>2026.10.30 &nbsp; / &nbsp; ${t('우수논문상','Outstanding Paper Award')} · 2026-58</small>
    <h3>${t('단일 분할의 착시: 자동차 차종 예측을 위한 분류기 순위의 교차 데이터셋 재평가','Single-Split Illusions: A Rigorous, Cross-Dataset Re-Evaluation of Classifier Ranking for Automotive Vehicle-Type Prediction')}</h3>
    <p>${name} · ${t('조준모','Jun-Mo Jo')} / ${uni}<br>${society} · ${t('2026년 가을철종합학술대회','2026 Fall Conference')}</p>
    <p>${t('한 번의 데이터 분할에서 L1 거리 최근접 중심 분류기가 기록한 정확도 97%는 일반화하기 어려운 결과였습니다. 무작위 시드 미고정, 스케일링 누락, 데이터 누수가 평가에 영향을 주었습니다.','A nearest-centroid classifier using L1 distance reached 97% accuracy on one split. We found that an unfixed random seed, missing feature scaling and data leakage made that score unrepresentative.')}</p>
    <p>${t('누락된 레코드를 복원한 데이터 153건으로 50폴드 중첩 교차검증과 스케일링 절제 실험을 진행했습니다. Nadeau–Bengio 보정 t-검정과 Holm–Bonferroni 보정을 적용했습니다. 외부 검증 데이터인 UCI Statlog Vehicle Silhouettes(813건, 3개 클래스)에서는 SVM, k-NN, 결정트리가 중심 기반 방식보다 유의하게 우수했습니다.','We restored missing records (n = 153), ran 50 folds of nested cross-validation and tested the effect of scaling. We used a Nadeau–Bengio corrected t-test and Holm–Bonferroni adjustment. On UCI Statlog Vehicle Silhouettes (813 samples, three classes), SVM, k-NN and decision trees significantly outperformed centroid methods.')}</p>
    <a href="${github}/automotive-classification-reproducible-project">${t('연구 코드 보기','Explore the research code')} ${arrow}</a>
`
  const page=location.hash.slice(1)||'home'
  const main=document.querySelector('main')
  document.onpointermove=null
  document.onscroll=null
  const nav=document.querySelector('nav')
  nav.classList.remove('open')
  nav.innerHTML=[['career',t('경력','Career')],['about',t('소개','About')],['projects',labels.projects],['achievements',t('수상 및 자격','Achievements')]].map(([key,label])=>`<a href="#${key}" data-decode>${label}</a>`).join('')
  const identity=`<div class="identity"><small data-decode>/ ${t('인공지능 · 컴퓨터공학','AI & Computer Engineering')}</small><h1><span data-decode>${t('라하트','Rahat Md')}</span><span data-decode>${t('마하디 하산','Mahadi Hasan')}</span></h1></div>`
  const contact=`<a class="pill" href="#contact"><b>→</b>${t('연락하기','Get in touch')}</a>`
  const canvas='<canvas width="1600" height="1600"></canvas>'
  const active=page.startsWith('project-')?'projects':page==='intro'?'about':page
  nav.querySelector(`[href="#${['career','projects','achievements','about'].includes(active)?active:'home'}"]`)?.setAttribute('aria-current','page')
  const menu=document.querySelector('#menu')
  menu.setAttribute('aria-expanded','false')
  menu.setAttribute('aria-label',t('메뉴','Menu'))
  document.querySelector('.brand').setAttribute('aria-label',t('홈','Home'))
  const gitIcon='<svg viewBox="0 0 24 24" width="26" fill="currentColor" aria-hidden="true"><path d="M12 1a11 11 0 0 0-3.5 21.4c.55.1.75-.23.75-.52v-2c-3.06.67-3.7-1.3-3.7-1.3-.5-1.28-1.22-1.62-1.22-1.62-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.99 1.68 2.58 1.19 3.21.91.1-.71.39-1.19.7-1.46-2.44-.28-5-1.22-5-5.44 0-1.2.43-2.19 1.14-2.96-.11-.28-.49-1.4.11-2.92 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.52 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.52.22 2.64.11 2.92a4.28 4.28 0 0 1 1.14 2.96c0 4.23-2.57 5.16-5.02 5.43.4.34.75 1 .75 2.03v3c0 .29.2.63.76.52A11 11 0 0 0 12 1"/></svg>'
  const footer=`<footer id="contact"><small>— ${t('연락하기','Get in touch')}</small>
    <a class="mail" href="mailto:${email}">${email.replace('@','<span>@</span>')}</a>
    <div class="ticker" aria-hidden="true"><small>${(' •　 '+t('대한민국 부산','Busan, KR')+'　 •　 GMT+9　 •　 '+uni+'　 •　 Den of Builders　').repeat(8)}</small></div>
    <div class="socials">
      <a href="${github}">${gitIcon}GitHub</a>
      <a href="${linkedin}"><b class="linkedin" aria-hidden="true">in</b>LinkedIn</a>
      <a href="tel:+821079057187"><b>☏</b>+82 10 7905 7187</a>
      <a href="#research"><b>⌁</b>${labels.research}</a>
      <a href="#projects"><b>↗</b>${labels.projects}</a>
    </div></footer>`
  const tags=stack=>`<div class="tags">${stack.split(' · ').map(x=>`<span>${x}</span>`).join('')}</div>`
  const heading=(kicker,title)=>`<div class="heading"><small>/ ${kicker}</small><h1>${title}<em>.</em></h1></div>`
  const feature=`<a class="feature" href="#research"><small>${t('우수논문상','Outstanding Paper Award')}　 /　 2026.10</small>
    <h3>${t('한 번의 데이터 분할에서 나온 정확도 97%를 신뢰할 수 있을까?','Can we trust 97% accuracy on a single split?')}</h3>
    <span>${t('자동차 차종 분류 연구 보기','Read the vehicle classification study')} ↗</span></a>`
  const summaries=[
    t('동아리 모임에서 사용하는 QR 출석 및 참여 관리 웹앱','QR attendance and participation tracking for a student community'),
    t('오프라인 도보 경로와 AR 방향 안내를 제공하는 캠퍼스 앱','Offline campus navigation with AR directions'),
    t('이미지 분류 모델 학습을 재현하기 위한 파이프라인','A reproducible training pipeline for image classification'),
    t('빛과 소음, 재실 여부를 감지하는 스마트 책상','A sensor-controlled desk that responds to study conditions')
  ]
  const notes=[
    [t('세션 관리','Session management'),t('관리자가 모임별 세션을 열면 회원은 휴대폰으로 QR 코드를 스캔합니다. 만료된 토큰과 중복 체크인은 거부됩니다.','An organizer opens a session and displays its QR code. Members scan it on their phones. The app rejects expired tokens and duplicate check-ins.'),t('모임 이후','After each meeting'),t('운영진은 월별 참여 등급을 확인하고 기록을 CSV로 내보냅니다. 회원은 공개 순위표에서 참여 현황을 확인합니다.','Organizers can review monthly participation tiers and export attendance as CSV. Members can follow their progress on a public leaderboard.')],
    [t('오프라인 경로 탐색','Offline routing'),t('Dart와 Python으로 A* 경로 탐색을 각각 구현했습니다. 네트워크가 끊겨도 기기에서 건물을 검색하고 도보 경로를 계산합니다.','I implemented A* in Dart on the device and Python on the server. Building search and walking routes remain available without a connection.'),t('방향 안내','Wayfinding'),t('GPS와 나침반으로 AR 방향을 표시하고 센서나 네트워크 오류를 알립니다. 샘플 데이터를 교체하면 다른 캠퍼스에도 적용할 수 있습니다.','GPS and compass readings guide the AR arrows. The app flags sensor or network problems, and replacing the sample data adapts the prototype to another campus.')],
    [t('실험 설정','Experiment design'),t('모델의 설정과 학습 파라미터를 실행 코드에서 분리해 학습 조건을 명시했습니다.','Configuration and training parameters live separately from the execution code, making the inputs to an experiment explicit.'),t('재현 가능한 학습','Repeatable training'),t('엔티티와 구성 요소를 모듈로 나누고 DVC로 각 단계를 관리해 같은 조건에서 학습 과정을 다시 실행할 수 있습니다.','Separate entities and components define the pipeline. DVC tracks each stage so training can be repeated under the same conditions.')],
    [t('센서 입력','Sensor inputs'),t('조도와 소음, 사용자의 재실 여부를 실시간으로 읽어 책상 주변의 학습 환경을 평가합니다.','The controller reads light, noise and occupancy in real time to assess conditions around the desk.'),t('자동 제어','Hardware response'),t('C++ 제어 로직이 LED 밝기를 자동으로 조절하고 부저로 환경 변화를 알립니다.','The C++ controller adjusts LED brightness automatically and signals changes in the study environment through a buzzer.')]
  ]
  const categories=[t('웹 애플리케이션','Web application'),t('모바일 앱 · 시제품','Mobile prototype'),t('머신러닝','Machine learning'),t('임베디드 시스템','Embedded system')]
  if(['about','career','intro','contact'].includes(page)){
    const roles=[t('공동 창립자 · 회장','Co-founder & President'),t('매장 운영 · 아르바이트','Restaurant Team Member · Part-time'),t('학생 상담 견습생','Student Counseling Trainee'),t('대학 연합 PBL 프로젝트 참여','Interuniversity Project Participant')]
    const career=roles.map((role,i)=>{
      const [date,org,body]=history[i+1]
      const logo=['<img src="dob.png" alt="">','♨','<img class="uni" src="tu.png" alt="">','BIX'][i]
      return `<details><summary><div class="job"><b>${logo}</b><h3>${org}</h3><small>${date}</small></div>
        <div class="role">${role}</div></summary><p>${body}</p>
        ${i===0?'<a href="#project-1">DOB Attendance ↗</a>':''}</details>`
    }).join('')
    const skills=[[t('프론트엔드','Frontend'),'Flutter · React · Tailwind'],[t('언어','Languages'),'Dart · C++ · Python · TypeScript'],[t('백엔드','Backend'),'FastAPI'],[t('데이터베이스','Database'),'PostgreSQL · SQLite'],[t('인프라','Infrastructure'),'Docker · Vercel'],[t('머신러닝','Machine learning'),'Deep Learning · DVC']]
    main.innerHTML=`<div class="portrait-pin"><div class="stage about"><img src="portrait.png" alt="${name}">${identity}
      <aside><time></time><br>${t('부산','Busan, KR')} · GMT+9<br><strong>●</strong> ${t('재학 중','Student')}</aside>
      <a class="scroll" href="#intro">${t('스크롤','Scroll')}</a>
      <small class="since">2024<br>${t('동명대학교 입학','At Tongmyong since')}</small>
      <div aria-hidden="true" class="portrait-grid"></div></div></div>
    <div class="inner story" id="intro">
    <section class="split"><small>— ${t('소개','About')}</small><div>
    <h2>${t('학생들이 일상에서 사용하는 도구를 만듭니다.','I build tools for campus life.')}</h2>
    <p>${t('부산 동명대학교에서 인공지능·컴퓨터공학을 공부합니다. 학생 기술 커뮤니티 Den of Builders를 공동 창립하고 모임에서 사용하는 QR 출석 앱을 개발했습니다. 연구에서는 데이터 분할 방식에 따라 머신러닝 모델의 순위가 어떻게 달라지는지 살펴봅니다.','I study AI and computer engineering at Tongmyong University in Busan. I co-founded Den of Builders and developed the QR attendance app we use at meetings. My research examines how data splits affect the way we rank machine learning models.')}</p>
    <a href="#research">${labels.research} ↗</a></div></section>
    <section class="school"><small>— ${t('학력','Education')}</small>
    <h2>${t('배움의 시작','Where it started')}</h2>
    <div class="split"><small>01　 /　 ${history[0][0]}</small><div><h3>${uni}</h3><p>${history[0][2]}</p>
    <p>${t('방글라데시 국적 · 영어 상 · 한국어 중<br>2027년 1월 TOPIK II 응시 예정','Bangladeshi · Advanced English · Intermediate Korean<br>Preparing for TOPIK II in January 2027')}</p></div></div></section>
    <section id="career"><small>— ${t('경력','Career')}</small>
      <div class="circuit"><svg aria-hidden="true"></svg>${career}</div></section>
    <section class="skill-map"><small>— ${t('기술','Skills')}</small>
      <div>${skills.map(([type,entries],i)=>`<div><small>0${i+1} — ${type}</small><h3>${entries}</h3></div>`).join('')}</div>
    </section>${feature}</div>${footer}`
  }else if(page==='research'){
    main.innerHTML=`<div class="inner">${heading(t('동명대학교 · 머신러닝','Tongmyong University · Machine learning'),labels.research)}
      <div class="study">${research}</div></div>${footer}`
  }else if(page==='projects'){
    const preview=projects.map(([label,url,stack],i)=>`<article class="peek">
      <a href="#project-${i+1}" class="art">${i===0?'<img src="dob.png" alt="">':illustration(i)}</a>
      <div><a href="#project-${i+1}"><code>0${i+1}</code>　${label}</a>
      <p>${summaries[i]}</p><small>${stack}</small>
      <a class="launch" href="${url}" aria-label="${label} · ${i?'GitHub':t('웹앱','Live app')}">${i?gitIcon:'↗'}</a></div>
    </article>`).join('')
    main.innerHTML=`<div class="showcase">
      <div class="solid" aria-hidden="true"><div class="shape">${'<i></i>'.repeat(6)}</div></div>
      <div class="roll">${projects.map(([name],i)=>`<div><a href="#project-${i+1}"><code>0${i+1}</code>${name}</a></div>`).join('')}</div>
      <div class="previews">${preview}</div></div>`
  }else if(/^project-[1-4]$/.test(page)){
    const i=Number(page.at(-1))-1,next=(i+1)%4
    const [label,url,stack]=projects[i]
    const [first,a,second,b]=notes[i]
    main.innerHTML=`<div class="case-hero"><h1>${label}</h1><button class="scroll">${t('스크롤','Scroll')}</button></div>
    <div class="case-body inner"><div class="banner">${illustration(i)}</div>
    <section class="split"><div><small>${t('프로젝트 개요','Project overview')}</small><h2>${label}</h2></div><div>
    <small>● ${categories[i]}</small><p>${summaries[i]}</p>
    <small>● ${t('기술 스택','Stack')}</small>${tags(stack)}
    <a class="pill" href="${url}"><b>↗</b>${i?'GitHub':t('웹앱 열기','Launch website')}</a></div></section>
    <section class="split"><small>01　/　02</small><div><h3>${first}</h3><p>${a}</p><h3>${second}</h3><p>${b}</p></div></section>
    <a href="#projects">← ${labels.projects}</a>
    <a class="next" href="#project-${next+1}"><small>${t('다음 프로젝트','Next project')}</small>${projects[next][0]} →</a></div>${footer}`
    main.querySelector('.scroll').onclick=()=>main.querySelector('.case-body').scrollIntoView({behavior:motionOK()?'smooth':'instant'})
  }else if(page==='achievements'){
    const groups=[[t('수상 및 장학','Awards & scholarships'),[0,2,3,7,8,9]],[t('자격 및 교육','Credentials & courses'),[1,4,5,6,10,11,12]]]
    main.innerHTML=`<div class="board"><div class="wall"><div>
      ${groups.map(([category,ids])=>`<small>/ ${category}　0${ids.length}</small><section>${ids.map(i=>{
        const [date,label,issuer]=awards[i]
        return `<button data-id="${i}" style="--angle:${[2,-1.5,2.6,-2][i%4]}deg">
          <div class="award art${i%4}"><small>${date}</small><b>${label}</b><span>${issuer}</span></div>
          <div class="caption">${label}</div></button>`
      }).join('')}</section>`).join('')}
      </div></div>
      <div class="counter"><small>/ ${t('수상 및 자격','Achievements')}　 013</small><small>${t('경과 시간','Elapsed')}　 <time>00:00</time></small></div>
      <dialog aria-label="${t('상세 보기','Details')}"><section></section><div><button class="previous" aria-label="${t('이전','Previous')}">←</button>
      <button class="forward" aria-label="${t('다음','Next')}">→</button><a href="#research">${labels.research} ↗</a><button class="close">ESC ×</button></div></dialog></div>`
  }else{

    main.innerHTML=`<div class="stage home">
      <div class="model" role="link" tabindex="0" aria-label="${t('소개 보기','View profile')}">${canvas}</div>
      <div class="hud"><time></time>　${t('부산','Busan')} / GMT+9　<span id="status"></span></div>
      <aside>${t('연구와 개발','Research & code')}<br>${t('대한민국 부산','from Busan, KR')}</aside>
      ${identity}${contact}</div>`
    const model=main.querySelector('canvas')
    if(!initialVisit||!motionOK())robot(model)
    else{
      const splash=document.createElement('div')
      splash.className='splash'
      splash.setAttribute('aria-hidden','true')
      splash.append(document.querySelector('.brand svg').cloneNode(true))
      document.body.append(splash)
      setTimeout(()=>{if(model.isConnected)robot(model)},750)
      setTimeout(()=>splash.remove(),1250)
    }
    main.querySelector('.model').onkeydown=e=>{if(e.key==='Enter')location.hash='about'}
  }
  bindMotion(main)
  const pageTitle=main.querySelector('h1')?.textContent.replace(/\.$/,'')
  if(pageTitle&&!main.querySelector('.stage'))document.title=pageTitle+' | '+name
  document.querySelectorAll('[data-decode]').forEach(el=>{
    const text=el.textContent
    el.setAttribute('aria-label',text)
    const decode=()=>{
      if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
      clearInterval(el.timer)
      let step=0
      el.timer=setInterval(()=>{
        el.textContent=[...text].map((ch,i)=>i<step||ch===' '?ch:'01#X+%/='[Math.floor(Math.random()*8)]).join('')
        if(step++>=text.length)clearInterval(el.timer)
      },28)
    }
    el.onmouseenter=decode
    if(!el.closest('nav'))decode()
  })
  updateClock()
  document.onscroll?.()
}
function updateClock(){
 const time=document.querySelector('.stage time'),status=document.querySelector('#status')
 if(time)time.textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Seoul'})
 if(status)status.textContent='/ '+t(['연구 중','개발 중','학습 중'],['Researching','Building','Learning'])[Math.floor(Date.now()/4000)%3]
}
function navigate(){
 render()
 initialVisit=false
 scrollTo(0,0)
 jumpToPart()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const veil=document.createElement('div')
   veil.className='veil'
   veil.innerHTML=Array.from({length:240},()=>`<i style="animation-delay:${Math.random()*.28}s"></i>`).join('')
   document.body.append(veil)
   setTimeout(()=>veil.remove(),550)
 }
}
button.onclick=()=>{
 const expanded=[...document.querySelectorAll('.circuit details')].map(el=>el.open)
 const wallPosition=document.querySelector('.wall')
 const savedPosition=wallPosition&&[wallPosition.scrollLeft,wallPosition.scrollTop]
 const top=scrollY, anchor=document.elementFromPoint(innerWidth/2,innerHeight/2)?.closest("details,.split,.roll>div,.skill-map,footer")
 const order=[...document.querySelectorAll("details,.split,.roll>div,.skill-map,footer")].indexOf(anchor), y=anchor?.getBoundingClientRect().top
 english=!english
 render()
 scrollTo(0,top)
 document.querySelectorAll('.circuit details').forEach((el,i)=>el.open=expanded[i])
 if(savedPosition)document.querySelector(".wall").scrollTo(...savedPosition)
 const newAnchor=document.querySelectorAll("details,.split,.roll>div,.skill-map,footer")[order]
 if(newAnchor)scrollBy(0,newAnchor.getBoundingClientRect().top-y)

 try{localStorage.setItem('portfolio-language',document.documentElement.lang)}catch{}
}
document.querySelector('#menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',document.querySelector('nav').classList.toggle('open'))
window.onhashchange=navigate
document.addEventListener('click',e=>{
  const link=e.target.closest('a')
  if(link&&link.hash===location.hash&&link.hash){
    document.querySelector('nav').classList.remove('open')
    document.querySelector('#menu').setAttribute('aria-expanded','false')
    if(['#intro','#career','#contact'].includes(link.hash))jumpToPart();else scrollTo(0,0)
  }
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&document.querySelector('nav').classList.contains('open')){
    const menu=document.querySelector('#menu')
    menu.click()
    menu.focus()
  }
})
history.scrollRestoration='manual'
let initialVisit=true
navigate()
setInterval(updateClock,1000)
installPointerEffects()
