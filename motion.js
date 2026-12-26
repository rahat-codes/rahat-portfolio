const motionOK=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp=x=>Math.min(1,Math.max(0,x))
let lifetime
function bindMotion(main){
  lifetime?.abort()
  lifetime=new AbortController()
  const {signal}=lifetime
  const jobs=[]
  let frame=0
  const refresh=()=>{
    if(!frame)frame=requestAnimationFrame(()=>{
      frame=0
      if(!signal.aborted)jobs.forEach(job=>job())
    })
  }
  addEventListener('scroll',refresh,{signal,passive:true})
  addEventListener('resize',refresh,{signal})
  const observer=new ResizeObserver(refresh)
  observer.observe(main)
  signal.addEventListener('abort',()=>observer.disconnect())
  const hero=main.querySelector('.portrait-pin')
  if(hero){
    const mask=hero.querySelector('.portrait-grid')
    mask.innerHTML=Array.from({length:320},()=>'<i></i>').join('')
    const cells=[...mask.children].map(cell=>[cell,Math.random()])
    let previous=-1
    jobs.push(()=>{
      const value=motionOK()?clamp(-hero.getBoundingClientRect().top/Math.max(1,hero.offsetHeight-innerHeight)):0
      if(value===previous)return
      previous=value
      hero.style.setProperty('--progress',value)
      for(const [cell,delay] of cells)cell.style.opacity=clamp(value*2-delay)
    })
  }
  const timeline=main.querySelector('.circuit')
  if(timeline){
    const cards=[...timeline.querySelectorAll('details')]
    const svg=timeline.querySelector('svg')
    const segments=cards.slice(1).map(()=>{
      const g=document.createElementNS(svg.namespaceURI,'g')
      g.innerHTML='<path/><circle r="5"/><circle r="4" fill="white"/>'
      svg.append(g)
      return g
    })
    const resize=new ResizeObserver(refresh)
    cards.forEach(card=>resize.observe(card))
    signal.addEventListener('abort',()=>resize.disconnect())
    jobs.push(()=>{
      const rect=timeline.getBoundingClientRect()
      const boxes=cards.map(card=>card.getBoundingClientRect())
      const front=innerHeight*.67
      cards.forEach((card,i)=>card.classList.toggle('lit',!motionOK()||boxes[i].top<front))
      segments.forEach((g,i)=>{
        const [path,origin,tip]=g.children
        const a=boxes[i],b=boxes[i+1],dir=i%2?-1:1
        const x=(dir>0?a.right:a.left)-rect.left+dir*12
        const y=a.top-rect.top+a.height/2
        const end=b.left-rect.left+b.width/2
        const bottom=b.top-rect.top-9
        const d=innerWidth<740?`M12 ${a.bottom-rect.top}V${bottom}`:`M${x} ${y} H${end-dir*16} Q${end} ${y} ${end} ${y+16} V${bottom}`
        if(path.getAttribute('d')!==d)path.setAttribute('d',d)
        const length=path.getTotalLength()
        const part=motionOK()?clamp((front-a.top-a.height/2)/(b.top-a.top-a.height/2)):1
        path.style.strokeDasharray=length
        path.style.strokeDashoffset=length*(1-part)
        g.style.opacity=part>0?1:0
        ;[origin,tip].forEach((node,j)=>{
          const p=path.getPointAtLength(j?length*part:0)
          node.setAttribute('cx',p.x);node.setAttribute('cy',p.y)
        })
      })
    })
  }
  const project=main.querySelector('.showcase')
  if(project){
    const names=[...project.querySelectorAll('.roll a')]
    const cards=[...project.querySelectorAll('.peek')]
    const shape=project.querySelector('.shape')
    let selected=-1,wide=null
    function choose(index){
      if(selected===index&&wide===(innerWidth>=1024))return
      wide=innerWidth>=1024
      selected=index
      names.forEach((link,i)=>{
        link.classList.toggle('current',i===index)
        cards[i].classList.toggle('current',i===index)
        cards[i].inert=innerWidth>=1024&&i!==index
      })
    }
    names.forEach((link,i)=>link.onfocus=()=>choose(i))
    jobs.push(()=>{
      const current=names.map(link=>Math.abs(link.getBoundingClientRect().top-innerHeight*.32))
      choose(current.indexOf(Math.min(...current)))
      if(motionOK())shape.style.transform=`rotateX(${-22+scrollY*.02}deg) rotateY(${33+scrollY*.13}deg) rotateZ(12deg)`
    })
  }
  const board=main.querySelector('.board')
  if(board)activateBoard(board,signal)
  const skill=main.querySelector('.skill-map')
  if(skill){
    traceSkills(skill)
    skill.onpointermove=e=>{
      const r=skill.getBoundingClientRect()
      skill.style.setProperty('--x',e.clientX-r.left+'px')
      skill.style.setProperty('--y',e.clientY-r.top+'px')
    }
  }
  if(motionOK()){
    const reveals=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
      if(!isIntersecting)return
      target.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:630,easing:'cubic-bezier(.2,.8,.2,1)'})
      reveals.unobserve(target)
    }),{threshold:.06})
    main.querySelectorAll('.split,.skill-map,.circuit details,.study,.feature,.case-hero .drawing,.socials').forEach(el=>reveals.observe(el))
    signal.addEventListener('abort',()=>reveals.disconnect())
  }
  refresh()
}
function traceSkills(section){
  const clusters=[...section.querySelectorAll('h3')]
  const count=clusters.reduce((n,h)=>n+h.textContent.split(' · ').length,0)
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  svg.setAttribute('viewBox','0 0 1120 680')
  svg.setAttribute('aria-hidden','true')
  svg.classList.add('network')
  const positions=[[170,172],[540,172],[922,172],[170,500],[540,500],[922,500]]
  svg.innerHTML=`<text x="12" y="22">${t('연결선 위로 마우스를 움직여 보세요','Move near a link to trace')}</text>
    <text x="1108" y="22" text-anchor="end">${t('6개 그룹 · '+count+'개 기술','6 clusters · '+count+' nodes')}</text>
    <path d="M170 172H922V500H170ZM540 172V500" stroke="#1b2c45" fill="none"/>`
  clusters.forEach((title,i)=>{
    const [cx,cy]=positions[i]
    const tools=title.textContent.split(' · ')
    const rays=tools.map((label,j)=>{
      const angle=Math.PI*2*j/tools.length+(tools.length===4?Math.PI/4:Math.PI/2)
      const x=cx+Math.cos(angle)*122,y=cy+Math.sin(angle)*103
      return `<g class="ray"><path d="M${cx} ${cy}L${x} ${y}" stroke="transparent" stroke-width="36"/><path class="wire" pathLength="1" d="M${cx} ${cy}L${x} ${y}"/><circle cx="${x}" cy="${y}" r="5"/><text text-anchor="middle" x="${x}" y="${y+23}">${label}</text></g>`
    }).join('')
    svg.innerHTML+=`<g>${rays}<rect x="${cx-83}" y="${cy-18}" width="166" height="36" rx="18" stroke="#345080" fill="#030916"/><text text-anchor="middle" x="${cx}" y="${cy+5}">${title.previousElementSibling.textContent}</text></g>`
  })
  section.append(svg)
}
function activateBoard(board,signal){
  const gallery=board.querySelector('.wall'),modal=board.querySelector('dialog')
  const cards=[...gallery.querySelectorAll('button')]
  let start,moved=false,current=0
  function show(index){
    current=(index+cards.length)%cards.length
    const card=cards[current]
    const certificate=Boolean(card.dataset.certificate)
    const detail=modal.querySelector('section')
    modal.classList.toggle('has-document',certificate)
    if(certificate){
      const figure=document.createElement('figure')
      figure.className='certificate'
      const img=document.createElement('img')
      img.src=card.dataset.certificate
      img.alt=(card.querySelector('.paper-front b, .award b')?.textContent||'Achievement')+' certificate'
      img.loading='eager'
      const caption=document.createElement('figcaption')
      caption.textContent=card.querySelector('.award b')?.textContent||'Certificate'
      figure.append(img,caption)
      detail.replaceChildren(figure)
    }else if(card.dataset.id==='0'){
      detail.replaceChildren(board.querySelector('#award-document').content.cloneNode(true))
      modal.classList.add('has-document')
    }else detail.innerHTML=card.innerHTML
    const original=modal.querySelector('.paper-original')
    original.hidden=!card.dataset.pdf
    if(card.dataset.pdf)original.href=card.dataset.pdf
    modal.querySelector('.paper-study').hidden=card.dataset.id!=='0'
    modal.scrollTop=0
    if(!modal.open)modal.showModal()
  }
  cards.forEach((card,i)=>card.onclick=e=>{if(!moved||!e.detail)show(i)})
  gallery.onpointerdown=e=>{
    moved=false
    if(e.pointerType==='touch')return
    start=[e.clientX,e.clientY,gallery.scrollLeft,gallery.scrollTop]
  }
  gallery.onpointermove=e=>{
    if(!start)return
    const [x,y,left,top]=start,dx=x-e.clientX,dy=y-e.clientY
    if(Math.hypot(dx,dy)>5){
      moved=true
      gallery.setPointerCapture(e.pointerId)
      gallery.scrollTo(left+dx,top+dy)
    }
  }
  gallery.onpointercancel=gallery.onpointerup=()=>start=null
  modal.onclick=e=>{if(e.target===modal)modal.close()}
  modal.querySelector('.close').onclick=()=>modal.close()
  modal.querySelector('.previous').onclick=()=>show(current-1)
  modal.querySelector('.forward').onclick=()=>show(current+1)
  modal.onkeydown=e=>{
    if(e.key==='ArrowRight')show(current+1)
    if(e.key==='ArrowLeft')show(current-1)
  }
  const elapsed=board.querySelector('time')
  const begun=Date.now()
  const timer=setInterval(()=>{
    const s=Math.floor((Date.now()-begun)/1000)
    elapsed.textContent=[Math.floor(s/60),s%60].map(n=>String(n).padStart(2,'0')).join(':')
  },1000)
  signal.addEventListener('abort',()=>clearInterval(timer))
}
function jumpToPart(){
  const route=location.hash.slice(1)||document.body.dataset.page
  if(/^demo-[1-9]\d*$/.test(route))document.querySelector('.banner')?.scrollIntoView()
  if(['career','community','contact','intro'].includes(route))document.getElementById(route)?.scrollIntoView()
}

