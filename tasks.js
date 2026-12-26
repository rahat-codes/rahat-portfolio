// This portfolio version has no persistence. The linked app stores tasks in the browser.
function tasksWork(t,github){
  return {
    title:'TaskFlow',
    short:t('할 일','Tasks'),
    url:github+'/taskflow',
    stack:'HTML · CSS · JavaScript · Express · PostgreSQL',
    category:t('웹 앱 · 할 일 관리','Web app · Task management'),
    summary:t('로그인 없이 할 일을 정리하고 전체 진행률을 확인하는 웹 앱입니다.','A browser checklist that keeps track of what’s done and what’s left, without requiring an account.'),
    question:t('완료한 항목을 숨기면 진행률도 달라질까요?', 'Should hiding finished tasks change your progress?'),
    decision:t('워크숍 준비 목록에서 남은 일만 보고 싶을 때도 전체 진행률은 중요합니다. 먼저 모든 항목에서 완료 비율을 계산한 다음, 선택한 상태에 맞는 항목만 화면에 표시했습니다. 위 예시에서 ‘진행 중’을 선택하고 항목을 하나 완료해 보세요.', 'When I’m getting a workshop ready, I want to see what still needs doing and how close we are to opening the doors. I calculate progress across the full list before applying the filter. Choose Active above and check off one item. It disappears from view as the completion rate goes up.'),
    result:t('새로 고침 후에도 남는 기록', 'What survives a refresh?'),
    detail:t('TaskFlow는 목록을 수정할 때마다 브라우저의 localStorage에 저장합니다. 저장이 차단되면 탭을 닫을 때 변경 사항이 사라진다고 안내합니다. 별도로 만든 Express API는 PostgreSQL의 할 일을 조회할 수 있지만 브라우저 목록과 동기화하지 않습니다. 이 포트폴리오에서는 예시를 닫으면 변경 사항이 사라집니다.', 'In TaskFlow, I save each change to localStorage and warn the user if the browser blocks storage. I also built a separate Express API that reads tasks from PostgreSQL. It runs independently of the browser list. This portfolio demo clears your changes when you leave it.')
  }
}

function tasksArt(){
  return `<div class="drawing" style="--tone:#c5ed83"><svg viewBox="0 0 640 400" fill="none" stroke="currentColor" aria-hidden="true">
    <defs><pattern id="tf-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M0 3h6M3 0v6"/></pattern></defs>
    <rect width="640" height="400" fill="url(#tf-grid)" opacity=".19"/>
    <g stroke-width="2" stroke-linecap="round">
      <path d="M112 76h29m-29 0v29m416-29h-29m29 0v29M112 324h29m-29 0v-29m416 29h-29m29 0v-29" opacity=".6"/>
      <g transform="translate(295 203) rotate(-13) skewX(9)">
        ${[2,1,0].map(i=>`<rect x="${-132-i*13}" y="${-133+i*16}" width="264" height="252" rx="18" fill="#11180f" opacity="${1-i*.19}"/>`).join('')}
        <path d="M-99 -91h75" stroke-width="8" stroke="#fff"/>
        <path d="M-100 -68h194" opacity=".4" stroke-dasharray="3 5"/>
        ${[-29,19,67].map((y,i)=>`<g transform="translate(-92 ${y})"><rect x="-12" y="-12" width="24" height="24" rx="6" fill="${i<2?'currentColor':'none'}"/>
        ${i<2?'<path d="M-6 0l4 5 9-11" stroke-width="3" stroke="#0a1107"/>':''}
        <path d="M34 0h${[96,124,68][i]}" stroke-width="6" opacity="${i<2 ? 0.6 : 1}"/></g>`).join('')}
      </g>
      <g transform="translate(433 246)">
        <circle r="79" fill="#0b1109"/><circle r="71" stroke-width="5" stroke-dasharray="1 7" opacity=".6"/>
        <circle r="58" stroke-width="8" opacity=".2"/><circle r="58" stroke-width="8" pathLength="100" stroke-dasharray="67 100" transform="rotate(-90)"/>
        <path d="M-26 1l17 17 36-39" stroke-width="7" stroke="white" stroke-linejoin="round"/>
      </g>
    </g></svg></div>`
}

function tasksDemo(t){
  return `<section class="campus-demo tf-demo">
    <div class="cd-top"><small>/ ${t('부산 워크숍 · 예시','Busan workshop · Demo')}</small>
    <button class="cd-reset" type="button">${t('초기화','Reset')}</button></div>
    <div class="tf-body">
      <div class="cd-scene">
        <div class="tf-meter" aria-hidden="true">
          <svg viewBox="0 0 200 200" fill="none" stroke="currentColor">
            <circle cx="100" cy="100" r="94" pathLength="100" stroke-dasharray=".24 1.01" stroke-width="5" opacity=".52"/>
            <g stroke-width="6"><circle cx="100" cy="100" r="82" opacity=".13"/>
            <circle class="tf-arc" cx="100" cy="100" r="82" pathLength="100" stroke-dasharray="100" stroke-linecap="round" transform="rotate(-90 100 100)"/></g>
          </svg>
          <div><b></b><span>${t('진행률','Progress')}</span></div>
        </div>
        <output aria-live="polite"></output>
      </div>
      <div class="cd-panel">
        <h3>${t('워크숍 준비','Workshop prep')}</h3>
        <form class="tf-add" autocomplete="off"><input type="text" maxlength="240" aria-label="${t('새 할 일','New task')}" placeholder="${t('할 일 입력','Add a task')}"><button type="submit">${t('추가','Add')}</button></form>
        <div class="tf-filters" role="group" aria-label="${t('상태별 보기','Show tasks by status')}">
          ${[t('전체','All'),t('진행 중','Active'),t('완료','Done')].map((s,i)=>`<button type="button" data-filter="${i}">${s}</button>`).join('')}
        </div>
        <ul aria-label="${t('워크숍 준비 목록','Workshop checklist')}"></ul>
        <p class="tf-note">${t('예시를 닫으면 변경 사항이 사라집니다.','Changes last until you leave this demo.')}</p>
      </div>
    </div>
  </section>`
}

