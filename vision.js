// Local snapshot of the two saved CIFAR-10 runs in rahat-codes/Machine-Vision-Project.
(() => {
  // history_model_{a,b}.json. Validation accuracy is in %, loss to four decimals.
  const runs = [
    {accuracy:[42.78,41.54,48.12,58.62,61.6,61.46,64.76,66.18,69.78,69.3,71.96,69.92,75.4,71.9,73.68,73.74,75.84,77.28,79.72,81.54,80.54,80.26,79.94,80.14,82.36,82.36,82.46,83.84,82.84,84.32,83.72,83.86,83.86,83.96,84.38,84.66,84.34,85.12,84.68,85.32,84.54,85.16,85.74,85.24,85.72,85.56,85.26,85.2,85.56,85.48,85.62,84.98,85.46,85.46,84.98,85.16,85.52,85.68,85.2,85.3],
     loss:[1.5672,1.7971,1.4063,1.1095,1.1124,1.1327,0.9908,0.9842,0.8792,0.9441,0.8024,0.9783,0.7063,0.8443,0.8203,0.8205,0.7901,0.6712,0.5919,0.5345,0.5816,0.5719,0.5982,0.6175,0.5232,0.5224,0.5272,0.4815,0.5143,0.4776,0.4822,0.482,0.4866,0.4818,0.4676,0.4608,0.4748,0.4471,0.4537,0.4542,0.4648,0.4485,0.4309,0.4483,0.4355,0.4393,0.4393,0.4412,0.434,0.4367,0.4308,0.4431,0.4308,0.4313,0.4417,0.4443,0.4365,0.4342,0.439,0.4366]},
    {accuracy:[47.28,29.9,58.22,51.52,55.58,67.2,72.86,73.44,73.04,79.24,74.02,78.38,75.22,79.26,82.7,83.76,81.84,82.5,82.76,83.3,84.44,85.1,86.18,87.12,84.44,85.68,85.54,84.9,86.46,87.04,86.44,86.82,87.1,86.8,87.44,87.38,87.24,87.06,86.94,87.12,87.48,87.82,87.84,87.7,87.5,87.82,87.48,87.88,87.92,87.96,87.8,87.78,88.04,87.8,87.76,87.88,87.64,87.76],
     loss:[1.4177,2.8554,1.2574,1.6503,1.6304,1.0275,0.805,0.7847,0.831,0.5934,0.8702,0.6927,0.8056,0.6237,0.5439,0.4831,0.5611,0.5537,0.5401,0.5052,0.4872,0.4553,0.4201,0.3915,0.4683,0.4465,0.4651,0.4719,0.4169,0.3934,0.4187,0.4009,0.3818,0.3967,0.3768,0.3761,0.3828,0.3844,0.3878,0.3998,0.3734,0.3771,0.3719,0.3754,0.3841,0.372,0.3812,0.3692,0.3708,0.3741,0.3706,0.3728,0.3707,0.3735,0.3749,0.3747,0.3729,0.3713]}
  ]

  window.visionWork = (t,github) => {
    const url = github + '/Machine-Vision-Project'
    return {
      title:t('머신 비전 · CIFAR-10','Machine Vision · CIFAR-10'),
      short:t('CNN 비교','CNNs'),
      url,
      stack:'Python · TensorFlow · Keras 3 · CIFAR-10',
      category:t('컴퓨터 비전 · 팀 프로젝트','Machine vision · Team project'),
      summary:t('같은 32 × 32 이미지로 두 CNN을 학습하고 분류 정확도와 학습 시간을 비교했습니다.','Our team trained two CNNs from scratch on the same 32 × 32 images and compared accuracy against training time.'),
      question:t('잔차 연결을 쓴 모델은 몇 장을 더 맞혔을까요?', 'How many more images did the residual network get right?'),
      decision:t('VGG 방식의 모델과 지름길 연결을 쓴 잔차 모델을 비교했습니다. 두 모델 모두 같은 학습 이미지 45,000장과 검증 이미지 5,000장을 사용했습니다. 데이터 증강 방식과 시드를 동일하게 두고 검증 정확도가 가장 높은 시점의 모델을 각각 저장했습니다.', 'We compared a VGG-style network with a residual CNN that uses shortcuts between layers. We kept the same 45,000 training images, 5,000 validation images, augmentation settings and seed. For each model we saved the checkpoint with the highest validation accuracy.'),
      result:t('테스트 이미지 10,000장 중 339장을 더 맞혔습니다.', '339 more correct answers on 10,000 test images.'),
      detail:t('테스트 정확도는 VGG 방식이 84.25%, 잔차 모델이 87.64%였습니다. 실험 장비에서 한 에포크당 평균 학습 시간은 각각 51.7초와 179.0초였습니다. 모델별로 한 번씩 학습했으므로 다른 시드에서도 같은 차이가 날지는 추가 실험이 필요합니다.', 'The plain CNN scored 84.25% on the test set and the residual model scored 87.64%. An epoch took 51.7 seconds on average for the plain CNN and 179.0 seconds for the residual model on our hardware. We ran each model once, so we still need more seeds to see how consistent the gap is.'),
      other:url+'/blob/main/test_results.json',
      more:t('테스트 결과 원본','View the test results')
    }
  }

  window.visionArt = () => {
    const pixels = [
      '110000000000011','111000000000111','111100000001111','111111111111111',
      '111111111111111','111111111111111','110011111110011','110011111110011',
      '111111111111111','111111000111111','011111101111110','001110111011100','000111111111000'
    ].map((row,i)=>Array.from(row,(v,j)=>v==='1'?`<rect x="${j*14}" y="${i*14}" width="11" height="11" rx="2"/>`:'').join('')).join('')
    return `<div class="drawing" style="--tone:#7ae1ff">
      <svg viewBox="0 0 640 400" aria-hidden="true" stroke="currentColor" fill="none">
        <defs>
          <pattern id="mv-dot" width="17" height="17" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="currentColor"/></pattern>
          <linearGradient id="mv-cyan" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#46ceff"/></linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#mv-dot)" opacity=".23"/>
        <g stroke-width="2">
          <path d="M104 108V68H144M338 68H378V108M104 292V332H144M338 332H378V292"/>
          <path d="M85 200H396M241 52V348" opacity=".45" stroke-dasharray="5 7"/>
          <g fill="url(#mv-cyan)" stroke="none" transform="translate(138 111)">${pixels}</g>
          <path d="M378 200H420V105H528M420 200V295H528M420 295V245H528V295" stroke-width="3"/>
          <g fill="#0c1b25">
            <rect x="459" y="89" width="25" height="32" rx="4"/><rect x="459" y="279" width="25" height="32" rx="4"/>
            <circle cx="378" cy="200" r="8" fill="#fff"/><circle cx="528" cy="105" r="14"/><circle cx="528" cy="295" r="14"/>
            <path d="M521 295h14m-7-7v14M522 105h12"/>
          </g>
        </g>
      </svg></div>`
  }

  window.visionDemo = t => {
    const legend = (key,name) => `<div class="mv-${key}"><dt>${name}</dt><dd></dd></div>`
    return `<section class="mv-demo">
      <div class="mv-top">
        <div><small>CIFAR-10 &nbsp; / &nbsp; ${t('검증 데이터','Validation set')}</small>
        <h3>${t('에포크별 모델 비교','Compare each epoch')}</h3></div>
        <div class="mv-choices" role="group" aria-label="${t('검증 지표','Validation metric')}">
          <button type="button" data-metric="accuracy" aria-pressed="true">${t('정확도','Accuracy')}</button>
          <button type="button" data-metric="loss" aria-pressed="false">${t('손실','Loss')}</button>
        </div>
      </div>
      <dl class="mv-results" aria-live="polite" aria-atomic="true">
        ${legend('a',t('VGG 방식','VGG-style'))}${legend('b',t('잔차 모델','Residual'))}
        <div><dt>${t('에포크','Epoch')}</dt><dd data-epoch></dd></div>
      </dl>
      <div class="mv-chart">
        <div class="mv-scale" aria-hidden="true"></div>
        <div class="mv-series" aria-hidden="true"></div>
        <div class="mv-range"><input type="range" min="1" max="60" value="53" aria-label="${t('에포크','Epoch')}"></div>
        <div class="mv-ticks" aria-hidden="true"><span>1</span><span>20</span><span>40</span><span>60</span></div>
      </div>
      <p class="mv-note">${t('슬라이더를 움직여 검증 결과를 비교하세요. VGG 방식은 43번째, 잔차 모델은 53번째 에포크에서 검증 정확도가 가장 높았습니다. 잔차 모델의 학습은 58번째에 끝났습니다.', 'Drag the slider to compare validation results. Accuracy peaked at epoch 43 for the plain CNN and 53 for the residual CNN. The residual run ended at epoch 58.')}</p>
    </section>`
  }

  window.mountVisionDemo = (root,t) => {
    const slider = root.querySelector('.mv-range input')
    const buttons = root.querySelectorAll('[data-metric]')
    const scale = root.querySelector('.mv-scale')
    const plot = root.querySelector('.mv-series')
    const scores = root.querySelectorAll('.mv-results dd')
    let metric
    const xx = i => 100*i/59
    const yy = value => metric==='accuracy' ? 100*(90-value)/70 : 100*(3-value)/3
    function select(epoch){
      const i = epoch-1
      const x = xx(i)+'%'
      plot.style.setProperty('--mv-x',x)
      scores[2].textContent = epoch + ' / 60'
      runs.forEach((run,k) => {
        const v = run[metric][i]
        const marker = plot.querySelectorAll('i')[k]
        marker.hidden = v===undefined
        if (v!==undefined) marker.style.top = yy(v)+'%'
        scores[k].textContent = v===undefined ? t('종료','Ended') :
          metric==='accuracy' ? v.toFixed(2)+'%' : v.toFixed(4)
      })
    }
    function draw(key){
      metric = key
      buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.metric===key))
      const ticks = metric==='accuracy' ? [90,70,50,30,20] : [3,2,1,0]
      scale.innerHTML = ticks.map(v=>`<span style="top:${yy(v)}%">${v}${key==='accuracy'?'%':''}</span>`).join('')
      plot.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
        ${ticks.map(v=>`<path d="M0 ${yy(v)}H100" stroke="#29343e" vector-effect="non-scaling-stroke"/>`).join('')}
        ${runs.map((run,k)=>`<polyline class="mv-${k?'b':'a'}" vector-effect="non-scaling-stroke" stroke="currentColor" stroke-linejoin="round" stroke-width="2.2" points="${run[metric].map((v,i)=>xx(i)+','+yy(v)).join(' ')}"/>`).join('')}
      </svg><i class="mv-a"></i><i class="mv-b"></i>`
      select(slider.valueAsNumber)
    }
    buttons.forEach(b=>b.onclick=()=>draw(b.dataset.metric))
    slider.oninput=()=>select(slider.valueAsNumber)
    plot.onclick=e=>{
      const box = plot.getBoundingClientRect()
      slider.value = 1 + Math.round(59*(e.clientX-box.left)/box.width)
      select(slider.valueAsNumber)
    }
    draw('accuracy')
  }
})()