// One field across all routes. Its listener stays independent of the robot's drag handler.
function installPointerEffects(){
  const enabled=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
  const field=document.createElement('div'),dot=document.createElement('div')
  field.className='pixel-field'
  dot.className='cursor'
  for(const el of [field,dot])el.setAttribute('aria-hidden','true')
  document.body.prepend(field)
  document.body.append(dot)
  let pixels=[],frame=0,previous=0,active=false
  let x=0,y=0,px=0,py=0,scale=1,targetScale=1
  function layout(){
    cancelAnimationFrame(frame)
    frame=0
    field.replaceChildren()
    hide()
    if(!enabled.matches)return
    const cols=Math.ceil(innerWidth/180),rows=Math.ceil(innerHeight/210)
    pixels=Array.from({length:Math.min(90,cols*rows)},(_,i)=>{
      const el=document.createElement('i')
      const u=(i%cols+.22+Math.random()*.56)/cols
      const v=(Math.floor(i/cols)+.22+Math.random()*.56)/rows
      const depth=.4+Math.random()*.6
      const size=Math.round(4+depth*9)
      el.style.cssText=`left:${u*100}%;top:${v*100}%;width:${size}px;height:${size}px`
      field.append(el)
      return {el,u,v,depth,phase:Math.random()*6.28,light:0}
    })
    wake()
  }
  function wake(){
    if(!frame&&!document.hidden&&enabled.matches)frame=requestAnimationFrame(draw)
  }
  function hide(){
    active=false
    dot.hidden=true
    document.body.classList.remove('tracking')
  }
  function draw(now){
    frame=0
    if(!enabled.matches){layout();return}
    const dt=Math.min(64,now-previous)
    previous=now
    const ease=1-Math.exp(-dt/48)
    px+=(x-px)*ease
    py+=(y-py)*ease
    scale+=(targetScale-scale)*ease
    dot.style.transform=`translate3d(${px}px,${py}px,0) scale(${scale})`
    const w=innerWidth,h=innerHeight
    for(const p of pixels){
      const dx=p.u*w-px,dy=p.v*h-py
      const dist=Math.hypot(dx,dy)
      const near=active?clamp(1-dist/225):0
      p.light+=(near-p.light)*(1-Math.exp(-dt/(near>p.light?65:320)))
      const push=48*p.light/(dist+28)
      const t=now*.00065+p.phase
      const tx=(Math.sin(t)*10+(px/w-.5)*54)*p.depth+dx*push
      const ty=(Math.cos(t*.83)*15+(py/h-.5)*44)*p.depth+dy*push
      p.el.style.transform=`translate3d(${tx}px,${ty}px,0) scale(${.85+p.light*.7})`
      p.el.style.opacity=(.14+.11*Math.sin(t*1.7))*p.depth+.54*p.light
    }
    wake()
  }
  addEventListener('pointermove',event=>{
    if(!enabled.matches||event.pointerType!=='mouse'){hide();return}
    x=event.clientX
    y=event.clientY
    targetScale=event.target.closest('a,button,summary,[role="link"]')?1.55:1
    if(!active){
      px=x;py=y
      active=true
      dot.hidden=false
      document.body.classList.add('tracking')
    }
    wake()
  },{passive:true})
  document.documentElement.addEventListener('pointerleave',hide)
  addEventListener('blur',hide)
  document.addEventListener('visibilitychange',()=>document.hidden?hide():wake())
  enabled.addEventListener('change',layout)
  addEventListener('resize',layout)
  layout()
}
