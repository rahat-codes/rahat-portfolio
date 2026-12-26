// Small, self-contained exhibits. All interactions are local to the current page.
;(() => {
  const demos = t => [
    t('QR 출석 시뮬레이션', 'QR check-in simulation'),
    t('A* 경로 탐색 시뮬레이션', 'A* routing simulation')
  ]
  const destinations = t => [t('도서관','Library'), t('연구실','Lab'), t('강당','Hall')]

  window.campusDemo = (i,t) => {
    const name = demos(t)[i]
    const attendance = i ? '' : `
      <div class="cd-scene cd-qr" aria-hidden="true">
        ${illustration(0)}
      </div>
      <div class="cd-panel">
        <small>${t('워크숍 · 가상 회원 01','Workshop · Sample member 01')}</small>
        <div role="status" aria-atomic="true">
          <h3 data-answer></h3>
          <p data-reason></p>
          <span class="cd-count"></span>
        </div>
        <div class="cd-actions">
          <button type="button" data-scan class="cd-primary">${t('QR 스캔','Scan QR')}</button>
          <button type="button" data-expired>${t('만료된 QR 스캔','Scan expired QR')}</button>
        </div>
      </div>`
    const campus = `
      <div class="cd-scene cd-map" aria-hidden="true"></div>
      <div class="cd-panel">
        <small>${t('가상 캠퍼스 · 오프라인','Sample campus · Offline')}</small>
        <h3>${t('정문에서 출발','From the main gate')}</h3>
        <p>${t('목적지를 고른 뒤 중앙 통로를 막아 보세요. A* 알고리즘이 최단 경로를 다시 계산합니다.','Pick a destination, then close the central path to see A* find the shortest detour.')}</p>
        <div class="cd-actions" role="group" aria-label="${t('목적지','Destination')}">
          ${destinations(t).map((label,n)=>`<button type="button" data-target="${n}">${label}</button>`).join('')}
        </div>
        <label class="cd-closure"><input type="checkbox"> ${t('중앙 통로 폐쇄','Close central path')}</label>
        <div class="cd-route" role="status" aria-atomic="true"></div>
      </div>`
    return `<section class="campus-demo ${i?'cd-campus':'cd-dob'}" aria-label="${name}">
      <div class="cd-top"><small>/ ${name}</small>
        <button type="button" class="cd-reset"><svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 2V7H7 M2.2 7A6 6 0 1 1 3 11"/></svg> ${t('초기화','Reset')}</button>
      </div>
      <div class="cd-body">${i?campus:attendance}</div>
    </section>`
  }

  function mountAttendance(root,t) {
    let checked = false
    const graphic = root.querySelector('.cd-qr')
    const scan = root.querySelector('[data-scan]')
    const copy = {
      ready: [
        t('한 번 더 찍으면?','What if I scan twice?'),
        t('버튼으로 출석을 체험해 보세요. 실제 카메라나 계정은 필요 없어요.','Use the buttons to try a check-in. No camera or account needed.')
      ],
      ok: [
        t('출석 완료','Checked in'),
        t('이번 모임에 출석했어요. 같은 회원으로 한 번 더 스캔해 보세요.','One check-in for this session. Try scanning again as the same member.')
      ],
      duplicate: [
        t('중복 출석 차단','Already checked in'),
        t('이번 모임에 이미 출석한 회원이에요. 출석 기록은 한 건으로 유지됩니다.','This member is already on the list. A second scan leaves the count at one.')
      ],
      expired: [
        t('만료된 QR 코드','Expired QR code'),
        t('유효 시간이 지나 출석이 거부됐어요. 만료된 코드로는 기록을 추가할 수 없어요.','The check-in window for this code has closed. The scan adds no record.')
      ]
    }
    function show(state) {
      const [answer, reason] = copy[state]
      root.querySelector('[data-answer]').textContent = answer
      root.querySelector('[data-reason]').textContent = reason
      root.querySelector('.cd-count').textContent = t(`출석 기록 · ${+checked}건`, `Attendance records · ${+checked}`)
      scan.textContent = checked ? t('다시 스캔','Scan again') : t('QR 스캔','Scan QR')
      graphic.dataset.state = state
      if(state !== 'ready' && !matchMedia('(prefers-reduced-motion: reduce)').matches){
        graphic.querySelector('svg').animate([{opacity:.5,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:320})
      }
    }
    scan.onclick = () => {
      if(checked) return show('duplicate')
      checked = true
      show('ok')
    }
    root.querySelector('[data-expired]').onclick = () => show('expired')
    root.querySelector('.cd-reset').onclick = () => { checked = false; show('ready') }
    show('ready')
  }

  // Fictional isometric graph, with the gate at 0. The 1–2 edge can be closed.
  const points = [[270,306],[270,254],[270,198],[270,144],[270,90],
    [164,198],[93,167],[376,198],[446,168],[135,249],[405,249],[212,113],[328,113]]
  const edges = [[0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[2,7],[7,8],
    [1,9],[9,5],[1,10],[10,7],[5,3],[7,3],[5,11],[11,4],[7,12],[12,4]]
  const stops = [4,6,8]
  function distance(u,v) {
    const [x,y] = points[u], [a,b] = points[v]
    return Math.hypot((x-a)/2,y-b)
  }
  function route(goal,closed) {
    const costs = points.map(()=>Infinity), parent = [], visited = new Set(), open = new Set([0])
    costs[0] = 0
    const estimate = u => costs[u] + distance(u,goal)
    while(open.size){
      const u = [...open].reduce((a,b)=>estimate(a)<=estimate(b)?a:b)
      open.delete(u)
      visited.add(u)
      if(u===goal) {
        const path = [goal]
        while(path[0]!==0)path.unshift(parent[path[0]])
        return {path,visited,meters:Math.round(costs[goal])}
      }
      for(const [a,b] of edges){
        if((a!==u && b!==u) || (closed && a===1 && b===2))continue
        const v = u===a ? b : a
        const cost = costs[u] + distance(u,v)
        if(!visited.has(v) && cost<costs[v]){
          costs[v]=cost
          parent[v]=u
          open.add(v)
        }
      }
    }
  }

  function mapArt(result,closed,n,t) {
    const {path,visited}=result
    const buildings=destinations(t).map((name,j)=>{
      const [x,y]=points[stops[j]]
      return `<g transform="translate(${x} ${y-7})" color="${j===n?'#68ecc9':'#86a9a6'}">
        <path d="M0 0l-39 -19v-24l39 19z" fill="#0b1524"/>
        <path d="M0 0l39 -19v-24l-39 19z" fill="currentColor" fill-opacity=".27"/>
        <path d="M0 -24l39 -19l-39 -19l-39 19z" fill="#112d31"/>
        <path d="M-10 -13l-20 -10m20 16l-20 -10" opacity=".65"/>
        <text y="-71" fill="${n===j?'white':'currentColor'}">${name}</text></g>`
    }).join('')
    const grid=Array.from({length:9},(_,i)=>`M${54+i*27} ${171-i*13.5}l216 108 M${54+i*27} ${171+i*13.5}l216 -108`).join(' ')
    return `<svg viewBox="0 -6 540 378" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">
      <path d="M5 198l265 -132 265 132v12L270 342 5 210Z" fill="#0b191e" opacity=".7"/>
      <path d="M5 198l265 132 265 -132M270 330v12" opacity=".7"/>
      <path d="${grid}" stroke-width="1" opacity=".12"/>
      ${edges.map(([a,b])=>`<path d="M${points[a]}L${points[b]}" stroke-width="3" opacity=".35"/>`).join('')}
      ${closed?'<path d="M270 206v40" stroke="#0b191e" stroke-width="5"/><path d="M262 218l16 16m0 -16l-16 16" stroke="#ffab88" stroke-width="5"/>':''}
      ${buildings}
      <polyline class="cd-line" points="${path.map(id=>points[id].join(',')).join(' ')}" pathLength="1" stroke-width="6"/>
      ${points.map(([x,y],id)=>`<circle cx="${x}" cy="${y}" r="${path.includes(id)?6:4}"
        fill="${path.includes(id)?'white':visited.has(id)?'currentColor':'#0b191e'}" />`).join('')}
      <circle cx="270" cy="306" r="13" stroke-width="3"/>
      <circle cx="${points[stops[n]][0]}" cy="${points[stops[n]][1]}" r="13" stroke-width="3"/>
      <text x="270" y="364" fill="white">${t('정문','Main gate')}</text>
    </svg>`
  }

  function mountMap(root,t) {
    const buttons = [...root.querySelectorAll('[data-target]')]
    const closure = root.querySelector('.cd-closure input')
    let selected = 0
    function render(){
      buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===selected)))
      const result=route(stops[selected],closure.checked)
      const {meters,visited}=result
      const name=destinations(t)[selected]
      root.querySelector('.cd-map').innerHTML=mapArt(result,closure.checked,selected,t)
      root.querySelector('.cd-route').textContent = t(
        `${name}까지 ${meters}m · ${points.length}개 지점 중 ${visited.size}개 탐색`,
        `${name} · ${meters} m · ${visited.size}/${points.length} nodes visited`
      )
    }
    buttons.forEach((button,i)=>button.onclick=()=>{selected=i;render()})
    closure.onchange=render
    root.querySelector('.cd-reset').onclick=()=>{selected=0;closure.checked=false;render()}
    render()
  }
  window.mountCampusDemo = (root,i,t) => i ? mountMap(root,t) : mountAttendance(root,t)
})()
