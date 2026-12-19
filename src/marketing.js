/* Izi v2: business-safe presentation, local records and share helpers. */
const IziMarketing = (() => {
  const KEY = 'izi-v2-records';
  const TYPES = {
    lovely: {name:'러블리룩', description:'부드러운 컬러와 사랑스러운 실루엣', ideas:['원피스와 카디건','블라우스와 롱스커트'], art:'dress'},
    daily: {name:'데일리룩', description:'편하게 입는 따뜻한 일상 코디', ideas:['니트와 데님','카디건과 기본 팬츠'], art:'knit'},
    trendy: {name:'트렌디룩', description:'데님과 개성 있는 실루엣', ideas:['와이드 데님과 니트','데님과 재킷'], art:'jeans'},
    modern: {name:'모던룩', description:'깔끔하고 세련된 조합', ideas:['재킷과 슬랙스','셔츠와 기본 팬츠'], art:'jeans'},
    classic: {name:'클래식룩', description:'차분하고 우아한 기본 스타일', ideas:['코트와 셔츠','니트와 롱스커트'], art:'knit'}
  };
  const BY_STYLE = {dress:'lovely', knit:'daily', jeans:'trendy'};
  const LOOKS = [
    ['rose-dress','사랑스러운 원피스','원피스 + 카디건','lovely','dress'],
    ['soft-blouse','부드러운 블라우스','블라우스 + 롱스커트','lovely','dress'],
    ['daily-knit','포근한 데일리','니트 + 데님','daily','knit'],
    ['easy-cardigan','편안한 주말 룩','카디건 + 기본 팬츠','daily','knit'],
    ['wide-denim','트렌디 데님','와이드 데님 + 상의','trendy','jeans'],
    ['denim-jacket','캐주얼 시티 룩','데님 + 재킷','trendy','jeans'],
    ['modern-line','모던 시티 룩','재킷 + 슬랙스','modern','jeans'],
    ['classic-layer','클래식 레이어드','코트 + 셔츠','classic','knit']
  ].map(([id,name,description,type,art])=>({id,name,description,type,art}));
  const MONTHS=['새해 옷장','설레는 데이트룩','봄맞이 코디','벚꽃 나들이룩','데일리 패션','초여름 옷장','휴가 코디','여름 데일리','가을 스타일','가을 레이어드','따뜻한 옷장','연말 곰돌이 옷장'];
  const SOURCE = new Set(['instagram_reel','instagram_story','kakao_share','local_carrot','naver_place','naver_blog','qr_door','qr_counter','qr_bag','partner_shop','friend']);
  function source(search) {
    const code = new URLSearchParams(search).get('source');
    return SOURCE.has(code) ? code : 'direct';
  }
  function classify(style, answers=[]) {
    const first=BY_STYLE[style] || 'daily';
    const counts=Object.fromEntries(Object.keys(TYPES).map(k=>[k,0]));
    counts[first]=1;
    for(const a of answers.slice(0,2)) if(Object.hasOwn(counts,a)) counts[a]++;
    const max=Math.max(...Object.values(counts));
    if(counts[first]===max) return first;
    return [...answers].reverse().find(a=>counts[a]===max) || Object.keys(counts).find(a=>counts[a]===max);
  }
  function empty(){return {best:0,played:0,collection:[],lastDate:'',days:0};}
  function current(storage) {
    try {
      const raw=JSON.parse(storage.getItem(KEY)||'null');
      if(!raw || typeof raw!=='object')return empty();
      return {best:Math.max(0,Math.min(500,Number(raw.best)||0)),played:Math.max(0,Math.min(1e6,Number(raw.played)||0)),
        collection:[...new Set(Array.isArray(raw.collection)?raw.collection.filter(s=>Object.hasOwn(BY_STYLE,s)):[])],
        lastDate:typeof raw.lastDate==='string'?raw.lastDate:'',days:Math.max(0,Math.min(1e6,Number(raw.days)||0))};
    } catch{return empty();}
  }
  function remember(storage,style,score,date=new Date()){
    const rec=current(storage);
    if(!Object.hasOwn(BY_STYLE,style))return rec;
    const pts=Number(score);
    if(!Number.isInteger(pts)||pts<0||pts>500)return rec;
    rec.best=Math.max(rec.best,pts);
    rec.played++;
    if(!rec.collection.includes(style))rec.collection.push(style);
    const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
    if(rec.lastDate!==today){rec.days++;rec.lastDate=today;}
    try{storage.setItem(KEY,JSON.stringify(rec));}catch{}
    return rec;
  }
  function published(products){
    if(!Array.isArray(products))return [];
    return products.filter(p=>p && p.available===true && p.published===true &&
      typeof p.id==='string' && /^[a-zA-Z0-9_-]{1,64}$/.test(p.id) && typeof p.name==='string' && p.name.trim() && typeof p.image==='string' && safeImage(p.image) &&
      Number.isInteger(p.price) && p.price>=0 && Array.isArray(p.tags));
  }
  function safeImage(url){
    if(typeof url!=='string'||url.length>2048)return false;
    return /^(\.\/)?images\/[a-zA-Z0-9_./-]+\.(png|jpe?g|webp)$/i.test(url)&&!url.includes('..')||
      /^https:\/\/[^\s"'<>]+$/i.test(url);
  }
  // Photo-only listings may be shown before price/stock confirmation.
  // Explicitly unavailable or unpublished items remain private.
  function photos(items) {
    if(!Array.isArray(items))return [];
    const seen=new Set(), ids=new Set();
    return items.filter(p=>p && p.published===true && p.available!==false &&
      typeof p.id==='string' && /^[a-zA-Z0-9_-]{1,64}$/.test(p.id) &&
      typeof p.name==='string' && p.name.trim() && safeImage(p.image) && Array.isArray(p.tags))
      .sort((a,b)=>(Date.parse(b.takenAt)||0)-(Date.parse(a.takenAt)||0)||a.id.localeCompare(b.id))
      .filter(p=>{const key=p.photoHash||p.image;if(seen.has(key)||ids.has(p.id))return false;seen.add(key);ids.add(p.id);return true;});
  }
  function photoTournament(items){
    const list=photos(items).filter(p=>p.worldCup!==false);return list.length>=8?list.slice(0,8):[];
  }
  function recommendPhotos(items,type,limit=2){
    const list=photos(items), relevant=list.filter(p=>p.tags.includes(type));
    return [...relevant,...list.filter(p=>!relevant.includes(p))].slice(0,limit);
  }
  function recommend(products,type,limit=3){
    const list=published(products), relevant=list.filter(p=>p.tags.includes(type));
    return [...relevant,...list.filter(p=>!relevant.includes(p))].slice(0,limit);
  }
  function tournament(looks=LOOKS,random=Math.random){
    if(!Array.isArray(looks)||looks.length!==8||new Set(looks.map(x=>x.id)).size!==8)throw Error('8 unique looks required');
    let round=looks.slice(),next=[],index=0,winner=null,choices=0;
    for(let i=round.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[round[i],round[j]]=[round[j],round[i]];}
    return {state:()=>({pair:winner?[]:round.slice(index,index+2),round:round.length,choices,winner}),
      choose(id){if(winner)return false;const item=round.slice(index,index+2).find(v=>v.id===id);if(!item)return false;next.push(item);index+=2;choices++;
        if(index>=round.length){if(next.length===1){winner=next[0];}else{round=next;next=[];index=0;}}return true;}};
  }
  function shareUrl(base){
    const u=new URL(base);u.search='';u.hash='';u.searchParams.set('source','friend');return u.href;
  }
  function seasonal(date=new Date()){
    const m=Number(new Intl.DateTimeFormat('en-US',{month:'numeric',timeZone:'Asia/Seoul'}).format(date));
    return MONTHS[m-1];
  }
  function money(price){return Number(price).toLocaleString('ko-KR')+'원';}
  return {TYPES,BY_STYLE,LOOKS,MONTHS,classify,current,remember,published,recommend,tournament,photos,photoTournament,recommendPhotos,safeImage,shareUrl,seasonal,source,money};
})();
if(typeof module!=='undefined')module.exports=IziMarketing;
