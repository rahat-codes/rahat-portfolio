let labIndex = 0, auditIndex = 0
const button = document.querySelector('#language')
let english = false
try { english = localStorage.getItem('portfolio-language') === 'en' } catch {}
const locale = new URLSearchParams(location.search).get('lang')
if (['ko','en'].includes(locale)) {
  english = locale==='en'
  try {localStorage.setItem('portfolio-language',locale)} catch {}
}
const t = (ko,en) => english ? en : ko
const github = 'https://github.com/rahat-codes'
const email = 'rahatmdmahadihasan@gmail.com'
const linkedin = 'https://www.linkedin.com/in/rahat-md-mahadi-hasan/'
const arrow = '<svg aria-hidden="true" class="up-right" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 13L13 3M4 3H13V12"/></svg>'

function render(){
  const name = t('라하트 마하디 하산','Rahat Md Mahadi Hasan')
  const uni = t('동명대학교','Tongmyong University')
  const society = t('한국전자통신학회','Korea Institute of Electronic Communication Sciences')
  const labels = {
    lab:t('실험실','Lab'), community:t('동아리','Community'),
    projects:t('프로젝트','Projects'), research:t('연구','Research'),
    profile:t('이력','Profile'), awards:t('수상 및 자격','Credentials'), contact:t('연락처','Contact')
  }
  document.documentElement.lang = t('ko','en')
  document.title = name+' | '+t('포트폴리오','Portfolio')
  button.querySelector('span').textContent = t('English','한국어')
  button.setAttribute('aria-label',t('영어로 변경 · English','Switch to Korean · 한국어'))
  const works=portfolioWork(t,github)
  const projects=works.map(p=>[p.title,p.url,p.stack])
  const cv=`<a class="cv" href="rahat-cv-${t('ko','en')}.pdf" download>${t('이력서','Download CV')} <span aria-hidden="true">↓</span></a>`
  const ongoing = t('현재','Present')
  const history = [
    ['2024.03 – '+ongoing,uni,t('인공지능·컴퓨터공학 전공 재학 중','AI & Computer Engineering')],
    ['2026.06 – '+ongoing,'Den of Builders (DOB)',t('공동 창립자 겸 회장으로 기술 행사를 기획하고 협업 프로젝트를 관리하며 회원을 멘토링합니다.','As co-founder and president, I organize technical events, coordinate team projects and mentor members.')],
    ['2025.09.27 – '+ongoing,t('부마뚝닭갈비','Bumattuk Dakgalbi'),t('아르바이트로 고객 응대와 주문 처리, 매장 운영을 맡고 한국어로 고객 및 직원과 소통합니다.','I work part-time taking orders and helping run the restaurant, speaking Korean with customers and staff.')],
    ['2024.09 – '+ongoing,uni+' · Busan International College',t('학생 상담 견습생으로 국내외 학생의 복지를 지원하고 또래 상담과 학업 안내를 제공합니다.','As a student counseling trainee, I provide peer support, welfare assistance and academic guidance to Korean and international students.')],
    ['2026',t('부산 지산학 혁신대전','Busan Industry–Academia Innovation Expo')+' · BIX 2026',t('동명대·부경대·경성대 공동 PBL 프로젝트에서 여러 대학 학생들과 부산 소상공인의 현장 문제를 분석하고 기술 해결책을 개발했습니다.','I worked with students from Tongmyong, Pukyong National and Kyungsung universities to develop practical technology solutions for small businesses in Busan.')]
  ]
  const dean = term => t('성적우수상','Dean’s List')+' · '+term
  const awards = [
    ['2026.10.30',t('가을철종합학술대회 우수논문상','Outstanding Paper Award · Fall Conference'),society,'award-2026-58.png','award-2026-58.pdf'],
    ['2026.08.10',t('머신러닝 전문과정','Machine Learning Specialization'),'DeepLearning.AI · Stanford Online · Coursera','certificate-machine-learning-specialization.png','certificate-machine-learning-specialization.pdf'],
    ['2026.04',dean('2025-2'),uni,'certificate-deans-2025-2.webp'],['2025.09',dean('2025-1'),uni,'certificate-deans-2025-1.webp'],
    ['2025.07','AI for Everyone','Coursera'],['2025.05.30',t('SOLIDWORKS 공인 어소시에이트','Certified SOLIDWORKS Associate')+' (CSWA)','Dassault Systèmes','certificate-cswa.webp'],
    ['2025','Generative AI','iNeuroni.ai'],['2025.02',dean('2024-2'),uni,'certificate-deans-2024-2.webp'],
    ['2024.12.20',t('TU 장학회 장학증서','TU Scholarship Association Award'),uni,'certificate-scholarship-tu-2024.webp'],['2024.08.26',dean('2024-1'),uni,'certificate-deans-2024-1.webp'],
    ['2024.05.13','Introduction to Generative AI – Art of the Possible','Amazon Web Services','certificate-aws-generative-ai.webp'],
    ['2023.09 – 2023.12',t('CS50 컴퓨터과학 입문 · Python과 알고리즘','CS50 Introduction to Computer Science · Python and Algorithms'),'Harvard University'],
    ['2023.05','IELTS','British Council']
  ]
  const community=`<section id="community" class="split">
    <small>— ${labels.community}<br>2026.06 – ${ongoing}</small>
    <div><h2>Den of Builders</h2>
    <p>${t('동명대학교 학생들과 함께 기술 동아리 Den of Builders를 만들었습니다. 회장으로서 워크숍을 기획하고, 회원들이 소프트웨어와 머신러닝 프로젝트를 완성할 수 있도록 돕습니다.', 'I co-founded Den of Builders at Tongmyong University. As president, I run workshops, bring students together on team projects and mentor members in software development and machine learning.')}</p>
    <h3>${t('TU FESTA 2026에서 만난 학생 개발자들','At our TU FESTA 2026 booth')}</h3>
    <p>${t('손짓으로 움직이는 로봇 자동차부터 교내 안내 로봇, 휴대폰과 연결되는 스마트 안경, CyberGuard까지, 회원들이 직접 만든 작품을 전시했습니다. 가장 기억에 남는 건 각자 수없이 고친 시제품을 들고 방문객에게 작동 원리를 설명하던 모습입니다.', 'Members showed a gesture-controlled robot car, a campus guide robot, phone-connected smart glasses and CyberGuard. My favorite part was watching the people who had spent hours fixing a prototype explain it to someone seeing it for the first time.')}</p>
    <div class="text-links"><a href="https://www.linkedin.com/posts/den-of-builders_denofbuilders-dob-tufesta2026-activity-7537403530069016576-Twrx">${t('동아리 행사 후기','Our booth recap')} ${arrow}</a><a href="#project-1">${t('제가 만든 출석 앱','My check-in app')} ${arrow}</a></div></div></section>`
  const page=(location.hash.slice(1)||document.body.dataset.page||'home').replace(/^demo-(\d+)$/, 'project-$1')
  const projectIndex=/^project-[1-9]\d*$/.test(page)?Number(page.slice(8))-1:-1
  const main=document.querySelector('main')
  document.onpointermove=null
  document.onscroll=null
  const nav=document.querySelector('nav')
  main.inert=false
  nav.classList.remove('open')
  const menuLinks=[['career',t('경력','Career')],['about',t('소개','About')],['research',labels.research],['projects',labels.projects],['lab',labels.lab],['achievements',t('수상 및 자격','Achievements')]]
  nav.innerHTML=menuLinks.map(([key,label])=>`<a href="#${key}" data-decode>${label}</a>`).join('')
  const identity=`<div class="identity"><small data-decode>/ ${page==='home'?t('소프트웨어 개발 · 머신러닝 연구','Software · ML Research'):t('인공지능 · 컴퓨터공학','AI & Computer Engineering')}</small><h1 aria-label="${name}"><span data-decode>${t('라하트','Rahat Md')}</span><span data-decode>${t('마하디 하산','Mahadi Hasan')}</span></h1></div>`
  const contact=`<a class="pill" href="#contact"><b>→</b>${t('연락하기','Get in touch')}</a>`
  const canvas='<canvas width="1600" height="1600"></canvas>'
  const active=page.startsWith('project-')?'projects':['intro','community'].includes(page)?'about':page
  const sectionName=menuLinks.find(([key])=>key===active)?.[1]
  if(sectionName)nav.querySelector(`[href="#${active}"]`).setAttribute('aria-current','page')
  const menu=document.querySelector('#menu')
  menu.setAttribute('aria-expanded','false')
  menu.setAttribute('aria-label',t('메뉴','Menu'))
  document.querySelector('.brand').setAttribute('aria-label',t('홈','Home'))
  const gitIcon='<svg viewBox="0 0 24 24" width="26" fill="currentColor" aria-hidden="true"><path d="M12 1a11 11 0 0 0-3.5 21.4c.55.1.75-.23.75-.52v-2c-3.06.67-3.7-1.3-3.7-1.3-.5-1.28-1.22-1.62-1.22-1.62-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.99 1.68 2.58 1.19 3.21.91.1-.71.39-1.19.7-1.46-2.44-.28-5-1.22-5-5.44 0-1.2.43-2.19 1.14-2.96-.11-.28-.49-1.4.11-2.92 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.52 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.52.22 2.64.11 2.92a4.28 4.28 0 0 1 1.14 2.96c0 4.23-2.57 5.16-5.02 5.43.4.34.75 1 .75 2.03v3c0 .29.2.63.76.52A11 11 0 0 0 12 1"/></svg>'
  const footer=`<footer id="contact"><small>— ${t('연락하기','Get in touch')}</small>${cv}
    <a class="mail" href="mailto:${email}">${email.replace('@','<span>@</span>')}</a>
    <div class="ticker" aria-hidden="true"><small>${(' •　 '+t('대한민국 부산','Busan, KR')+'　 •　 GMT+9　 •　 '+uni+'　 •　 Den of Builders　').repeat(8)}</small></div>
    <div class="socials">
      <a href="${github}">${gitIcon}GitHub</a>
      <a href="${linkedin}"><b class="linkedin" aria-hidden="true">in</b>LinkedIn</a>
      <a href="tel:+821079057187"><b><svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 3H4Q2 3 3 8Q6 19 17 21Q21 22 21 19V16L16 14L14 16Q10 14 8 10L10 8Z"/></svg></b>+82 10 7905 7187</a>
      <a href="#research"><b><svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M1 12H6L10 3L15 21L18 12H23"/></svg></b>${labels.research}</a>
      <a href="#projects"><b>${arrow}</b>${labels.projects}</a>
    </div></footer>`
  const tags=stack=>`<div class="tags">${stack.split(' · ').map(x=>`<span>${x}</span>`).join('')}</div>`
  const heading=(kicker,title)=>`<div class="heading"><small>/ ${kicker}</small><h1>${title}<em>.</em></h1></div>`
  const feature=`<a class="feature" href="#research"><small>${t('우수논문상','Outstanding Paper Award')}　 /　 2026.10</small>
    <h3>${t('한 번의 데이터 분할에서 나온 정확도 97%를 신뢰할 수 있을까?','Can we trust 97% accuracy on a single split?')}</h3>
    <span>${t('자동차 차종 분류 연구 보기','Read the vehicle classification study')} ${arrow}</span></a>`
  const summaries=works.map(p=>p.summary)
  if(['about','career','intro','community','contact'].includes(page)){
    const roles=[t('공동 창립자 · 회장','Co-founder & President'),t('매장 운영 · 아르바이트','Restaurant Team Member · Part-time'),t('학생 상담 견습생','Student Counseling Trainee'),t('대학 연합 PBL 프로젝트 참여','Interuniversity Project Participant')]
    const career=roles.map((role,i)=>{
      const [date,org,body]=history[i+1]
      const logo=['<img src="dob.png" alt="">','♨','<img class="uni" src="tu.png" alt="">','BIX'][i]
      return `<details><summary><div class="job"><b>${logo}</b><h3>${org}</h3><small>${date}</small></div>
        <div class="role">${role}</div></summary><p>${body}</p>
        ${i===0?`<div class="text-links"><a href="#community">${labels.community} ${arrow}</a><a href="#project-1">DOB Attendance ${arrow}</a></div>`:''}</details>`
    }).join('')
    const skills=[[t('프론트엔드','Frontend'),'Flutter · React · Tailwind'],[t('언어','Languages'),'Dart · C++ · Python · TypeScript'],[t('백엔드','Backend'),'FastAPI'],[t('데이터베이스','Database'),'PostgreSQL · SQLite · Firestore'],[t('인프라','Infrastructure'),'Docker · Vercel'],[t('머신러닝','Machine learning'),'scikit-learn · TensorFlow · Keras']]
    main.innerHTML=`<div class="portrait-pin"><div class="stage about"><img class="headshot" src="portrait.png" width="1122" height="1402" alt="${name}" decoding="async" fetchpriority="high">${identity}
      <aside><time></time><br>${t('부산','Busan, KR')} · GMT+9<br><strong>●</strong> ${t('재학 중','Student')}</aside>
      <a class="scroll" href="#intro">${t('스크롤','Scroll')}</a>
      <small class="since">2024<br>${t('동명대학교 입학','At Tongmyong since')}</small>
      <div aria-hidden="true" class="portrait-grid"></div></div></div>
    <div class="inner story" id="intro">
    <section class="split"><small>— ${t('소개','About')}</small><div>
    <h2>${t('방글라데시에서 부산으로','From Bangladesh to Busan')}</h2>
    <p>${t('저는 방글라데시에서 온 라하트입니다. 부산 동명대학교에서 인공지능과 컴퓨터공학을 공부합니다. 학교에서 한국인 학생과 유학생의 적응을 돕고, 수업이 끝나면 식당에서 한국어로 주문을 받습니다. 집에서는 벵골어를 씁니다.', 'I’m Rahat, an AI and computer engineering student from Bangladesh at Tongmyong University in Busan. Bengali is my first language. On campus I help Korean and international students find their footing. Off campus I take restaurant orders in Korean.')}</p>
    <p>${t('동아리에서는 제가 만든 앱으로 출석을 확인합니다. 모바일 프로그래밍 기말 과제로는 한글과 영어 영수증을 모두 읽는 앱을 만들었습니다. 연구에서는 97%라는 높은 정확도가 다른 데이터에서도 유지되는지 확인했습니다.', 'The club I co-founded checks in with an app I wrote. For a mobile programming final, I built a scanner that reads receipts in both Korean and English. In my research, I went back to a result that looked almost too good and tested it again.')}</p>
    <div class="text-links"><a href="#community">Den of Builders ${arrow}</a><a href="#research">${labels.research} ${arrow}</a>${cv}</div></div></section>
    <section class="school"><small>— ${t('학력','Education')}</small>
    <h2>${t('배움의 시작','Where it started')}</h2>
    <div class="split"><small>01　 /　 ${history[0][0]}</small><div><h3>${uni}</h3><p>${history[0][2]}</p>
    <p>${t('벵골어 모국어 · 영어 상급 · 한국어 중급','Bengali (native) · English (advanced) · Korean (intermediate)')}</p></div></div></section>
    <section id="career"><small>— ${t('경력','Career')}</small>
      <div class="circuit"><svg aria-hidden="true"></svg>${career}</div></section>
    ${community}
    <section class="skill-map"><small>— ${t('기술','Skills')}</small>
      <div>${skills.map(([type,entries],i)=>`<div><small>0${i+1} — ${type}</small><h3>${entries}</h3></div>`).join('')}</div>
    </section>${feature}</div>${footer}`
  }else if(page==='research'){
    main.innerHTML=researchPage(t,name,uni,society,github)+footer
    main.querySelectorAll('[data-audit]').forEach(b=>b.onclick=()=>selectAudit(main,auditIndex=Number(b.dataset.audit),t))
    selectAudit(main,auditIndex,t)
  }else if(page==='lab'){
    main.innerHTML=labPage(works,t,heading)+footer
    main.querySelectorAll('[data-demo]').forEach(b=>b.onclick=()=>switchDemo(main,works,labIndex=Number(b.dataset.demo),t))
    switchDemo(main,works,labIndex,t)
  }else if(page==='projects'){
    const preview=projects.map(([label,url,stack],i)=>`<article class="peek">
      <a href="#project-${i+1}" class="art" aria-label="${label}">${works[i].art()}</a>
      <div><a href="#project-${i+1}"><code>0${i+1}</code>　${label}</a>
      <p>${summaries[i]}</p><small>${stack}</small>
      <a class="peek-link" href="#demo-${i+1}">${t('프로젝트 체험하기','Try the demo')} ${arrow}</a>
      <a class="launch" href="${url}" aria-label="${label} · ${i?'GitHub':t('웹앱','Live app')}">${i?gitIcon:arrow}</a></div>
    </article>`).join('')
    main.innerHTML=`<div class="showcase"><h1 class="sr-only">${labels.projects}</h1>
      <div class="solid" aria-hidden="true"><div class="shape">${'<i></i>'.repeat(6)}</div></div>
      <div class="roll">${projects.map(([name],i)=>`<div><a href="#project-${i+1}"><code>0${i+1}</code><span>${name}</span></a></div>`).join('')}</div>
      <div class="previews">${preview}</div></div>`
  }else if(works[projectIndex]){
    const i=projectIndex,next=(i+1)%works.length
    const [label,url,stack]=projects[i]
    const work=works[i]
    main.innerHTML=`<div class="case-hero"><h1>${label}</h1><button class="scroll">${t('체험하기','Try the demo')}</button></div>
    <div class="case-body inner"><div class="banner">${work.demo(t)}</div>
    <section class="split"><div><small>${t('프로젝트 개요','Project overview')}</small><h2>${label}</h2></div><div>
    <small>● ${work.category}</small><p>${work.summary}</p>
    <small>● ${t('기술 스택','Stack')}</small>${tags(stack)}
    <div class="case-links"><a class="pill" href="${url}"><b>${arrow}</b>${i?'GitHub':t('웹앱 열기','Launch website')}</a>
    ${work.source?`<a href="${work.source}">GitHub ${arrow}</a>`:''}</div></div></section>
    <section class="split"><div><small>${t('설계 및 구현','Engineering decisions')}</small>
    ${i===0?`<figure><img width="1152" height="770" src="dob-home.png" loading="lazy" alt="${t('출석 앱의 워크숍 체크인 첫 화면','DOB workshop check-in landing screen')}"><figcaption>${t('Den of Builders 출석 앱 첫 화면','Den of Builders · Workshop check-in')}</figcaption></figure>`:''}</div>
    <div><h3>${work.question}</h3><p>${work.decision}</p><h3>${work.result}</h3><p>${work.detail}</p>
    ${work.other?`<a class="source" href="${work.other}">${work.more} ${arrow}</a>`:''}</div></section>
    <a href="#projects">← ${labels.projects}</a>
    <a class="next" href="#project-${next+1}"><small>${t('다음 프로젝트','Next project')}</small>${projects[next][0]} →</a></div>${footer}`
    const banner=main.querySelector('.banner')
    work.mount(banner,t)
    main.querySelector('.scroll').onclick=()=>{
      banner.tabIndex=-1
      banner.focus({preventScroll:true})
      banner.scrollIntoView({behavior:motionOK()?'smooth':'instant',block:'start'})
    }
  }else if(page==='achievements'){
    const groups=[[t('수상 및 장학','Awards & scholarships'),[0,2,3,7,8,9]],[t('자격 및 교육','Credentials & courses'),[1,4,5,6,10,11,12]]]
    main.innerHTML=`<div class="board"><h1 class="sr-only">${sectionName}</h1><div class="wall"><div>
      ${groups.map(([category,ids])=>`<small>/ ${category}　0${ids.length}</small><section>${ids.map(i=>{
        const [date,label,issuer]=awards[i]
        if(i===0)return `<button data-id="0" data-certificate="award-2026-58.png" data-pdf="award-2026-58.pdf" class="paper-tile" aria-label="${label} · ${t('상장 보기','View certificate')} · 2026-58" style="--angle:2deg">
          <div class="paper-front"><div><small>${date}</small><b>${t('우수논문상','Outstanding Paper Award')}</b><span>${t('상장 보기','Certificate')} ${arrow}</span></div>
          <img src="award-2026-58.png" alt="" width="991" height="1400" draggable="false"></div></button>`
        const certificate=awards[i][3]
        const cover=certificate||'achievement-generic-thumbnail.png'
        return `<button data-id="${i}"${certificate?` data-certificate="${certificate}"`:''}${awards[i][4]?` data-pdf="${awards[i][4]}"`:''} class="paper-tile${certificate?' has-certificate':' has-generic-thumb'}" aria-label="${label} · ${t('상세 보기','View details')}" style="--angle:${[2,-1.5,2.6,-2][i%4]}deg">
          <div class="paper-front"><div><small>${date}</small><b>${label}</b><span>${issuer}${certificate?` · ${t('증명서 보기','Certificate')} ${arrow}`:` · ${t('수상 및 교육','Recognition & learning')}`}</span></div>
          <img src="${cover}" alt="${certificate?t('실제 증명서 미리보기','Certificate preview'):t('일반 성과 썸네일','General achievement thumbnail')}" width="900" height="1200" draggable="false"></div></button>`
      }).join('')}</section>`).join('')}
      </div></div>
      <div class="counter"><small>/ ${t('수상 및 자격','Achievements')}　 ${String(awards.length).padStart(3,'0')}</small><small>${t('경과 시간','Elapsed')}　 <time>00:00</time></small></div>
      <template id="award-document">
        <figure class="certificate">
          <img src="award-2026-58.png" width="991" height="1400" alt="${t('우수논문상 증명서','Outstanding Paper Award certificate')}">
          <figcaption>${t('우수논문상','Outstanding Paper Award')} <span>2026-58</span></figcaption>
        </figure>
      </template>
      <dialog aria-label="${t('상세 보기','Details')}"><section aria-live="polite"></section><div><button class="previous" aria-label="${t('이전','Previous')}">←</button>
      <button class="forward" aria-label="${t('다음','Next')}">→</button><a class="paper-study" href="#research">${labels.research} ${arrow}</a>
      <a class="paper-original" target="_blank" rel="noopener" href="award-2026-58.pdf" aria-label="${t('상장 PDF 새 창에서 열기','Open certificate PDF in a new tab')}">PDF ${arrow}</a>
      <button class="close" aria-label="${t('닫기','Close')}">×</button></div></dialog></div>`
  }else{

    main.innerHTML=`<div class="stage home">
      <div class="model" role="link" tabindex="0" aria-label="${t('소개 보기','View profile')}">${canvas}</div>
      <div class="hud"><time></time>　${t('부산','Busan')} / GMT+9　<span id="status"></span><a class="mini-club" href="#community">${t('공동 창립자','Co-founder')} · Den of Builders ${arrow}</a></div>
      <aside><a href="#community">Den of Builders ${arrow}<br>${t('공동 창립자 · 회장','Co-founder & President')}</a></aside>
      ${identity}<div class="home-actions">${cv}${contact}</div></div>`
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
  const projectTitle=active==='projects' && page!=='projects' ? main.querySelector('h1')?.textContent : null
  const title=projectTitle||(page==='contact'?labels.contact:page==='community'?labels.community:sectionName)
  document.title=title?title+' | '+name:name+' | '+t('소프트웨어 개발 · 머신러닝 연구','Software & ML Research')
  document.querySelector('meta[name="description"]').content=t('부산 동명대학교 인공지능·컴퓨터공학 전공 라하트 마하디 하산의 프로젝트와 머신러닝 연구입니다.', 'I’m Rahat Md Mahadi Hasan. I co-founded Den of Builders at Tongmyong University in Busan, build campus software and study machine learning evaluation.')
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
 if(status)status.textContent='/ '+t('동명대학교','Tongmyong University')
}
function navigate(){
 render()
 if(!initialVisit)document.querySelector('main').focus({preventScroll:true})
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
 const expanded=[...document.querySelectorAll('.circuit details,.p-values')].map(el=>el.open)
 const wallPosition=document.querySelector('.wall')
 const savedPosition=wallPosition&&[wallPosition.scrollLeft,wallPosition.scrollTop]
 const top=scrollY, anchor=document.elementFromPoint(innerWidth/2,innerHeight/2)?.closest("details,.split,.roll>div,.skill-map,.banner,.audit-figure,.peek,footer")
 const order=[...document.querySelectorAll("details,.split,.roll>div,.skill-map,.banner,.audit-figure,.peek,footer")].indexOf(anchor), y=anchor?.getBoundingClientRect().top
 english=!english
 if (locale && location.protocol.startsWith('http')) {
   const shortURL = new URL(location.href)
   shortURL.searchParams.set('lang',english?'en':'ko')
   window.history.replaceState(null,'',shortURL)
 }
 render()
 scrollTo(0,top)
 document.querySelectorAll('.circuit details,.p-values').forEach((el,i)=>el.open=expanded[i])
 if(savedPosition)document.querySelector(".wall").scrollTo(...savedPosition)
 const newAnchor=document.querySelectorAll("details,.split,.roll>div,.skill-map,.banner,.audit-figure,.peek,footer")[order]
 if(newAnchor)scrollBy(0,newAnchor.getBoundingClientRect().top-y)

 try{localStorage.setItem('portfolio-language',document.documentElement.lang)}catch{}
}
function setMenu(open){
  document.querySelector('#menu').setAttribute('aria-expanded',open)
  document.querySelector('nav').classList.toggle('open',open)
  document.querySelector('main').inert=open
}
document.querySelector('#menu').onclick=()=>setMenu(!document.querySelector('nav').classList.contains('open'))
matchMedia('(max-width:900px)').addEventListener('change',()=>setMenu(false))
window.onhashchange=navigate
document.addEventListener('click',e=>{
  const link=e.target.closest('a')
  if(link&&link.hash===location.hash&&link.hash){
    setMenu(false)
    if(['#intro','#career','#community','#contact'].includes(link.hash)||link.hash.startsWith('#demo-'))jumpToPart();else scrollTo(0,0)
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
