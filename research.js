// Counts and selected paired tests from STATISTICAL_AUDIT.md in the linked repository.
// The chart always shows aggregate counts. Dots have no model-specific identity.
function researchPage(t,name,uni,society,github){
  const repo=github+'/automotive-classification-reproducible-project'
  return `<article class="inner paper">
    <div class="heading">
      <small>${t('머신러닝 연구 · 우수논문상','ML research · Outstanding Paper Award')} &nbsp; / &nbsp; 2026.10.30</small>
      <h1>${t('정확도 97%를 믿어도 될까요','Can we trust 97% accuracy')}<em>?</em></h1>
    </div>
    <div class="study-lead">
      <p>${t('자동차 제원으로 차종을 예측하는 실험에서 단순한 분류기가 한 번의 데이터 분할로 약 97%의 정확도를 기록했습니다. 공동 저자인 조준모 교수님과 저는 데이터를 다시 나눠도 같은 모델이 1위를 유지하는지 확인했습니다.', 'A simple classifier predicted vehicle types with about 97% accuracy on one train/test split. My co-author and I wanted to know whether the same model would still win if we shuffled the data.')}</p>
    </div>
    <section class="split">
      <small>01 &nbsp; / &nbsp; ${t('재실험','Repeating the experiment')}</small>
      <div><h2>${t('한 번의 분할에서 50번의 평가로','From one split to 50 evaluations')}</h2>
      <p>${t('첫 실험에는 무작위 시드를 고정하지 않았고 특징의 단위도 달랐습니다. 사용하지 않는 열의 결측값 때문에 제외됐던 36건을 복원해 총 153건을 확보했습니다. 데이터를 다섯 묶음으로 나누고 이를 열 번 반복했습니다. 매번 훈련 데이터 안에서만 스케일링과 모델 튜닝을 진행했습니다.', 'Our original split had no fixed random seed, and the features used different scales. We recovered 36 records dropped because of missing values in unused columns, bringing the dataset to 153. We ran five-fold cross-validation ten times, fitting scalers and tuning each model only on its training data.')}</p>
      <p>${t('각 차종이 결과에 같은 비중으로 반영되도록 균형 정확도를 비교했습니다. 별도의 차량 윤곽 데이터로도 결과를 확인했습니다.', 'We compared balanced accuracy so that each vehicle class counted equally. Then we repeated the comparison on an independent dataset of vehicle silhouettes.')}</p></div>
    </section>
    <section class="split audit">
      <small>02 &nbsp; / &nbsp; ${t('통계 검정','Statistical audit')}</small>
      <div><h2>${t('보정 후 달라진 결론은 몇 개일까요?', 'How many conclusions changed?')}</h2>
      <p>${t('반복 평가에서는 같은 자동차가 여러 훈련 세트에 포함됩니다. 이런 중복을 고려하면 성능 차이가 통계적으로 유의하다고 보기 어려운 경우가 생깁니다. 아래에서 두 데이터셋의 결과를 비교해 보세요.', 'The same car appears in multiple training sets. Treating those tests as independent made some differences look more convincing than they were. Switch datasets to see how many comparisons lost statistical significance after correction.')}</p>
      <div class="audit-figure">
        <div class="filters" role="group" aria-label="${t('데이터셋 선택','Dataset')}">
          <button data-audit="0">${t('자동차 제원','Car specifications')}</button>
          <button data-audit="1">${t('차량 윤곽','Vehicle silhouettes')}</button>
        </div>
        <div class="audit-chart"><div><output></output><small class="audit-count"></small></div>
        <div aria-hidden="true" class="audit-dots">${'<i></i>'.repeat(28)}</div></div>
        <p class="audit-caption" aria-live="polite"></p>
      </div>
      <details class="p-values"><summary>${t('자동차 제원 데이터의 검정 결과 보기','Inspect the tests on car specifications')}</summary>
      <p>${t('직접 구현한 L1 최근접 중심 분류기를 기준으로 한 균형 정확도 비교입니다. 두 검정 모두 Holm 보정을 적용했습니다.', 'Each row compares balanced accuracy against our L1 nearest-centroid classifier. Both columns show Holm-adjusted p-values.')}</p>
      <table>
        <thead><tr><th>${t('비교 모델','Model')}</th><th>Wilcoxon</th><th>${t('보정 t 검정','Corrected t-test')}</th></tr></thead>
        <tbody>${[['SVM','0.011'],['k-NN','0.314'],[t('결정 트리','Decision tree'),'1.000'],[t('가중 중심','Weighted centroid'),'1.000']].map(([m,v])=>`<tr><th scope="row">${m}</th><td>&lt;0.001</td><td>${v}</td></tr>`).join('')}</tbody>
      </table>
      <p>${t('유의수준 0.05에서 Nadeau–Bengio 보정 후 위 네 비교 중 SVM만 유의했습니다. 보정은 검정 결과에 영향을 주었고 모델의 평균 점수는 그대로였습니다.', 'At the 0.05 threshold, only SVM remained significant among these four comparisons after the Nadeau–Bengio correction. The mean model scores stayed the same.')}</p></details>
      </div>
    </section>
    <section class="split"><small>03 &nbsp; / &nbsp; ${t('결과','Findings')}</small>
    <div><h2>${t('두 데이터셋에서 앞선 SVM','SVM held up across both datasets')}</h2>
    <p>${t('L1 분류기가 가장 우수하다는 초기 결론은 유지되지 않았습니다. 두 데이터셋에서 SVM의 균형 정확도가 중심 기반 방법보다 유의하게 높았습니다. k-NN과 결정 트리도 외부 데이터셋에서는 유의한 차이를 보였습니다. 이제 저는 모델을 평가할 때 어떤 조건에서 그 순위가 바뀌는지 먼저 살펴봅니다.', 'Our initial winner did not hold its lead. SVM outperformed the centroid methods on both datasets. The advantages of k-NN and decision trees were statistically clear only on the larger external dataset. Now, when I see a model ranking, my first question is what would change it.')}</p>
    </div></section>
    <section class="split citation"><small>${t('논문 및 자료','Paper & materials')}<br>2026-58</small>
      <div><h3>${t('단일 분할의 착시: 자동차 차종 예측을 위한 분류기 순위의 교차 데이터셋 재평가','Single-Split Illusions: A Rigorous, Cross-Dataset Re-Evaluation of Classifier Ranking for Automotive Vehicle-Type Prediction')}</h3>
      <p>${name} · ${t('조준모','Jun-Mo Jo')} / ${uni}<br>${society} · ${t('2026년 가을철종합학술대회','2026 Fall Conference')}</p>
      <div class="text-links"><a target="_blank" rel="noopener" href="award-2026-58.pdf">${t('우수논문상 상장','Award certificate')} (PDF) ${arrow}</a>
        <a href="${repo}/blob/main/STATISTICAL_AUDIT.md">${t('통계 검토 보고서','Statistical audit')} ${arrow}</a><a href="${repo}">${t('연구 코드','Research code')} ${arrow}</a>
        <a href="${repo}/blob/main/RESEARCH_QUESTIONS.md">${t('연구 질문','Research questions')} ${arrow}</a></div>
      </div>
    </section>
  </article>`
}

function selectAudit(main,external,t){
  const f=main.querySelector('.audit-figure')
  const count=external?2:14
  f.querySelectorAll('[data-audit]').forEach(btn=>btn.setAttribute('aria-pressed',Number(btn.dataset.audit)===external))
  f.querySelector('output').innerHTML=`${count}<span> / 28</span>`
  f.querySelector('.audit-count').textContent=external?t('813건 · 25회 평가','813 samples · 25 folds'):t('153건 · 50회 평가','153 samples · 50 folds')
  f.querySelectorAll('i').forEach((el,n)=>el.classList.toggle('changed',n<count))
  f.querySelector('.audit-caption').textContent=external?
    t('28개 비교 중 2개에서 유의성이 사라졌습니다. 파란 점 하나는 결론이 달라진 비교 한 건을 나타냅니다.', '2 of 28 comparisons lost significance on the UCI silhouettes dataset. Each blue dot marks a changed conclusion.'):
    t('28개 비교 중 14개에서 유의성이 사라졌습니다. 파란 점 하나는 결론이 달라진 비교 한 건을 나타냅니다.', '14 of 28 comparisons lost significance on the smaller dataset. Each blue dot marks a changed conclusion.')
}
