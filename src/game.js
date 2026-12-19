{
const BRAND = DESIGN.brand;
const TITLE = `곰돌이의 ${BRAND} 옷장`;
const ADDRESS = '대전시 동구 동산초교로 22번길45, 1층';
const MAP = 'https://map.naver.com/p/entry/place/1518251700?c=14.00,0,0,0,dh&placePath=%2Fhome%3Ffrom%3Dmap%26fromPanelNum%3D1%26additionalHeight%3D76%26timestamp%3D202612191639%26locale%3Dko%26svcName%3Dmap_pcv5';
const ROUNDS = CatchGame.rounds;
const MARKS = { lightning: '번개 손', fast: '빠름', good: '좋아요', close: '아슬아슬', miss: '놓침' };
const STYLES = [
  { id: 'dress', name: '러블리 원피스', mark: '🌸', caption: '사랑스러운 꽃잎 핑크' },
  { id: 'knit', name: '포근한 데일리 니트', mark: '🧶', caption: '부드러운 버터 크림' },
  { id: 'jeans', name: '트렌디한 청바지', mark: '👖', caption: '잔잔한 워싱 블루' },
];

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
const garmentIcon = (id) => `<svg viewBox="0 18 84 94" aria-hidden="true">${garment(id)}</svg>`;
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
  let storage;
  try { storage = window.localStorage; } catch { storage = {getItem(){return null;},setItem(){}}; }
  const marketing = IziMarketing;
  const products = () => marketing.published(IZI_CATALOG);
  const safe = (value) => esc(String(value));
  const art = (id) => '<div class="izi-v2-art">'+garmentIcon(id)+'</div>';
  const linkToStore = () => `<a class="btn p izi-button izi-trailing" href="${MAP}" target="_blank" rel="noopener noreferrer"><span>📍 이지 매장 위치 보기</span><span class="izi-sr"> (새 탭)</span>${icon('external')}</a>`;
  const productCard = (p) => `<button type="button" class="izi-v2-item izi-v2-choice" data-product="${safe(p.id)}"><img loading="lazy" src="${safe(p.image)}" alt="${safe(p.name)}"><strong>${safe(p.name)}</strong><small>${marketing.money(p.price)}</small></button>`;
  const back = (label='처음으로') => `<button class="izi-back" type="button">${icon('back')} ${label}</button>`;
  const typeOptions = () => '<option value="">선택하지 않음</option>'+Object.entries(marketing.TYPES).map(([key,style])=>`<option value="${key}">${style.name}</option>`).join('');
  function bindBack(callback=home){ screen.querySelector('.izi-back').onclick=()=>callback(); }
  function bindProducts(returnTo) {
    screen.querySelectorAll('[data-product]').forEach(button=>button.onclick=()=>{
      const item=products().find(p=>p.id===button.dataset.product);
      if(item)productDetail(item,returnTo);
    });
  }
  function productDetail(item,returnTo) {
    show('showroom', `${back('상품 목록')}${heading(safe(item.name))}<section class="izi-v2-panel"><div class="izi-v2-item"><img src="${safe(item.image)}" alt="${safe(item.name)}"><h2>${marketing.money(item.price)}</h2></div><p>매장 판매 상품 · 재고와 가격은 방문 전 확인해 주세요.</p>${linkToStore()}</section>`);
    bindBack(returnTo);
  }
  function showroom(returnTo=home,filter='all'){
    const all=products();
    const filtered=filter==='all'?all:all.filter(p=>p.tags.includes(filter));
    show('showroom',`${back()}<div class="izi-screen-intro"><div><p class="izi-kicker">이지 · 코디 발견</p>${heading('이지의 옷장')}</div>${bear()}</div>
      <div class="izi-v2-chips">${[['all','전체'],...Object.entries(marketing.TYPES).map(([k,v])=>[k,v.name])].map(([k,n])=>`<button class="izi-v2-chip" type="button" data-filter="${k}" aria-pressed="${filter===k}">${n}</button>`).join('')}</div>
      <section class="izi-v2-panel"><h2>매장 신상품</h2>${filtered.length?`<div class="izi-v2-cards">${filtered.map(productCard).join('')}</div>`:'<p class="izi-v2-empty">등록된 판매 상품이 아직 없어요. 매장에서 직접 다양한 스타일을 만나보세요.</p>'}${linkToStore()}</section>
      <section class="izi-v2-panel"><h2>코디 아이디어</h2><p>게임용 스타일 일러스트예요. 실제 재고와는 다를 수 있어요.</p><div class="izi-v2-cards">${Object.entries(marketing.TYPES).filter(([k])=>filter==='all'||filter===k).map(([,t])=>`<div class="izi-v2-item">${art(t.art)}<strong>${t.name}</strong><small>${t.ideas[0]}</small></div>`).join('')}</div></section>`);
    bindBack(returnTo);bindProducts(()=>showroom(returnTo,filter));
    screen.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>showroom(returnTo,b.dataset.filter));
  }
  function collection(){
    const rec=marketing.current(storage);
    show('collection',`${back()}<div class="izi-screen-intro"><div><p class="izi-kicker">나의 기록</p>${heading('곰돌이 컬렉션')}</div>${bear()}</div>
      <section class="izi-v2-panel"><h2>내 옷장 ${rec.collection.length}/3</h2><div class="izi-v2-collection">${STYLES.map(style=>`<div class="izi-v2-item ${rec.collection.includes(style.id)?'':'locked'}">${bear(rec.collection.includes(style.id)?'heart':'')}<strong>${marketing.TYPES[marketing.BY_STYLE[style.id]].name}</strong><small>${rec.collection.includes(style.id)?'획득 완료':'아직 미획득'}</small></div>`).join('')}</div><p>${rec.collection.length===3?'세 가지 스타일을 모두 모았어요!':'각 스타일로 게임을 한 번씩 완료하면 곰돌이를 모을 수 있어요.'}</p></section>
      <section class="izi-v2-panel"><h2>개인 기록</h2><div class="izi-v2-metrics"><div><strong>${rec.best}점</strong>최고 기록</div><div><strong>${rec.played}회</strong>게임 완료</div><div><strong>${rec.days}일</strong>참여일</div></div><p>이 기기에서 저장한 기록이에요. 브라우저 변경·데이터 삭제 시 초기화될 수 있어요.</p></section>${action('다른 스타일 도전하기','izi-collect-play','arrow')}`);
    bindBack();screen.querySelector('#izi-collect-play').onclick=select;
  }
  function worldCup(){
    const tournament=marketing.tournament();
    function renderMatch(){
      const {pair,round,choices,winner}=tournament.state();
      if(winner){
        const type=marketing.TYPES[winner.type];
        show('worldcup',`${back()}<div class="izi-result-summary">${bear('heart')}<p class="izi-kicker">나의 최애 코디</p>${heading(winner.name)}<p class="izi-description">${winner.description}</p></div><section class="izi-v2-panel izi-v2-style">${art(winner.art)}<h2>${type.name}</h2><p>${type.description}</p>${linkToStore()}${action('관련 스타일 더 보기','izi-cup-shop',null,'s2')}</section>${action('다시 월드컵 도전','izi-cup-retry','retry')}`);
        bindBack();screen.querySelector('#izi-cup-retry').onclick=worldCup;screen.querySelector('#izi-cup-shop').onclick=()=>showroom(renderMatch,winner.type);
        return;
      }
      show('worldcup',`${back()}<p class="izi-kicker">패션 월드컵 · ${choices+1}/7</p>${heading(round===2?'결승! 오늘의 코디는?':round+'강 · 어떤 코디가 좋아요?')}<p class="izi-description">마음에 드는 스타일 하나를 선택해 주세요. 코디 일러스트는 실제 상품 사진이 아니에요.</p><section class="izi-v2-panel"><div class="izi-v2-cards">${pair.map(item=>`<button class="izi-v2-item izi-v2-choice" type="button" data-look="${item.id}">${art(item.art)}<strong>${item.name}</strong><small>${item.description}</small></button>`).join('')}</div></section>`);
      bindBack();screen.querySelectorAll('[data-look]').forEach(button=>button.onclick=()=>{if(tournament.choose(button.dataset.look))renderMatch();});
    }
    renderMatch();
  }
  function recommendation(type){
    const info=marketing.TYPES[type];
    const recommended=marketing.recommend(IZI_CATALOG,type);
    return `<section class="izi-v2-panel izi-v2-style"><h2>나의 코디 취향 · ${info.name}</h2><p>${info.description}</p><div class="izi-v2-cards">${recommended.length?recommended.map(productCard).join(''):info.ideas.map(idea=>`<div class="izi-v2-item">${art(info.art)}<strong>${idea}</strong><small>코디 아이디어 · 재고 미확인</small></div>`).join('')}</div>${action('이지 옷장 둘러보기','izi-result-showroom',null,'s2')}</section>`;
  }
  async function shareResult(total,type,notify){
    const text=shareText(total)+' 나의 코디 취향은 '+marketing.TYPES[type].name+'!';
    const url=marketing.shareUrl(location.href);
    if(navigator.share){
      try{await navigator.share({title:TITLE,text,url});notify('공유했어요!');return;}catch(e){if(e.name==='AbortError')return;}
    }
    await copy(text+'\n'+url,'점수와 게임 링크가 복사되었어요!',notify);
  }
  async function downloadCard(total,type,story,notify){
    try{
      const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=story?1920:1080;
      const ctx=canvas.getContext('2d');if(!ctx)throw Error('No canvas');
      const h=canvas.height;
      ctx.fillStyle='#fff9f2';ctx.fillRect(0,0,1080,h);
      ctx.strokeStyle='#e5b4bf';ctx.lineWidth=9;ctx.strokeRect(44,44,992,h-88);
      const y=story?260:70;
      ctx.textAlign='center';ctx.fillStyle='#795548';ctx.font='bold 47px sans-serif';ctx.fillText('이지(izi) · 옷장 챌린지',540,y+72);
      // Render existing teddy vector with resolved CSS variables into the image.
      const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 122 122">'+teddy(rankFor(total)[1])+'</svg>';
      const css=getComputedStyle(document.body);
      const resolved=svg.replace(/var\((--[a-z0-9-]+)\)/g,(_,name)=>css.getPropertyValue(name).trim()||'#c9936e');
      const blob=new Blob([resolved],{type:'image/svg+xml'}),iconUrl=URL.createObjectURL(blob);
      try{
        const img=await new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=iconUrl;});
        ctx.drawImage(img,390,y+108,300,300);
      }finally{URL.revokeObjectURL(iconUrl);}
      ctx.fillStyle='#a45270';ctx.font='bold 112px sans-serif';ctx.fillText(total+'점',540,y+550);
      ctx.fillStyle='#795548';ctx.font='bold 55px sans-serif';ctx.fillText(marketing.TYPES[type].name,540,y+641);
      ctx.font='35px sans-serif';ctx.fillText('너는 몇 점까지 받을 수 있어?',540,y+730);
      ctx.fillStyle='#a45270';ctx.font='bold 30px sans-serif';ctx.fillText('izi-closet-game.vercel.app',540,y+810);
      ctx.fillStyle='#795548';ctx.font='28px sans-serif';ctx.fillText('대전 동구 이지 여성의류',540,y+865);
      const png=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!png)throw Error('Image unavailable');
      const url=URL.createObjectURL(png),a=document.createElement('a');a.href=url;a.download='izi-'+(story?'story':'score')+'-'+total+'.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);notify('결과 이미지가 준비되었어요!');
    }catch{notify('이미지 저장이 어려워요. 점수 링크 공유를 이용해 주세요.');}
  }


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
    show('home', `<div class="izi-hero">${wardrobe()}<span class="izi-hero-caption">곰돌이의 작은 옷장</span></div>
      <div class="izi-intro"><p class="izi-kicker">${BRAND} · 미니 게임</p>
      ${heading(`곰돌이의 ${BRAND} <span class="izi-title-end">옷장 <span class="izi-title-bear">🧸</span></span>`)}
      <p class="izi-description">귀여운 곰돌이와 함께 떨어지는 옷을 잡아보세요!<br class="izi-wide-break"> 높은 위치에서 빠르게 잡을수록 점수가 올라가요.</p></div>
      ${action('게임 시작하기', 'izi-start', 'arrow', 'p', 'izi-trailing')}
      <p class="izi-note"><span aria-hidden="true">✧</span> 5번의 기회로 최고 점수에 도전해요!</p>
      <div class="izi-v2-panel"><p class="izi-kicker">이번 달 · ${marketing.seasonal()}</p><div class="izi-v2-nav">
      ${action('옷장 둘러보기','izi-home-shop',null,'s2')}${action('패션 월드컵','izi-home-cup',null,'s2')}${action('곰돌이 컬렉션','izi-home-collection',null,'s2')}
      <a class="btn s2 izi-button" href="${MAP}" target="_blank" rel="noopener noreferrer">매장 위치</a></div></div>`, focus);
    screen.querySelector('#izi-start').onclick = select;
    screen.querySelector('#izi-home-shop').onclick = ()=>showroom();
    screen.querySelector('#izi-home-cup').onclick = worldCup;
    screen.querySelector('#izi-home-collection').onclick = collection;
  }

  function select() {
    resultsVersion++;
    show('select', `<button class="izi-back" type="button">${icon('back')} 처음으로</button>
      <div class="izi-screen-intro"><div><p class="izi-kicker">스타일 선택</p>${heading('어떤 옷을 잡아볼까요?')}</div>${bear()}</div>
      <p class="izi-description">마음에 드는 옷을 고르고 도전을 시작하세요.</p>
      <div class="izi-options">${STYLES.map((style, i) => `<button class="ptile izi-option" type="button" data-style="${i}">
        <span class="slot izi-option-art izi-art-${style.id}">${garmentIcon(style.id)}</span>
        <span class="izi-option-copy"><strong>${style.mark} ${style.name}</strong><span>${style.caption}</span></span>${icon('arrow')}</button>`).join('')}</div>
      <details class="izi-v2-detail"><summary>취향도 알려주세요 (선택)</summary><label for="izi-taste1">오늘 어떤 느낌의 옷이 좋아요?</label><select id="izi-taste1">${typeOptions()}</select><label for="izi-taste2">평소 즐겨 입는 스타일은?</label><select id="izi-taste2">${typeOptions()}</select></details>
      ${action('도전 시작하기', 'izi-challenge', 'arrow', 'p', 'izi-trailing')}`);
    screen.querySelector('.izi-back').onclick = () => home();
    const options = screen.querySelectorAll('[data-style]');
    const start = screen.querySelector('#izi-challenge');
    let choice;
    start.disabled = true;
    start.onclick = () => { if (choice) play({...choice,taste:marketing.classify(choice.id,[screen.querySelector('#izi-taste1').value,screen.querySelector('#izi-taste2').value])}); };
    for (const option of options) {
      option.setAttribute('aria-pressed', 'false');
      option.onclick = () => {
        choice = STYLES[Number(option.dataset.style)];
        for (const button of options) button.setAttribute('aria-pressed', String(button === option));
        start.disabled = false;
      };
    }
  }

  function play(style) {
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
          <span class="izi-target">${garmentIcon(style.id)}</span><span class="izi-lane-key" aria-hidden="true">${index + 1}</span>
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
      result: (total, records) => result(style, total, records),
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

  function result(choice, total, records, recordNew=true) {
    const type=choice.taste || marketing.classify(choice.id);
    if(recordNew)marketing.remember(storage,choice.id,total);
    const [rank, reaction] = rankFor(total);
    const caught = records.filter(({ ms }) => ms !== null).length;
    show('result', `<div class="izi-result-summary"><p class="izi-kicker">나의 옷장 기록</p>${bear(reaction)}
      ${heading(`<span class="izi-sr">최종 점수 </span>${total}<small>점</small>`)}
      <p class="izi-rank">${rank}</p><p class="izi-description">${choice.name} · ${ROUNDS}번 중 ${caught}번 잡았어요</p></div>
      ${recommendation(type)}
      <section class="card izi-store" aria-labelledby="izi-store-title">
        <div class="izi-store-head"><div class="izi-brand" aria-hidden="true">${logo}</div><span class="izi-tag">매장 안내</span></div>
        <h2 id="izi-store-title">${BRAND} 여성 의류</h2>
        <p>오늘 뭐 입을지 고민이라면? ${BRAND}에서 나만의 스타일을 찾아보세요!</p>
        <p class="izi-address">${icon('pin')} ${ADDRESS}</p>
        <a class="btn p izi-button izi-trailing" href="${MAP}" target="_blank" rel="noopener noreferrer"><span>📍 이지 매장 위치 보기</span><span class="izi-sr"> (새 탭)</span>${icon('external')}</a>
        <div class="izi-store-actions">${action('📋 주소 복사하기', 'izi-address-copy', null, 's2')}${action('📤 내 점수 공유하기', 'izi-share', null, 's2')}</div>
      </section>
      <section class="izi-v2-panel"><h2>친구에게 내 기록 자랑하기</h2><p>점수와 나의 코디 취향을 함께 공유해 보세요.</p><div class="izi-v2-share">${action('정사각 결과 이미지 저장','izi-square',null,'s2')}${action('스토리용 이미지 저장','izi-story',null,'s2')}${action('곰돌이 컬렉션 확인','izi-result-collection',null,'s2')}</div></section>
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
    screen.querySelector('#izi-share').onclick = () => shareResult(total,type,notify);
    screen.querySelector('#izi-square').onclick = () => downloadCard(total,type,false,notify);
    screen.querySelector('#izi-story').onclick = () => downloadCard(total,type,true,notify);
    screen.querySelector('#izi-result-showroom').onclick = () => showroom(()=>result(choice,total,records,false),type);
    bindProducts(()=>result(choice,total,records,false));
    screen.querySelector('#izi-result-collection').onclick=collection;
    screen.querySelector('#izi-retry').onclick = select;
  }

  home(false);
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
