// Original diagrams of the systems described in the résumé.
function illustration(index) {
  const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
  const grid=repeat(21,i=>`<path d="M${i*32} 0v400 M0 ${i*32}h640"/>`)
  const plate=(x,y,w,h,depth)=>`<g transform="translate(${x} ${y})">
    <path d="M0 0l${w} ${w/2}v${depth}l-${w} -${w/2}Z" fill="#0b1524"/>
    <path d="M${w} ${w/2}l${h} -${h/2}v${depth}l-${h} ${h/2}Z" fill="currentColor" fill-opacity=".25"/>
    <path d="M0 0l${w} ${w/2} ${h} -${h/2} -${w} -${w/2}Z" fill="#101825"/>
    <path d="M0 0l${w} ${w/2} ${h} -${h/2} -${w} -${w/2}Z" fill="currentColor" opacity=".13"/></g>`
  const qr=repeat(441,i=>{
    const x=i%21,y=Math.floor(i/21)
    const d=Math.min(...[[3,3],[17,3],[3,17]].map(([u,v])=>Math.max(Math.abs(u-x),Math.abs(v-y))))
    return (d<4?d!==2:d>4&&Math.sin(i*17+x*y)>0)?`<rect x="${x*8}" y="${y*8}" width="8" height="8"/>`:''
  })
  const art=[
    `${plate(96,255,224,224,10)}${plate(96,228,224,224,6)}${plate(96,170,224,224,8)}
    <g transform="matrix(1.1 .55 -1.1 .55 320 78)" fill="currentColor" stroke="none">${qr}</g>
    <path d="M110 182v80m420-80v80M320 286v70" stroke-dasharray="4 5"/>
    <path d="M189 126l234 117" stroke="white" stroke-width="4"/><path d="M189 126l234 117v-64L189 62Z" fill="currentColor" opacity=".24"/>`,
    `${plate(60,204,260,260,12)}
    ${repeat(9,i=>`<path d="M${86+26*i} ${191-13*i}l260 130 M${86+26*i} ${217+13*i}l260 -130" opacity=".27"/>`)}
    ${plate(140,182,70,55,28)}${plate(236,126,72,54,36)}${plate(296,264,55,81,16)}${plate(412,206,52,55,20)}
    <path d="M193 252l82 -41 48 24 76 -38 -61 -31" stroke-width="5"/>
    <circle cx="193" cy="252" r="7" fill="white"/>
    <path d="M338 166Q291 107 291 88a47 47 0 1 1 94 0Q385 107 338 166" fill="currentColor"/>
    <circle cx="338" cy="87" r="17" fill="black"/>`,
    `${repeat(4,i=>`<path d="M104 ${80+i*80}L520 200" opacity=".55"/>`)}
    ${repeat(4,i=>`<g transform="translate(${100+i*112} ${88+i*23}) skewY(-24) scale(${1-i*.13})">
    <rect width="100" height="248" fill="#10141c"/>
    ${repeat(128,k=>`<circle cx="${9+k%8*11.6}" cy="${11+Math.floor(k/8)*15}" r="${1+3*Math.abs(Math.sin(k*.21+i))}" fill="currentColor" opacity="${.55+Math.sin(k*.4)*.45}"/>`)}
    </g>`)}
    <circle cx="530" cy="200" r="31" fill="#13151b"/><path d="M515 200l10 10 19 -21" stroke-width="4"/>`,
    `${plate(80,228,282,198,15)}
    <path d="M104 255v60l25 13v-60M357 386v-15M530 235v60l-26 13v-60"/>
    ${plate(188,207,154,84,10)}
    <g transform="matrix(1 .5 0 1 270 49)"><rect width="155" height="111" rx="6" fill="#101620" stroke-width="3"/>
    <path d="M12 62h20l13 -28 15 48 12 -25h22l10 -18 13 32 8 -9h18" stroke-width="3"/>
    <path d="M15 16h36M15 22h18" opacity=".65"/></g>
    ${plate(124,216,38,38,10)}
    <path d="M162 215V91l82 -38" stroke-width="6"/>
    <path d="M193 78l70 -35" stroke="white" stroke-width="10"/>
    <path d="M193 78l70 -35 40 153 -149 54Z" fill="currentColor" opacity=".17"/>
    ${plate(394,254,44,52,14)}
    ${repeat(3,i=>`<ellipse cx="442" cy="${231-i*14}" rx="${11+i*7}" ry="${5+i*3}" opacity="${1-i*.26}"/>`)}`
  ]
  return `<div class="drawing" style="--tone:${['#7cafff','#63e5bf','#c5a1ff','#ffbb75'][index]}">
    <svg viewBox="0 0 640 400" fill="none" stroke="currentColor" aria-hidden="true">
    <g opacity=".09">${grid}</g>
    <path d="M18 30V18h12m580 0h12v12M18 370v12h12m580 0h12v-12" opacity=".6"/>
    <g stroke-linejoin="round">${art[index]}</g>
    </svg></div>`
}
