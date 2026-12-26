// Local, deterministic diagrams. No photos, model weights, or sensor data leave the page.
(() => {
  const repeat = (count, draw) => Array.from({length:count}, (_, i) => draw(i)).join('')
  const metric = (name, key) => `<div><dt>${name}</dt><dd data-value="${key}"></dd></div>`

  // VGG16 without the ImageNet head has five stride-2 max-pooling operations.
  // The diagram is schematic. The shape and parameter counts are exact.
  function featureMap(size) {
    const edges = Array.from({length:6}, (_, i) => size / 2 ** i)
    const blocks = edges.map((edge,i) => {
      const x = 88+i*108
      const height = Math.round(58 + 136 * Math.sqrt(edge / 320))
      const width = Math.round(height*.55)
      const layers = [1,2,3,4,5,5][i]
      const step = 12 + Math.round(4*edge/320)
      const corners = `M0 0H${width}V${height}H0Z`
      const pixels = repeat(step*step, k => {
        const u = (k%step+.5)/step, v = (Math.floor(k/step)+.5)/step
        const value = Math.abs(Math.sin(5*u+7*v+i) * Math.cos(9*v-4*u+i))
        const radius = width/step * (.09+.37*value)
        return `<circle cx="${(u*width).toFixed(1)}" cy="${(v*height).toFixed(1)}" r="${radius.toFixed(1)}"/>`
      })
      return `<g transform="translate(${x-(width+6*(layers-1))/2} 121) skewY(-21)">
          <g transform="translate(0 ${-height/2+width*.192})">
            ${repeat(layers, j => `<path transform="translate(${6*(layers-j-1)} ${4*(layers-j-1)})" d="${corners}" stroke="currentColor" stroke-width="1.4" fill="#110f21"/>`)}
            <path d="${corners}" fill="url(#exp-plate)"/>
            <g fill="currentColor">${pixels}</g>
          </g>
        </g>
        <text x="${x}" y="273">${edge}²</text>`
    }).join('')
    return `<svg viewBox="0 0 780 295" aria-hidden="true" focusable="false">
      <defs><linearGradient id="exp-plate" x2=".6" y2="1"><stop stop-color="#8664cc" stop-opacity=".55"/><stop offset="1" stop-color="#110f21"/></linearGradient></defs>
      <g stroke="currentColor" fill="none">
        <path d="M34 121H622 M636 121L730 88 M636 121L730 154" stroke-dasharray="3 4"/>
        <path d="M88 132V243M196 132V243M304 132V243M412 132V243M520 132V243M628 132V243" opacity=".3"/>
        <path d="M34 30V16H48M732 16H746V30M34 220V234H48M732 234H746V220" opacity=".65"/>
        <circle cx="730" cy="88" r="10" fill="#281e3d"/><circle cx="730" cy="154" r="10" fill="#281e3d"/>
        <g fill="#fff"><circle cx="730" cy="88" r="3"/><circle cx="730" cy="154" r="3"/></g>
      </g>
      <g fill="currentColor" text-anchor="middle" font-family="monospace" font-size="21">${blocks}</g>
    </svg>`
  }

  function classifier(t) {
    return `<section class="exp-lab exp-model">
      <div class="exp-top"><div><small>VGG16 &nbsp; / &nbsp; ${t('구조 탐색','Architecture')}</small>
        <h3>${t('입력 이미지의 크기를 바꿔 보세요','Change the input resolution')}</h3></div>
        <div class="exp-choices" role="group" aria-label="${t('이미지 크기 (픽셀)','Image size in pixels')}">
          ${[128,224,320].map(n=>`<button type="button" data-size="${n}" aria-pressed="${n===224}">${n} px</button>`).join('')}
        </div>
      </div>
      <div class="exp-visual" aria-hidden="true"></div>
      <dl class="exp-results" aria-live="polite" aria-atomic="true">
        ${metric(t('최종 특성 맵','Feature map'),'shape')}
        ${metric(t('펼친 특성 수','Flattened values'),'flatten')}
        ${metric(t('학습 가능한 매개변수','Trainable parameters'),'params')}
      </dl>
      <p class="exp-caption">${t('프로젝트의 기본 입력은 224 × 224 RGB입니다. 다섯 번의 풀링을 거쳐 얻은 특성을 두 출력에 각각 연결하고 편향을 하나씩 더합니다. 다른 크기는 비교용 계산입니다.','The project uses 224 × 224 RGB images. After five pooling steps, each of the two outputs gets one weight per flattened value and one bias. Other sizes are for comparison.')}</p>
    </section>`
  }

  function bindClassifier(root) {
    const sizes = root.querySelectorAll('[data-size]')
    const setSize = size => {
      const side = size/32, units = side*side*512
      sizes.forEach(btn=>btn.setAttribute('aria-pressed', Number(btn.dataset.size)===size))
      root.querySelector('.exp-visual').innerHTML = featureMap(size)
      root.querySelector('[data-value="shape"]').textContent = `${side} × ${side} × 512`
      root.querySelector('[data-value="flatten"]').textContent = units.toLocaleString('en-US')
      root.querySelector('[data-value="params"]').textContent = ((units+1)*2).toLocaleString('en-US')
    }
    sizes.forEach(btn=>btn.addEventListener('click',()=>setSize(Number(btn.dataset.size))))
    setSize(224)
  }

  function deskScene() {
    return `<svg viewBox="0 0 530 380" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6">
      <defs>
        <linearGradient id="exp-wood" x2=".35" y2="1"><stop stop-color="#533b27"/><stop offset="1" stop-color="#221c1a"/></linearGradient>
        <linearGradient id="exp-beam" x2=".25" y2="1"><stop stop-color="#fff3bc"/><stop offset="1" stop-color="#ffb955" stop-opacity=".08"/></linearGradient>
        <pattern width="6" height="6" id="exp-mesh" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#ffbd7e" stroke="none"/></pattern>
      </defs>
      <g opacity=".18" stroke-width="1">${repeat(11,i=>`<path d="M${38+i*26} ${248-i*12}l204 94M${40+i*20} ${248+i*9.2}l260 -120"/>`)}</g>
      <g fill="#191718">
        <path d="M71 202v75l13 6 11-5v-75M84 214v69M451 173v73l-13 6-11-5v-62M438 184v68M225 282v74l13 6 11-5v-75M238 283v79"/>
        <path d="M46 190l188 89 248-116v14L234 293 46 204Z"/>
        <path d="M46 190l248-116 188 89-248 116Z" fill="url(#exp-wood)"/>
        <path d="M234 280v13"/>
      </g>
      <g transform="matrix(1 -.47 1 .47 186 203)">
        <rect width="161" height="87" rx="5" fill="#171517"/>
        ${repeat(4,i=>`<path d="M12 ${12+i*10}h137" stroke-width="5" stroke-dasharray="8 4" opacity=".75"/>`)}
        <rect x="58" y="53" width="49" height="22" rx="2" stroke-width="1"/>
      </g>
      <g transform="matrix(1 -.47 0 1 186 203)">
        <rect x="0" y="-111" width="161" height="111" rx="5" fill="#151519" stroke-width="2"/>
        <rect x="8" y="-103" width="145" height="92" rx="2" fill="#201c1b" stroke-width="1" opacity=".65"/>
        <path d="M20-87h62M20-77h26" opacity=".6"/>
        <g class="exp-screen"><path d="M18 -50H144" opacity=".3"/>
          ${repeat(22,i=>`<path d="M${20+i*5.7} ${-50-Math.round(18*Math.abs(Math.sin(i*.66)*Math.cos(i*.21)))}V${-50+Math.round(18*Math.abs(Math.sin(i*.66)*Math.cos(i*.21)))}" stroke-width="3" opacity="${.65+.3*Math.sin(i)}"/>`)}
        </g>
      </g>
      <g fill="#191718">
        <ellipse cx="117" cy="177" rx="29" ry="13"/>
        <path d="M112 175L81 99l70-60" stroke-width="7"/>
        <circle cx="81" cy="99" r="8"/><circle cx="81" cy="99" r="3" fill="currentColor"/>
        <path d="M140 64l7-35 13-6 35 17Z"/>
        <path d="M141 64l54-24" stroke-width="6" stroke="#804f33"/>
        <path d="M139 64l58-25" stroke-width="6" stroke="#fff4c7" class="exp-light"/>
        <path d="M118 187l66 32 57-27-66-32Z" fill="#392c20"/>
        <path d="M125 187l55 27 48-22-55-26Z" fill="#f3d7b6" stroke="none" opacity=".62"/>
        <path d="M140 64l56-25 57 147-72 34-75-34Z" fill="url(#exp-beam)" stroke="none" class="exp-light"/>
        <path d="M140 64l56-25 57 147-72 34-75-34Z" fill="url(#exp-mesh)" stroke="none" class="exp-light" fill-opacity=".5"/>
      </g>
      <g fill="#201c1c">
        <path d="M371 143v29a21 10 0 0 0 42 0v-29Z"/>
        <ellipse cx="392" cy="143" rx="21" ry="10"/>
        <ellipse cx="392" cy="143" rx="10" ry="5" class="exp-speaker"/>
        <g class="exp-waves" fill="none" stroke="#fff3cf" stroke-width="3">
          ${repeat(3,i=>`<path d="M${383-i*8} ${125-i*12}q${9+i*8} ${-6-i*6} ${18+i*16} 0"/>`)}
        </g>
      </g>
    </svg>`
  }

  function desk(t) {
    const slider = (label, key, initial) => `<label>
      <span>${label}<span data-value="${key}"></span></span>
      <input type="range" min="0" max="1023" data-read="${key}" value="${initial}" aria-label="${label}">
    </label>`
    return `<section class="exp-lab exp-desk">
      <div class="exp-top"><div><small>${t('센서 시뮬레이션','Sensor simulation')}</small>
        <h3>${t('책상 주변의 환경을 바꿔 보세요','Adjust the study environment')}</h3></div>
        <button type="button" class="exp-motion" role="switch" aria-checked="true">
          ${t('움직임 감지','Motion detected')}<span aria-hidden="true"></span>
        </button>
      </div>
      <div class="exp-desk-body">
        <div class="exp-visual">${deskScene()}</div>
        <div class="exp-sliders">
          ${slider(t('주변 밝기','Ambient light'),'light',264)}
          ${slider(t('소음','Sound level'),'sound',372)}
        </div>
      </div>
      <dl class="exp-results" aria-live="polite" aria-atomic="true">
        ${metric(t('LED 밝기','LED output'),'brightness')}
        ${metric(t('부저','Buzzer'),'alert')}
        ${metric(t('상태','Status'),'state')}
      </dl>
      <p class="exp-caption">${t('센서 값의 범위는 0~1,023입니다. 움직임이 감지되면 주변이 어두울수록 LED가 밝아집니다. 소음이 600을 넘으면 부저 표시가 켜집니다.','Both sensors read from 0 to 1,023. With motion detected, less ambient light means a brighter LED. Raise sound above 600 to see the buzzer alert.')}</p>
    </section>`
  }

  function bindDesk(root,t) {
    const motion = root.querySelector('.exp-motion')
    const sound = root.querySelector('[data-read="sound"]')
    const light = root.querySelector('[data-read="light"]')
    const scene = root.querySelector('.exp-visual')
    const write = (key,value) => { root.querySelector(`[data-value="${key}"]`).textContent = value }
    const update = () => {
      const present = motion.getAttribute('aria-checked')==='true'
      const noisy = present && Number(sound.value)>600
      // Mirror Arduino's map(light, 0, 1023, 255, 0), with integer division.
      const pwm = present ? 255 - Math.trunc(Number(light.value)*255/1023) : 0
      scene.style.setProperty('--exp-level',pwm/255)
      scene.classList.toggle('exp-alert',noisy)
      scene.classList.toggle('exp-standby',!present)
      write('light',light.value)
      write('sound',sound.value)
      write('brightness',pwm+' / 255')
      write('alert',noisy?t('켜짐','On'):t('꺼짐','Off'))
      write('state',!present?t('대기','Standby'):noisy?t('소음 경보','Noise alert'):Number(light.value)<400?t('어두움','Low light'):t('양호','Comfortable'))
    }
    motion.addEventListener('click',()=>{
      motion.setAttribute('aria-checked',motion.getAttribute('aria-checked')!=='true')
      update()
    })
    sound.addEventListener('input',update)
    light.addEventListener('input',update)
    update()
  }

  window.experimentDemo = (i,t) => i===2 ? classifier(t) : desk(t)
  window.mountExperimentDemo = (root,i,t) => i===2 ? bindClassifier(root) : bindDesk(root,t)
})()