function mountTasksDemo(root,t){
  const demo=root.querySelector('.tf-demo')
  const list=demo.querySelector('ul'), addForm=demo.querySelector('.tf-add'), input=addForm.querySelector('input')
  const filters=[...demo.querySelectorAll('[data-filter]')]
  const samples=[
    t('동아리방 예약','Reserve the club room'),
    t('예제 코드 공유','Share starter code'),
    t('출석 QR 코드 테스트','Test the check-in QR code'),
    t('프로젝터 연결','Connect the projector')
  ]
  let tasks,filter
  function reset(){
    tasks=samples.map((text,i)=>({text,done:i<2}))
    filter=0
    input.value=''
    input.setCustomValidity('')
    render()
  }
  function validate(field){
    const value=field.value.trim()
    if(!value){
      field.setCustomValidity(t('할 일을 입력해 주세요.','Enter a task.'))
      field.reportValidity()
    }
    return value
  }
  function refocus(i){
    const options=list.querySelectorAll('[type=checkbox]')
    ;(options[Math.min(i,options.length-1)]||filters[filter]).focus({preventScroll:true})
  }
  function render(){
    const done=tasks.filter(task=>task.done).length
    const pct=tasks.length?Math.round(done*100/tasks.length):0
    demo.querySelector('.tf-meter b').textContent=pct+'%'
    const arc=demo.querySelector('.tf-arc')
    arc.style.strokeDashoffset=100-pct
    arc.style.opacity=pct?1:0
    demo.querySelector('output').textContent=t(`${tasks.length}개 중 ${done}개 완료`, `${done} of ${tasks.length} done`)
    filters.forEach((button,i)=>button.setAttribute('aria-pressed',i===filter))
    const visible=tasks.filter(task=>filter===0||task.done===(filter===2))
    list.replaceChildren()
    if(!visible.length){
      const empty=document.createElement('li')
      empty.className='tf-empty'
      empty.textContent=!tasks.length?t('새 할 일을 추가해 보세요.','Add a task to get started.'):filter===1?t('모두 완료했습니다.','All tasks complete.'):t('아직 완료한 일이 없습니다.','No completed tasks yet.')
      list.append(empty)
    }
    visible.forEach((task,i)=>{
      const row=document.createElement('li')
      row.innerHTML=`<label><input type="checkbox"><span></span></label>
        <button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-5L17 3l4 4L9 19zM14 6l4 4"/></svg></button>
        <button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M9 6V3h6v3m-9 0 1 15h10l1-15m-8 4v7m4-7v7"/></svg></button>`
      const check=row.querySelector('input')
      check.checked=task.done
      row.querySelector('span').textContent=task.text
      check.onchange=()=>{
        task.done=check.checked
        render()
        refocus(i)
      }
      const [edit,erase]=row.querySelectorAll('button')
      edit.setAttribute('aria-label',t('수정','Edit')+' · '+task.text)
      erase.setAttribute('aria-label',t('삭제','Delete')+' · '+task.text)
      function action(isEdit){
        row.innerHTML=`<form autocomplete="off">${isEdit?`<input type="text" maxlength="240" aria-label="${t('할 일 수정','Edit task')}">`:'<span></span>'}
          <button type="submit">${isEdit?t('저장','Save'):t('삭제','Delete')}</button>
          <button type="button">${t('취소','Cancel')}</button></form>`
        const form=row.querySelector('form')
        const cancel=form.querySelector('[type=button]')
        const field=form.querySelector('input')
        if(isEdit){
          field.value=task.text
          field.oninput=()=>field.setCustomValidity('')
          field.focus()
          field.select()
        }else{
          form.querySelector('span').textContent=t(`‘${task.text}’ 삭제할까요?`,`Delete “${task.text}”?`)
          cancel.focus()
        }
        cancel.onclick=()=>{render();refocus(i)}
        form.onkeydown=e=>{if(e.key==='Escape'&&!e.isComposing)cancel.click()}
        form.onsubmit=e=>{
          e.preventDefault()
          if(isEdit){
            const text=validate(field)
            if(!text)return
            task.text=text
          }else tasks.splice(tasks.indexOf(task),1)
          render()
          refocus(i)
        }
      }
      edit.onclick=()=>action(true)
      erase.onclick=()=>action(false)
      list.append(row)
    })
  }
  demo.querySelector('.cd-reset').onclick=reset
  filters.forEach((b,i)=>b.onclick=()=>{filter=i;render()})
  input.oninput=()=>input.setCustomValidity('')
  addForm.onsubmit=e=>{
    e.preventDefault()
    const text=validate(input)
    if(!text)return
    tasks.unshift({text,done:false})
    if(filter===2)filter=0
    input.value=''
    render()
    list.scrollTop=0
    input.focus({preventScroll:true})
  }
  reset()
}
