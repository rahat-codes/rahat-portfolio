// Visual and interaction for the scanner use invented examples with no personal details.
function receiptArt(){
  return `<div class="drawing" style="--tone:#ffa1b8"><svg viewBox="0 0 640 400" fill="none" stroke="currentColor" aria-hidden="true">
  <defs><pattern id="rt-grid" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="currentColor"/></pattern></defs>
  <rect width="640" height="400" fill="url(#rt-grid)" opacity=".25"/>
  <g stroke-width="2"><path d="M140 95V65H175M465 65H500V95M140 305V335H175M465 335H500V305"/>
  <g transform="rotate(12 320 200)"><path d="M222 52H418V341l-14 -8 -14 8 -14 -8 -14 8 -14 -8 -14 8 -14 -8 -14 8 -14 -8 -14 8 -14 -8 -14 8 -14 -8 -14 8Z" fill="#1e131d"/>
  <path d="M280 84h80M247 132H302M356 132H395M247 156H320M356 156H395M247 180H293M356 180H395" stroke-width="6"/>
  <path d="M247 108H395M247 213H395" stroke-dasharray="6 6"/><path d="M247 236h55M338 236h57" stroke="white" stroke-width="8"/>
  <path d="M247 287H395" stroke-dasharray="2 4 1 4 7 5 4 4 2 2" stroke-width="34"/></g>
  <path d="M128 201H512" stroke-width="18" opacity=".2"/><path d="M128 201H512" stroke="white"/></g></svg></div>`
}
function receiptDemo(t){
  return `<section class="campus-demo receipts">
    <div class="cd-top"><small>/ ${t('영수증 읽기 · 예시 텍스트','Receipt parsing · sample text')}</small>
    <div class="cd-actions"><button data-ticket="ko">한국어</button><button data-ticket="en">English</button></div></div>
    <div class="cd-body">
      <div class="cd-scene"><div class="ticket"></div></div>
      <div class="cd-panel">
        <h3>${t('지출 내역에 어떤 금액을 저장할까요?', 'Which amount belongs in the ledger?')}</h3>
        <p>${t('영수증에서 한 줄을 선택하고 추출 규칙과 비교해 보세요.', 'Choose a line on the receipt to see how the app would interpret it.')}</p>
        <div class="cd-route" role="status"></div>
      </div>
    </div></section>`
}
function mountReceiptDemo(root,t){
  const ticket=root.querySelector('.ticket'), answer=root.querySelector('[role=status]')
  const sets={
    ko:['구내식당','소계','부가세','결제금액','받은금액','거스름돈'],
    en:['Campus café','SUBTOTAL','TAX','TOTAL','CASH','CHANGE']
  }
  const explain=[
    t('소계에 세금을 더해야 합니다.', 'Subtotal leaves out the tax.'),
    t('세금은 결제금액의 일부입니다.', 'Tax is only part of the cost.'),
    t('맞습니다. 결제금액 또는 Total을 우선 선택합니다.', 'Correct. The parser prioritizes 결제금액 or Total.'),
    t('고객이 낸 현금에는 거스름돈이 포함됩니다.', 'Cash tendered includes the change returned.'),
    t('손님이 돌려받은 금액입니다.', 'Change goes back to the customer.')
  ]
  function show(lang){
    const [store,...labels]=sets[lang]
    root.querySelectorAll('[data-ticket]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ticket===lang))
    answer.textContent=t('선택한 항목이 여기에 표시됩니다.', 'Tap a line to check your choice.')
    const amounts=lang==='ko'?['₩5,909','₩591','₩6,500','₩10,000','₩3,500']:['$6.00','$0.50','$6.50','$10.00','$3.50']
    ticket.setAttribute('lang',lang)
    ticket.innerHTML=`<b>${store}</b>${labels.map((label,i)=>`<button aria-pressed="false"><span>${label}</span><span>${amounts[i]}</span></button>`).join('')}`
    const rows=ticket.querySelectorAll('button')
    rows.forEach((row,i)=>row.onclick=()=>{
      rows.forEach(b=>b.setAttribute('aria-pressed',row===b))
      row.dataset.correct=String(i===2)
      answer.textContent=amounts[i]+' · '+explain[i]
    })
  }
  root.querySelectorAll('[data-ticket]').forEach(btn=>btn.onclick=()=>show(btn.dataset.ticket))
  show(t('ko','en'))
}
