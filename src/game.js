{
const BRAND = DESIGN.brand;
const TITLE = '곰돌이의 이지 옷장 게임 2.0';
const ADDRESS = '대전시 동구 동산초교로 22번길45, 1층';
const MAP = 'https://map.naver.com/p/entry/place/1518251700?c=14.00,0,0,0,dh&placePath=%2Fhome%3Ffrom%3Dmap%26fromPanelNum%3D1%26additionalHeight%3D76%26timestamp%3D202612191639%26locale%3Dko%26svcName%3Dmap_pcv5';
const ROUNDS = CatchGame.rounds;
const MARKS = { lightning: '번개 손', fast: '빠름', good: '좋아요', close: '아슬아슬', miss: '놓침' };
const STYLES = [
  { id: 'dress', name: '러블리룩', caption: '핑크 터틀넥 니트 코디', taste: 'lovely', category: '원피스', photo: 'pink-knit' },
  { id: 'knit', name: '데일리 니트', caption: '올리브 니트 코디', taste: 'daily', category: '니트', photo: 'olive-knit' },
  { id: 'jeans', name: '트렌디 데님', caption: '블랙 재킷과 와이드 데님', taste: 'trendy', category: '데님', photo: 'black-shearling' },
];
const photo = (name, alt = '', lazy = true) =>
  `<img src="./assets/winter-2026/${name}.webp" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ''}>`;

const paths = {
  hanger: '<path d="M9 7a3 3 0 1 1 5 2.2c-1 .8-2 1.1-2 2.8l8.9 5.3a1 1 0 0 1-.5 1.9H3.6a1 1 0 0 1-.5-1.9L12 12"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back: '<path d="M20 12H5m6-6-6 6 6 6"/>',
  external: '<path d="M7 17 17 7M7 7h10v10"/>',
  pin: '<path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  share: '<path d="M12 16V4m-4 4 4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>',
  retry: '<path d="M5 11a7 7 0 1 1 2 6m-2-5V6m0 6h6"/>',
};
const icon = (name) => `<svg class="izi-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
const sparkle = '<path d="M0-8C1-2 2-1 8 0 2 1 1 2 0 8-1 2-2 1-8 0-2-1-1-2 0-8Z"/>';
const heart = '<path d="M0 8C-28-8-11-22 0-10 11-22 28-8 0 8Z"/>';

const clothes = {
  dress: `<path fill="var(--izi-dress)" stroke="var(--izi-dress-line)" d="M32 24 22 29l-7 17 12 6 4-8 3 15c-3 9-15 27-20 43 16 8 40 8 56 0-5-16-17-34-20-43l3-15 4 8 12-6-7-17-10-5c-4 10-16 10-20 0Z"/>
    <path fill="var(--paper)" stroke="var(--izi-dress-line)" d="M32 24c2 5 5 8 10 8-3 9-14 7-14-4Zm20 0c-2 5-5 8-10 8 3 9 14 7 14-4Z"/>
    <path fill="none" stroke="var(--izi-dress-line)" d="M34 59h16M34 74l-8 24m24-24 8 24M42 72v27"/>
    <path fill="var(--izi-dress-line)" d="M42 60c-15-13-15 7 0 3 15 4 15-16 0-3Z"/>`,
  knit: `<path fill="var(--izi-knit)" stroke="var(--izi-knit-line)" d="M31 25 21 29c-7 4-11 19-18 45l14 5 8-20-1 23h36l-1-23 8 20 14-5c-7-26-11-41-18-45l-10-4c-6 7-16 7-22 0Z"/>
    <path fill="none" stroke="var(--izi-knit-line)" d="M28 27c2 12 26 12 28 0M25 75h34M5 68l14 5m46 0 14-5m-45-29v31m8-29c-8 7 8 10 0 17s4 9 0 13m8-32v31"/>`,
  jeans: `<path fill="var(--izi-jeans)" stroke="var(--izi-jeans-line)" d="M22 25h40c3 23 4 51 7 81l-19 1-8-51-8 51-19-1c3-30 4-58 7-81Z"/>
    <path fill="none" stroke="var(--izi-jeans-line)" d="M21 33h42m-21 1v19l-4 3m-16-11c6 0 10-5 10-11m30 11c-6 0-10-5-10-11M16 99l19 1m14 0 19-1M27 25v9m30-9v9"/>
    <circle cx="42" cy="29" r="1.5" fill="var(--paper)"/>`,
};
const garment = (id, hanging = false) => `${hanging ? '<path d="M42 9V4c8-1 7-9 2-9-4 0-5 2-5 4M42 9 16 26h52Z" fill="none" stroke="var(--izi-wood-line)" stroke-width="2"/>' : ''}<g stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round">${clothes[id]}</g>`;
const teddy = (reaction = '') => `
  <ellipse cx="61" cy="115" rx="43" ry="5" fill="var(--izi-shadow)"/>
  <g stroke="var(--izi-fur-line)" stroke-width="1.5">
    <path fill="var(--izi-fur)" d="M61 58c-17 0-25 9-28 20-18-4-24 12-14 18 5 3 11 0 14-3-3 12 8 21 28 21s31-9 28-21c5 4 11 6 16 2 9-8 0-20-16-17-3-11-11-20-28-20Z"/>
    <ellipse cx="61" cy="94" rx="19" ry="16" fill="var(--izi-muzzle)" stroke="none"/>
    <ellipse cx="35" cy="102" rx="14" ry="12" transform="rotate(-18 35 102)" fill="var(--izi-fur)"/>
    <ellipse cx="87" cy="102" rx="14" ry="12" transform="rotate(18 87 102)" fill="var(--izi-fur)"/>
    <circle cx="31" cy="29" r="15" fill="var(--izi-fur)"/><circle cx="91" cy="29" r="15" fill="var(--izi-fur)"/>
    <circle cx="31" cy="29" r="8" fill="var(--izi-muzzle)" stroke="none"/><circle cx="91" cy="29" r="8" fill="var(--izi-muzzle)" stroke="none"/>
    <path fill="var(--izi-fur)" d="M100 51c0 20-17 29-39 29S22 71 22 51c0-19 17-33 39-33s39 14 39 33Z"/>
  </g>
  <ellipse cx="61" cy="62" rx="16" ry="11" fill="var(--izi-muzzle)"/>
  <g fill="var(--izi-blush)"><ellipse cx="37" cy="57" rx="6" ry="3"/><ellipse cx="85" cy="57" rx="6" ry="3"/></g>
  <g fill="var(--izi-dark)">${reaction === 'heart' ? '<path d="M40 51q5-8 10 0m22 0q5-8 10 0" fill="none" stroke="var(--izi-dark)" stroke-width="2.6" stroke-linecap="round"/>' : '<circle cx="45" cy="49" r="2.8"/><circle cx="77" cy="49" r="2.8"/>'}<path d="M57 57q4-2 8 0 1 4-4 5-5-1-4-5Z"/></g>
  <path d="M61 61v3m-6 0q3 5 6 0 3 5 6 0" fill="none" stroke="var(--izi-dark)" stroke-width="1.45" stroke-linecap="round"/>
  <g fill="var(--izi-dress)" stroke="var(--izi-dress-line)" stroke-width="1.2"><path d="M61 83c-17-14-17 12 0 4 17 8 17-18 0-4Z"/><circle cx="61" cy="85" r="3"/></g>
  ${reaction === 'crown' ? '<path d="m44 7 10 4 7-10 7 10 10-4-4 16H48Z" fill="var(--izi-gold)" stroke="var(--izi-knit-line)" stroke-width="1.5"/>' : ''}
  ${reaction === 'heart' ? `<g fill="var(--izi-blush)" transform="translate(110 47) scale(.56)">${heart}</g><g fill="var(--izi-blush)" transform="translate(12 51) scale(.40)">${heart}</g>` : ''}
  ${reaction === 'cheer' ? `<path d="M13 77 4 72m10 15-11 2m101-12 9-5m-10 15 11 2" fill="none" stroke="var(--izi-dress-line)" stroke-width="2" stroke-linecap="round"/>` : ''}`;
const bear = (reaction) => `<svg class="izi-bear" viewBox="0 0 122 122" aria-hidden="true">${teddy(reaction)}</svg>`;

const wardrobe = () => `<svg class="izi-wardrobe" viewBox="0 0 384 274" role="img" aria-label="작은 옷걸이에 원피스, 니트, 청바지가 걸려 있는 옷장과 갈색 곰돌이">
  <ellipse cx="192" cy="246" rx="144" ry="11" fill="var(--izi-shadow)"/>
  <g fill="var(--izi-sparkle)"><g transform="translate(43 78)">${sparkle}</g><g transform="translate(33 166) scale(.65)">${sparkle}</g><g transform="translate(343 66)">${sparkle}</g><g transform="translate(353 118) scale(.64)">${sparkle}</g><circle cx="59" cy="113" r="2.3"/><circle cx="329" cy="101" r="2.3"/><circle cx="47" cy="198" r="2.4"/></g>
  <g stroke="var(--izi-wood-line)" stroke-width="1.5" stroke-linejoin="round">
    <path d="M79 220h17l-2 21H81Zm211 0h17l-2 21h-13Z" fill="var(--izi-wood)"/>
    <path d="M73 226V72c0-16 10-29 25-30 30-2 43-27 94-27s64 25 94 27c15 1 25 14 25 30v154Z" fill="var(--izi-wood)"/>
    <path d="M87 213V74c0-11 6-19 17-21 35-4 47-24 88-24s53 20 88 24c11 2 17 10 17 21v139Z" fill="var(--izi-cabinet)"/>
    <path d="M101 200V79c0-7 4-11 11-12 34-5 48-24 80-24s46 19 80 24c7 1 11 5 11 12v121Z" fill="var(--paper)" stroke="none"/>
    <path d="M93 83h198" stroke-width="4" stroke-linecap="round"/>
    <rect x="68" y="212" width="248" height="14" rx="6" fill="var(--izi-wood)"/>
    <path d="M83 217h218" stroke="var(--izi-cabinet)" stroke-linecap="round"/>
  </g>
  <g transform="translate(96 81) scale(.84)">${garment('dress', true)}</g>
  <g transform="translate(156 81) scale(.84)">${garment('knit', true)}</g>
  <g transform="translate(216 81) scale(.84)">${garment('jeans', true)}</g>
  <g fill="var(--izi-dress-line)" transform="translate(192 44) scale(.43)">${heart}</g>
  <g transform="translate(238 129) scale(1.01)">${teddy()}</g>
  <g fill="var(--izi-sparkle)" transform="translate(330 164) scale(.8)">${sparkle}</g>
</svg>`;

const action = (label, id, symbol, variant = 'p', extra = '') =>
  `<button class="btn ${variant} izi-button ${extra}" id="${id}" type="button">${symbol ? icon(symbol) : ''}<span>${label}</span></button>`;
const heading = (text) => `<h1 class="izi-heading" id="screen-title" tabindex="-1">${text}</h1>`;
const logo = `<span class="izi-logo-mark">${icon('hanger')}</span><span class="izi-wordmark">${BRAND}</span>`;

const rankFor = (score) => {
  if (score >= 400) return [`👑 ${BRAND} 패션 마스터!`, 'crown'];
  if (score >= 250) return ['💗 센스 만점 코디 달인!', 'heart'];
  if (score >= 100) return ['🧸 귀여운 패션 새싹!', 'smile'];
  return ['🎀 곰돌이와 다시 도전!', 'cheer'];
};
const shareText = (score) => `🧸 나 ${TITLE} 게임에서 ${score}점 받았어! 너도 내 점수 이길 수 있어?`;
const formatSeconds = (ms) => `${(ms / 1000).toFixed(2)}초`;

function mountGame(root, design, derive) {
  const tokens = derive(design.colors);
  document.title = `${TITLE} 🧸`;
  document.body.classList.add('izi-page');
  const page = document.documentElement.style;
  Object.entries(tokens).forEach(([name, value]) => page.setProperty(`--${name}`, value));
  page.setProperty('--rb', `${design.radius.button}px`);
  page.setProperty('--rc', `${design.radius.card}px`);
  root.className = 'izi-shell';
  root.innerHTML = `<header class="izi-header"><div class="izi-brand">${logo}</div><span class="izi-tag">옷장 게임</span></header>
    <main id="izi-screen"></main>
    <footer class="izi-footer"><span aria-hidden="true">✧</span> ${BRAND} · 동대문 여성 의류 <span aria-hidden="true">✧</span></footer>`;
  const screen = root.querySelector('#izi-screen');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let session;
  let resultsVersion = 0;
  let statisticsEnabled = gameAnalytics.allowed() && gameAnalytics.enable();

  function show(name, markup, focus = true) {
    session?.stop();
    session = undefined;
    screen.onkeydown = null;
    screen.className = `izi-screen izi-${name}`;
    screen.innerHTML = markup;
    if (focus) {
      screen.querySelector('#screen-title')?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  function home(focus = true) {
    show('home', `<div class="izi-hero">${wardrobe()}</div>
      <div class="izi-intro"><p class="izi-kicker">2026년 12월 겨울 신상</p>
      ${heading(TITLE)}
      <p class="izi-description">겨울 신상 옷을 5번 잡고, 내 취향에 맞는 코디를 만나보세요.</p></div>
      ${action('게임 시작하기', 'izi-start', 'arrow', 'p', 'izi-trailing')}
      <button class="izi-text-button" id="izi-showroom" type="button">겨울 신상 쇼룸 둘러보기</button>
      ${gameAnalytics.available ? `<details class="izi-round-details"><summary>방문 통계 설정</summary>
        <p>허용하면 익명 방문 ID와 게임 참여, 점수, 상품·매장 링크 클릭, 공유와 유입 경로를 기록해요.</p>
        ${action(statisticsEnabled ? '통계 기록 끄기' : '익명 통계 허용', 'izi-statistics', null, 's2')}
      </details>` : ''}`, focus);
    screen.querySelector('#izi-start').onclick = select;
    screen.querySelector('#izi-showroom').onclick = () => showroom(() => home());
    const statistics = screen.querySelector('#izi-statistics');
    if (statistics) statistics.onclick = () => {
      if (statisticsEnabled) {
        gameAnalytics.disable();
        statisticsEnabled = false;
      } else {
        statisticsEnabled = gameAnalytics.enable();
      }
      statistics.querySelector('span').textContent = statisticsEnabled ? '통계 기록 끄기' : '익명 통계 허용';
    };
  }

  function select() {
    resultsVersion++;
    show('select', `<button class="izi-back" type="button">${icon('back')} 처음으로</button>
      <div class="izi-screen-intro"><div><p class="izi-kicker">스타일 선택</p>${heading('어떤 옷을 잡아볼까요?')}</div>${bear()}</div>
      <p class="izi-description">마음에 드는 옷을 고르고 도전을 시작하세요.</p>
      <div class="izi-options">${STYLES.map((style, i) => `<button class="ptile izi-option" type="button" data-style="${i}">
        <span class="slot izi-option-art">${photo(style.photo)}</span>
        <span class="izi-option-copy"><strong>${style.name}</strong><span>${style.caption}</span></span>${icon('arrow')}</button>`).join('')}</div>
      ${action('도전 시작하기', 'izi-challenge', 'arrow', 'p', 'izi-trailing')}
      ${action('취향 질문 2개 답하기', 'izi-quiz', null, 's2')}`);
    screen.querySelector('.izi-back').onclick = () => home();
    const options = screen.querySelectorAll('[data-style]');
    const start = screen.querySelector('#izi-challenge');
    const quiz = screen.querySelector('#izi-quiz');
    start.disabled = true;
    quiz.disabled = true;
    for (const option of options) {
      option.setAttribute('aria-pressed', 'false');
      option.onclick = () => {
        const choice = STYLES[Number(option.dataset.style)];
        if (option.getAttribute('aria-pressed') !== 'true') gameAnalytics.select(choice.id);
        for (const button of options) button.setAttribute('aria-pressed', String(button === option));
        start.disabled = false;
        quiz.disabled = false;
        start.onclick = () => play(choice, choice.taste);
        quiz.onclick = () => questionnaire(choice);
      };
    }
  }

  function questionnaire(choice) {
    const { questions, tastes, tasteFor } = winterCatalog;
    const back = `<button class="izi-back" type="button">${icon('back')} 옷 다시 고르기</button>`;
    show('quiz', `${back}${heading('나의 패션 취향')}<form id="izi-quiz-form">
      ${questions.map((question, index) => `<fieldset class="izi-question"><legend>${question.label}</legend>
        ${Object.keys(tastes).map((taste, option) => `<label><input type="radio" name="q${index}" value="${taste}"> ${question.options[option]}</label>`).join('')}
        </fieldset>`).join('')}
      <button class="btn p izi-button" type="submit">도전 시작하기</button>
      ${action('질문 건너뛰기', 'izi-skip', null, 's2')}
      </form>`);
    screen.querySelector('.izi-back').onclick = select;
    screen.querySelector('#izi-skip').onclick = () => play(choice, choice.taste);
    screen.querySelector('form').onsubmit = (event) => {
      event.preventDefault();
      const answers = new FormData(event.currentTarget);
      play(choice, tasteFor(choice.taste, [answers.get('q0'), answers.get('q1')]));
    };
  }

  function productCards(products) {
    return `<div class="izi-photo-grid">${products.map((product) => `<button class="izi-product" type="button" data-product="${product.id}">
      ${photo(product.photos[0], product.name)}<span class="izi-product-copy"><strong>${product.name}</strong><span>${product.colors}</span></span>
      </button>`).join('')}</div>`;
  }

  function bindProducts(products, back, roundId) {
    for (const button of screen.querySelectorAll('[data-product]')) {
      button.onclick = () => {
        const product = products.find(({ id }) => id === button.dataset.product);
        gameAnalytics.product(product.id, roundId);
        productDetails(product, back, roundId);
      };
    }
  }

  function showroom(back, filter = '전체') {
    const categories = ['전체', '니트', '원피스', '데님', '아우터', '기타'];
    const products = winterCatalog.products.filter(({ category }) => filter === '전체' || category === filter);
    show('showroom', `<button class="izi-back" type="button">${icon('back')} 돌아가기</button>
      <p class="izi-kicker">2026년 12월</p>${heading('겨울 신상 쇼룸')}
      <div class="izi-filters" role="group" aria-label="상품 분류">${categories.map((category) =>
        `<button type="button" data-filter="${category}" aria-pressed="${category === filter}">${category}</button>`).join('')}</div>
      ${products.length ? productCards(products) : '<p class="izi-description">이 분류에는 아직 등록된 신상품 사진이 없어요.</p>'}
      <a class="btn s2 izi-button" href="${MAP}" target="_blank" rel="noopener noreferrer">이지 매장 위치 보기</a>`);
    screen.querySelector('.izi-back').onclick = back;
    for (const button of screen.querySelectorAll('[data-filter]')) {
      button.onclick = () => {
        showroom(back, button.dataset.filter);
        screen.querySelector('[aria-pressed="true"]').focus();
      };
    }
    bindProducts(products, () => showroom(back, filter));
    screen.querySelector('a').onclick = () => gameAnalytics.click();
  }

  function productDetails(product, back, roundId) {
    show('product', `<button class="izi-back" type="button">${icon('back')} 상품 목록으로</button>
      ${heading(product.name)}
      <p class="izi-description">${product.colors} · 상품 코드 ${product.id}</p>
      <div class="izi-product-photos">${product.photos.map((file, index) =>
        photo(file, `${product.name} 사진 ${index + 1}`, index > 0)).join('')}</div>
      <p class="izi-description">상품 문의는 네이버 지도에서 이지 매장 정보를 확인해 주세요.</p>
      <a class="btn p izi-button" href="${MAP}" target="_blank" rel="noopener noreferrer">이지 매장 정보 보기 ${icon('external')}</a>`);
    screen.querySelector('.izi-back').onclick = back;
    screen.querySelector('a').onclick = () => gameAnalytics.click(roundId);
  }

  function play(style, tasteId) {
    gameAnalytics.start(style.id);
    let previousZone = 0;
    const bands = CatchGame.grades.map(({ id, zone, points }) => {
      const start = CatchGame.headroom + previousZone * (1 - CatchGame.headroom);
      const height = (zone - previousZone) * (1 - CatchGame.headroom);
      previousZone = zone;
      return `<div class="izi-zone" data-grade="${id}" style="top:${start * 100}%;height:${height * 100}%">+${points}</div>`;
    }).join('');
    show('game', `<div class="izi-screen-intro"><div><p class="izi-kicker">옷 잡기 챌린지</p>${heading(style.name)}</div>${bear()}</div>
      <div class="hud izi-hud"><div><span>현재 점수</span><strong><span id="izi-total">0</span><small>점</small></strong></div>
      <div><span>최고 반응</span><strong id="izi-best">–</strong></div>
      <div><span>도전 기회</span><strong id="izi-round">1/${ROUNDS}</strong></div></div>
      <div class="izi-progress" aria-hidden="true">${Array.from({ length: ROUNDS }, () => '<i></i>').join('')}</div>
      <div class="field izi-field">
        <div class="izi-zones" aria-hidden="true">${bands}</div>
        ${Array.from({ length: ROUNDS }, (_, index) => `<button class="izi-lane" type="button" aria-label="${index + 1}번 줄 잡기" data-lane="${index}">
          <span class="izi-target">${photo(style.photo, '', false)}</span><span class="izi-lane-key" aria-hidden="true">${index + 1}</span>
        </button>`).join('')}
        <div class="izi-field-message" aria-hidden="true"></div>
        <div class="izi-feedback" aria-hidden="true"></div>
      </div>
      <p class="izi-note" id="izi-instructions">${reduced.matches ? '빛나는 줄을 눌러 잡으세요!' : '옷이 떨어지는 줄을 바로 눌러 잡으세요!'}</p>
      <p class="izi-note izi-keyboard">키보드 숫자 1~5로도 잡을 수 있어요.</p>
      <div class="izi-sr" role="status" id="izi-game-status"></div>`);
    const el = (selector) => screen.querySelector(selector);
    const field = el('.izi-field');
    const zones = el('.izi-zones');
    const lanes = Array.from(screen.querySelectorAll('.izi-lane'));
    const targets = lanes.map((lane) => lane.querySelector('.izi-target'));
    const message = el('.izi-field-message');
    const feedback = el('.izi-feedback');
    const live = el('#izi-game-status');
    const dots = screen.querySelectorAll('.izi-progress i');

    function announce(text) {
      message.textContent = text;
      live.textContent = text;
    }

    function popup(index, text, tone) {
      const note = document.createElement('span');
      note.className = 'izi-hit';
      note.dataset.tone = tone;
      note.textContent = text;
      feedback.append(note);
      const lane = lanes[index];
      const padding = note.offsetWidth / 2 + 4;
      const center = lane.offsetLeft + lane.offsetWidth / 2;
      note.style.left = `${Math.max(padding, Math.min(center, field.clientWidth - padding))}px`;
      const bottom = targets[index].getBoundingClientRect().bottom - field.getBoundingClientRect().top;
      note.style.top = `${Math.min(bottom + 16, field.clientHeight - 58)}px`;
      setTimeout(() => note.remove(), 900);
    }

    session = CatchGame.create({
      countdown: (count) => announce(count ? String(count) : '시작!'),
      ready(round) {
        message.textContent = '';
        el('#izi-round').textContent = `${round}/${ROUNDS}`;
        dots[round - 1].dataset.state = 'active';
      },
      drop(index) {
        lanes[index].dataset.state = 'falling';
        live.textContent = `${index + 1}번 줄에서 옷이 떨어져요!`;
      },
      move(index, position) {
        targets[index].style.transform = `translateY(${zones.clientHeight * position}px)`;
      },
      wrongTap(index, duration) {
        field.dataset.stun = 'true';
        setTimeout(() => { delete field.dataset.stun; }, duration);
        popup(index, '헛손질!', 'bad');
        live.textContent = '헛손질! 잠깐 기다려 주세요.';
      },
      resolved(record, records, total, combo) {
        const { index, grade, points, ms } = record;
        lanes[index].dataset.state = ms === null ? 'missed' : 'caught';
        dots[records.length - 1].dataset.state = grade === 'miss' ? 'missed' : 'done';
        el('#izi-total').textContent = total;
        const times = records.flatMap((entry) => entry.ms === null ? [] : [entry.ms]);
        if (times.length) el('#izi-best').textContent = formatSeconds(Math.min(...times));
        const label = points ? `✦ +${points}점 ${MARKS[grade]}` : MARKS[grade];
        popup(index, combo >= 2 ? `${label} · ${combo}연속` : label, grade);
        live.textContent = points ? `${label} · ${formatSeconds(ms)}` : '놓쳤어요. 0점';
      },
      gameOver: () => announce('게임 끝!'),
      result: (total, records) => result(style, tasteId, total, records, gameAnalytics.complete(style.id, total)),
    }, reduced.matches);

    field.onpointerdown = (event) => {
      const lane = event.target.closest('[data-lane]');
      if (!lane || !event.isPrimary || event.button !== 0) return;
      event.preventDefault();
      session.press(Number(lane.dataset.lane));
    };
    field.onclick = (event) => {
      const lane = event.target.closest('[data-lane]');
      if (lane && event.detail === 0) session.press(Number(lane.dataset.lane));
    };
    screen.onkeydown = (event) => {
      if (!/^[1-5]$/.test(event.key) || event.repeat) return;
      event.preventDefault();
      session.press(Number(event.key) - 1);
    };
    session.start();
  }

  function result(choice, tasteId, total, records, roundId) {
    const taste = winterCatalog.tastes[tasteId];
    const products = winterCatalog.recommend(tasteId, choice.category);
    const back = () => result(choice, tasteId, total, records, roundId);
    const [rank, reaction] = rankFor(total);
    const reactions = records.flatMap(({ ms }) => ms === null ? [] : [ms]);
    show('result', `<div class="izi-result-summary"><p class="izi-kicker">나의 옷장 기록</p>${bear(reaction)}
      ${heading(`<span class="izi-sr">최종 점수 </span>${total}<small>점</small>`)}
      <p class="izi-rank">${rank}</p><p class="izi-description">${choice.name} · ${ROUNDS}번 중 ${reactions.length}번 잡았어요
      ${reactions.length ? `<br>최고 반응 ${formatSeconds(Math.min(...reactions))}` : ''}</p></div>
      <section class="izi-recommendations" aria-labelledby="izi-recommendations-title">
        <h2>나의 취향 · ${taste.name}</h2>
        <p class="izi-description">${taste.description}</p>
        <h2 id="izi-recommendations-title">이지가 추천하는 겨울 코디</h2>
        ${productCards(products)}
        <button class="izi-text-button" id="izi-result-showroom" type="button">겨울 신상 전체 보기</button>
      </section>
      <section class="card izi-store" aria-labelledby="izi-store-title">
        <div class="izi-store-head"><div class="izi-brand" aria-hidden="true">${logo}</div><span class="izi-tag">매장 안내</span></div>
        <h2 id="izi-store-title">${BRAND} 여성 의류</h2>
        <p>오늘 뭐 입을지 고민이라면? ${BRAND}에서 나만의 스타일을 찾아보세요!</p>
        <p class="izi-address">${icon('pin')} ${ADDRESS}</p>
        <a class="btn p izi-button izi-trailing" href="${MAP}" target="_blank" rel="noopener noreferrer"><span>📍 이지 매장 위치 보기</span><span class="izi-sr"> (새 탭)</span>${icon('external')}</a>
        ${action('주소 복사하기', 'izi-address-copy', 'copy', 's2')}
      </section>
      <details class="izi-round-details izi-share-tools"><summary>결과 공유하기</summary>
        ${action('친구 도전 링크 복사', 'izi-share-link', 'copy', 's2')}
        <label for="izi-card-format">공유 이미지 크기</label>
        <select id="izi-card-format"><option value="1080">정사각형</option><option value="1920">스토리</option></select>
        ${action('이미지 저장', 'izi-save-card', null, 's2')}
        ${navigator.share ? action('기기에서 공유하기', 'izi-share', 'share', 's2') : ''}
      </details>
      <div class="izi-result-actions">${action('🔄 다시 도전하기', 'izi-retry', null)}</div>
      <details class="izi-round-details"><summary>회차별 기록</summary><ol>
        ${records.map(({ grade, points, ms }, index) => `<li><span>${index + 1}회 · ${MARKS[grade]}</span><span>${points}점 · ${ms === null ? '–' : formatSeconds(ms)}</span></li>`).join('')}
      </ol></details>
      <div class="izi-toast" role="status"></div>`);
    const toast = screen.querySelector('.izi-toast');
    const version = ++resultsVersion;
    let toastTimer;
    const notify = (text) => {
      if (version !== resultsVersion) return;
      clearTimeout(toastTimer);
      toast.textContent = text;
      toastTimer = setTimeout(() => { toast.textContent = ''; }, 3200);
    };
    screen.querySelector('#izi-address-copy').onclick = () => copy(ADDRESS, '주소가 복사되었어요!', notify);
    screen.querySelector('.izi-store a').addEventListener('click', () => gameAnalytics.click(roundId));
    bindProducts(products, back, roundId);
    screen.querySelector('#izi-result-showroom').onclick = () => showroom(back);
    bindSharing({ screen, total, rank, reaction, taste, choice, products, roundId, notify });
    screen.querySelector('#izi-retry').onclick = select;
  }

  home(false);
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

async function makeShareCard(height, { total, rank, reaction, taste, choice, products }) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const palette = getComputedStyle(document.body);
  const color = (name) => palette.getPropertyValue(`--${name}`).trim();
  const art = bear(reaction).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')
    .replace(/var\(--([\w-]+)\)/g, (_, name) =>
      ({ 'izi-shadow': '#e6d3c3', 'izi-dark': '#4b3026' })[name] || color(name));
  const [mascot, ...photos] = await Promise.all([
    loadImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(art)),
    ...products.map((product) => loadImage(`./assets/winter-2026/${product.photos[0]}.webp`)),
  ]);
  const tall = height > 1080;
  const top = tall ? 372 : 70;
  ctx.fillStyle = color('page');
  ctx.fillRect(0, 0, 1080, height);
  ctx.fillStyle = color('hero');
  ctx.fillRect(52, top, 976, 360);
  ctx.drawImage(mascot, 736, top + 47, 240, 240);
  function write(text, x, y, size, weight = 600, width = 900) {
    ctx.fillStyle = '#4b3026';
    ctx.font = `${weight} ${size}px "Malgun Gothic", "Apple SD Gothic Neo", sans-serif`;
    ctx.fillText(text, x, y, width);
  }
  write('이지(izi) · 옷장 게임 2.0', 88, top + 74, 36);
  write(`${total}점`, 88, top + 212, 116, 800);
  write(rank, 88, top + 278, 37, 700, 625);
  write(`${taste.name} · ${choice.name}`, 88, top + 328, 30);
  const imageY = top + 392;
  const imageHeight = tall ? 674 : 400;
  for (const [index, image] of photos.entries()) {
    const width = 472;
    const scale = Math.max(width / image.width, imageHeight / image.height);
    const cropWidth = width / scale;
    const cropHeight = imageHeight / scale;
    ctx.drawImage(image, (image.width - cropWidth) / 2, (image.height - cropHeight) * .25,
      cropWidth, cropHeight, 52 + index * 504, imageY, width, imageHeight);
  }
  const footer = imageY + imageHeight;
  write('친구에게 도전하기', 52, footer + 80, 42, 800);
  write('izi-closet-game.vercel.app', 52, footer + 135, 34);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('Share image unavailable');
  return new File([blob], `izi-style-${total}-${height}.png`, { type: 'image/png' });
}

function bindSharing({ screen, total, rank, reaction, taste, choice, products, roundId, notify }) {
  const format = screen.querySelector('#izi-card-format');
  const panel = screen.querySelector('.izi-share-tools');
  const getLink = () => gameAnalytics.share(roundId) || 'https://izi-closet-game.vercel.app/';
  let card;
  let prepared;
  function prepare() {
    card = undefined;
    const pending = makeShareCard(Number(format.value), { total, rank, reaction, taste, choice, products })
      .then((file) => {
        if (pending === prepared) card = file;
        return file;
      }, () => {
        if (pending === prepared) prepared = undefined;
      });
    prepared = pending;
    return pending;
  }
  panel.ontoggle = () => { if (panel.open && !prepared) prepare(); };
  format.onchange = prepare;
  screen.querySelector('#izi-share-link').onclick = () => copy(getLink(), '친구 도전 링크가 복사되었어요!', notify);
  screen.querySelector('#izi-save-card').onclick = async () => {
    const file = await (prepared ?? prepare());
    if (!file) return notify('이미지를 만들지 못했어요. 다시 시도해 주세요.');
    const url = URL.createObjectURL(file);
    const download = document.createElement('a');
    download.href = url;
    download.download = file.name;
    download.click();
    getLink();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const share = screen.querySelector('#izi-share');
  if (share) share.onclick = async () => {
    const url = getLink();
    const data = { title: TITLE, text: shareText(total), url };
    if (card && navigator.canShare?.({ files: [card] })) data.files = [card];
    try {
      await navigator.share(data);
    } catch (error) {
      if (error.name !== 'AbortError') await copy(url, '친구 도전 링크가 복사되었어요!', notify);
    }
  };
}

async function copy(text, confirmation, notify) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const previousFocus = document.activeElement;
    const selection = document.createElement('textarea');
    selection.className = 'izi-clipboard';
    selection.value = text;
    selection.readOnly = true;
    document.body.append(selection);
    selection.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* Browser blocked programmatic copy. */ }
    selection.remove();
    previousFocus?.focus();
    if (!copied) {
      window.prompt('아래 문구를 직접 복사해 주세요.', text);
      return;
    }
  }
  notify(confirmation);
}

if (new URLSearchParams(location.search).get('view') !== 'design-system') {
  mountGame(document.getElementById('root'), DESIGN, derive);
}
}
