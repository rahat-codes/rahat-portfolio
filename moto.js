// Original SVG road game for the portfolio. The mobile application lives in Flutter.
;(() => {
  window.motoWork = (t, github) => ({
    title:'Moto Travel',
    short:t('바이크','Moto'),
    url:github+'/moto-travel',
    stack:'Flutter · Dart · CustomPainter',
    category:t('모바일 게임 · 시제품','Mobile game · Prototype'),
    summary:t('바이크를 골라 속도를 조절하고 장애물 사이를 달리는 Flutter 게임입니다.','I built a Flutter riding game where you choose a bike, control your speed and dodge obstacles.'),
    question:t('화면이 넓어지면 충돌 기준도 달라질까요?', 'What counts as a collision on a wider phone?'),
    decision:t('Dart로 만든 게임에서는 세 차로 중 한 곳에 장애물이 나타납니다. 장애물이 라이더의 위치에 도달했을 때 두 물체의 가로 간격을 화면 너비와 비교합니다. 기준을 비율로 정하면 화면 크기에 따라 판정 범위도 함께 바뀝니다.', 'Each obstacle starts in one of three lanes. In the Dart game, I check the gap between the rider and the obstacle only when they draw level. The threshold is 8.5% of the screen width, so the collision area scales with the road.'),
    result:t('가속하면 판단할 시간도 짧아집니다.', 'Speed changes how much time you have to steer.'),
    detail:t('Flutter 앱에서는 40밀리초마다 속도와 이동 거리, 바이크의 기울기를 갱신합니다. 최고 속도에 가까워질수록 장애물이 더 빠르게 다가옵니다. 위 브라우저 체험판에서는 부산 바다를 떠올리며 그린 1km 구간을 달릴 수 있습니다.', 'Every 40 milliseconds, the Flutter game updates speed, distance and bike lean. Obstacles approach faster as the bike nears its top speed. For this browser version I drew a one-kilometre course inspired by the Busan waterfront.'),
    other:github+'/moto-travel/blob/main/lib/main.dart',
    more:t('Dart 주행 코드 보기','Read the Dart game loop')
  })

  // Rear view. The wheel is anchored to the road while the rider leans into a turn.
  const rider = `
    <ellipse cx="0" cy="-3" rx="44" ry="8" fill="#020718" opacity=".7"/>
    <g stroke="#0a0d1e" stroke-width="3" stroke-linejoin="round">
      <rect x="-12" y="-46" width="24" height="46" rx="9" fill="#151829"/>
      <path d="M-8 -33l8 5 8-5m-16 10 8 5 8-5m-16 10 8 5 8-5" stroke="#454660" fill="none"/>
      <g class="mt-lean">
        <path d="M-40-78h80m-68 0-13-14m69 14 13-14" fill="none" stroke="#bad8ee" stroke-width="4"/>
        <path d="M-48-98h13l-1 9-13-2zm96 0H35l1 9 13-2z" fill="#d8e7fd"/>
        <path d="M-30-75-15-80h30l15 5-7 48-11 3-1-20h-22l-1 20-11-3z" fill="#202840"/>
        <path d="M-32-31h12v9h-14zm64 0H20v9h14z" fill="#e1d8c9"/>
        <path d="M-24-56 0-66l24 10-2 12-13 11H-9l-13-11z" fill="currentColor"/>
        <path d="M-19-46 0-43l19-3-6 10h-26z" fill="#ff4865"/>
        <path d="M-12-41H12" stroke="#ffe4aa" stroke-width="2"/>
        <path d="M-16-94h32l17 9 7 17-8 5-12-13-3 19h-34l-3-19-12 13-8-5 7-17z" fill="#25233d"/>
        <path d="M-36-80-22-91l22 8 22-8 14 11m-53 9 17 6 17-6" stroke="currentColor" stroke-width="5" fill="none"/>
        <path d="M-18-103Q-18-124 0-124t18 21l-6 13h-24z" fill="currentColor"/>
        <path d="M-16-108h32v7H-16z" fill="#232737"/>
        <path d="M-11-116q5-6 14-4" fill="none" stroke="white"/>
        <path d="M13-34l20-12 2 13-18 7z" fill="#8291a9"/>
        <circle cx="29" cy="-38" r="4" fill="#13182e"/>
      </g>
    </g>`

  // Pseudo-perspective projection. All hazards share the same lane geometry as the markings.
  function point(lane,p) {
    const z=.28*p+.72*p*p
    return [360+lane*(24+139*z),112+236*z]
  }
  function stripes(offset) {
    let d=''
    for(let i=0;i<9;i++){
      const p=(i+offset)/8
      for(const x of [-.5,.5]){
        d+=`M${point(x-.011,p)}L${point(x+.011,p)}L${point(x+.011,p+.062)}L${point(x-.011,p+.062)}Z`
      }
    }
    return d
  }
  function scene(id) {
    const blocks=Array.from({length:46},(_,i)=>{
      const x=i*16, h=10+Math.floor(46*Math.abs(Math.sin(i*7.2))*(Math.abs(x-360)/450+.28))
      return `<path d="M${x} 112v-${h}h13v${h}" fill="#242440"/>
        <path d="M${x+4} 106v-${h-5}m5 0v${h-5}" stroke="#f8ac8c" stroke-dasharray="2 5" opacity=".58"/>`
    }).join('')
    const side = `
      <path d="M0 217L324 112 70 400H0Z" fill="#1a1532"/>
      <path d="M0 194L324 112 0 285" fill="#8b6182"/>
      <path d="M0 193L324 112 0 260M0 300L324 112" fill="none" stroke="#ffcf91" stroke-width="4"/>
      <path d="M0 218L324 112" stroke="#322546" stroke-width="8"/>
      <path d="M0 68Q54 74 159 3Q230 104 324 109" stroke="#ffe2a9" stroke-width="3" fill="none"/>
      <path d="M155 0L132 186H159L166 0Z" fill="#28203d"/>
      <path d="M164 0L154 187" stroke="#ffb467" stroke-width="4"/>
      <path d="M39 64V187M78 49V172M117 28V160M182 34V151M214 65V140M246 86V132M278 100V126" stroke="#ffd9a4" stroke-width="2"/>
    `
    return `<svg class="mt-view" viewBox="0 0 720 400" aria-hidden="true" stroke="none" fill="none">
      <defs>
        <linearGradient id="${id}-sky" x2="0" y2="1">
          <stop stop-color="#33224d"/><stop offset=".52" stop-color="#b45574"/><stop offset="1" stop-color="#ffab62"/>
        </linearGradient>
        <linearGradient id="${id}-road" x2="0" y2="1">
          <stop stop-color="#724a64"/><stop offset=".26" stop-color="#342e48"/><stop offset="1" stop-color="#101328"/>
        </linearGradient>
        <pattern id="${id}-dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#180e29"/></pattern>
      </defs>
      <path fill="url(#${id}-sky)" d="M0 0h720v130H0z"/>
      <circle cx="430" cy="83" r="63" fill="#ffb867" opacity=".28"/>
      <circle cx="430" cy="83" r="49" fill="#ffdf93"/>
      <path d="M0 65L39 50 144 85 257 58 368 105 397 97 458 101 563 56 629 72 720 46V130H0z" fill="#79435f"/>
      <path fill="url(#${id}-dots)" d="M0 0h720v112H0z" opacity=".32"/>
      ${blocks}
      <path d="M0 112h720v124H0z" fill="#3c426e"/>
      <path d="M0 116h720M0 125h272M524 125h90m43 0h63M12 146h78M587 144h33m17 0h87M0 162h53M672 168h48" stroke="#edac95" stroke-width="2"/>
      <path d="M324 112h72l254 288H70Z" fill="url(#${id}-road)"/>
      <path d="M324 112L70 400M396 112L650 400" stroke="#ffb85c" stroke-width="8"/>
      ${side}<g transform="translate(720) scale(-1 1)">${side}</g>
      <path class="mt-stripes" fill="#ede6df" opacity=".74" d="${stripes(0)}"/>
      <g class="mt-hazards"></g>
      <g class="mt-rider" transform="translate(360 348)">${rider}</g>
    </svg>`
  }
  window.motoArt = () => `<div class="drawing mt-art" style="--tone:#ffbb59">${scene('mt-card')}</div>`

  window.motoDemo = t => {
    const action = (name,label,glyph)=>`<button type="button" data-action="${name}" aria-label="${label}" title="${label}">${glyph}</button>`
    return `<section class="mt-game" aria-label="${t('모토 트래블 체험판','Moto Travel browser game')}">
      <div class="mt-dash"><small>Moto Travel / 1 km</small>
        <span><b data-speed>0</b> km/h</span>
        <span><b data-distance>0</b> m</span>
      </div>
      <div class="mt-screen">${scene('mt-play')}
        <div class="mt-progress"></div>
      </div>
      <div class="mt-info"><span role="status"></span>
        <label>${t('바이크','Bike')}
          <select aria-label="${t('바이크 선택','Choose a bike')}">
            <option value="0">Street Rider</option><option value="1">Mountain Beast</option><option value="2">Night Racer</option>
          </select>
        </label>
      </div>
      <div class="mt-controls">
        ${action('left',t('왼쪽으로 이동','Steer left'),'←')}
        ${action('right',t('오른쪽으로 이동','Steer right'),'→')}
        <button type="button" data-action="play"></button>
        ${action('slower',t('감속','Brake'),'−')}
        ${action('faster',t('가속','Accelerate'),'+')}
      </div>
      <div class="mt-help">${t('장애물을 피하며 1km를 완주하세요. ← → 방향 전환 · ↑ ↓ 속도 조절', 'Dodge obstacles for 1 km. Steer with ← → and adjust speed with ↑ ↓.')}</div>
    </section>`
  }

  const hazards=[
    '<path d="M-29 0h58v-8H16L4-58h-8L-16-8h-13z" fill="#ff641b"/><path d="M-8-42h16l3 10h-22zm-5 22h26l3 10h-32z" fill="#fff5db"/>',
    '<path d="M-28 0v-39M28 0v-39" stroke="#cbd5ff" stroke-width="7"/><path d="M-43-46h86v31h-86z" fill="#fff6dd"/><path d="M-41-16l14-29h14l-14 29zm29 0 14-29h14L2-16zm29 0 14-29h12L31-16z" fill="#fc4c3e"/>'
  ]
  window.mountMotoDemo = (root,t) => {
    const game=root.querySelector('.mt-game')
    const get=s=>game.querySelector(s)
    const bike=get('select'), play=get('[data-action=play]'), rider=get('.mt-rider')
    const dial=get('[data-speed]'), counter=get('[data-distance]'), status=get('[role=status]')
    const laneMarks=get('.mt-stripes'), progress=get('.mt-progress'), lean=get('.mt-lean'), objects=get('.mt-hazards')
    const bikes=[['#ffbb50',180],['#55e0cf',220],['#ff637b',260]]
    const controls=[...game.querySelectorAll('button[data-action]')]
    const laneNames=[t('왼쪽','Left'),t('가운데','Center'),t('오른쪽','Right')]
    let state, frame, last, distance, speed, target, lane, position, next, items
    const setState = s => {
      state=s
      game.dataset.state=s
      play.textContent={
        ready:t('출발','Ride'),riding:t('일시정지','Pause'),paused:t('계속','Resume'),
        crash:t('다시 도전','Retry'), finish:t('다시 달리기','Replay')
      }[s]
      for(const el of controls)if(el!==play)el.disabled=s!=='riding'
      bike.disabled=s==='riding'||s==='paused'
      if(s!=='riding')cancelAnimationFrame(frame)
      status.textContent={
        ready:t('바이크를 고르고 출발하세요.','Choose a bike and ride.'),
        riding:laneNames[lane+1],paused:t('일시정지','Paused'),
        crash:t('충돌 · '+Math.floor(distance)+'m 주행','Crash · '+Math.floor(distance)+' m'),
        finish:t('완주 성공 · 1km','Finish · 1 km')
      }[s]
    }
    function draw(){
      const x=point(position,1)[0]
      rider.setAttribute('transform',`translate(${x} 348)`)
      lean.setAttribute('transform',`rotate(${(lane-position)*11})`)
      laneMarks.setAttribute('d',stripes(distance/10%1))
      const meters=Math.floor(distance)
      if(counter.textContent!==String(meters))counter.textContent=meters
      if(dial.textContent!==String(Math.round(speed)))dial.textContent=Math.round(speed)
      progress.style.transform=`scaleX(${distance/1000})`
      for(const item of items){
        const p=1-(item.at-distance)/80
        const [x,y]=point(item.lane,p)
        item.el.setAttribute('transform',`translate(${x} ${y}) scale(${.26+.74*p*p})`)
      }
    }
    function prepare(){
      cancelAnimationFrame(frame)
      distance=speed=lane=position=0
      target=85
      next=0
      items=[]
      objects.replaceChildren()
      game.style.setProperty('--ride',bikes[bike.selectedIndex][0])
      setState('ready')
      draw()
    }
    function spawn(){
      const el=document.createElementNS('http://www.w3.org/2000/svg','g')
      el.innerHTML=`<ellipse rx="48" ry="8" fill="#09091c" opacity=".75"/>${hazards[Math.floor(Math.random()*hazards.length)]}`
      objects.prepend(el)
      // One obstacle per row, with a predictable first challenge.
      items.push({el,lane:next===0?0:Math.floor(Math.random()*3)-1,at:next+80})
      next+=58+Math.random()*18
    }
    function tick(now){
      if(!game.isConnected||state!=='riding')return
      const bounds=game.getBoundingClientRect()
      if(document.hidden||now-last>750||bounds.bottom<0||bounds.top>innerHeight){
        setState('paused')
        return
      }
      const dt=Math.max(0,Math.min(.05,(now-last)/1000))
      last=now
      speed+=Math.max(-160*dt,Math.min(90*dt,target-speed))
      distance=Math.min(1000,distance+dt*speed/3.6)
      position+=Math.max(-5*dt,Math.min(5*dt,lane-position))
      if(next<920&&distance>=next)spawn()
      while(items.length&&distance>items[0].at+11)items.shift().el.remove()
      if(items.some(item=>distance>=item.at-4&&distance<=item.at+2&&Math.abs(item.lane-position)<.39)){
        speed=0
        setState('crash')
      } else if(distance>=1000){
        speed=0
        setState('finish')
      }
      draw()
      if(state==='riding')frame=requestAnimationFrame(tick)
    }
    function act(name){
      if(name==='play'){
        play.focus({preventScroll:true})
        if(state==='riding')return setState('paused')
        if(state!=='paused')prepare()
        setState('riding')
        last=performance.now()
        frame=requestAnimationFrame(tick)
        return
      }
      if(state!=='riding')return
      if(name==='left'||name==='right'){
        lane=Math.max(-1,Math.min(1,lane+(name==='left'?-1:1)))
        status.textContent=laneNames[lane+1]
      } else {
        target=Math.max(40,Math.min(bikes[bike.selectedIndex][1],target+(name==='slower'?-25:25)))
      }
    }
    for(const button of controls)button.onclick=()=>act(button.dataset.action)
    bike.onchange=prepare
    game.onkeydown=e=>{
      if(e.target===bike||e.altKey||e.metaKey||e.ctrlKey)return
      const action={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'faster',ArrowDown:'slower',Escape:'play'}[e.key]
      if(!action||state!=='riding')return
      e.preventDefault()
      if(!e.repeat)act(action)
    }
    prepare()
  }
})()

