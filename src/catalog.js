const winterCatalog = (() => {
  const products = [
    { id: 'IZI-W01', name: '올리브 니트 코디', category: '니트', colors: '올리브', tags: ['daily', 'classic'], photos: ['olive-knit'] },
    { id: 'IZI-W02', name: '파스텔 터틀넥 니트', category: '니트', colors: '라이트 블루 · 핑크', tags: ['lovely', 'daily'], photos: ['pastel-knits', 'pink-knit'] },
    { id: 'IZI-W03', name: '네이비 울 재킷', category: '아우터', colors: '네이비', tags: ['modern', 'classic'], photos: ['navy-jacket-cream', 'navy-jacket-purple'] },
    { id: 'IZI-W04', name: '베이지 양털 패딩 조끼', category: '아우터', colors: '베이지', tags: ['daily', 'classic'], photos: ['fleece-vest'] },
    { id: 'IZI-W05', name: '퍼플 터틀넥 니트 코디', category: '니트', colors: '퍼플', tags: ['lovely', 'trendy'], photos: ['purple-knit'] },
    { id: 'IZI-W06', name: '블랙 재킷과 와이드 데님', category: '데님', colors: '블랙 · 진청', tags: ['trendy', 'modern'], photos: ['black-shearling'] },
    { id: 'IZI-W07', name: '그린 하이넥과 네이비 팬츠', category: '기타', colors: '그린 · 네이비', tags: ['modern', 'trendy'], photos: ['green-top'] },
    { id: 'IZI-W08', name: '블루 머플러와 아이보리 니트', category: '니트', colors: '블루 · 아이보리', tags: ['lovely', 'daily'], photos: ['blue-scarf-look'] },
  ];
  const tastes = {
    lovely: { name: '러블리형', description: '부드러운 색감과 사랑스러운 실루엣을 좋아해요.' },
    daily: { name: '데일리형', description: '편안하게 자주 입을 수 있는 일상 코디를 좋아해요.' },
    modern: { name: '모던형', description: '깔끔하고 세련된 조합을 좋아해요.' },
    trendy: { name: '트렌디형', description: '개성 있는 실루엣과 데님 코디를 좋아해요.' },
    classic: { name: '클래식형', description: '차분하고 우아한 기본 스타일을 좋아해요.' },
  };
  const questions = [
    { label: '오늘 어떤 느낌으로 입고 싶나요?', options: ['사랑스러운', '편안한', '깔끔한', '개성 있는', '우아한'] },
    { label: '가장 자주 입는 코디는 무엇인가요?', options: ['스커트', '니트와 팬츠', '재킷과 슬랙스', '데님', '코트와 셔츠'] },
  ];
  function tasteFor(first, answers) {
    const choices = [first, ...answers.filter(Boolean)];
    const points = new Map([[first, 2]]);
    for (const answer of choices.slice(1)) points.set(answer, (points.get(answer) ?? 0) + 1);
    const max = Math.max(...points.values());
    return points.get(first) === max ? first : choices.reverse().find((choice) => points.get(choice) === max);
  }
  function recommend(taste, category) {
    const related = products.filter((product) => product.tags.includes(taste));
    const similar = products.filter((product) => product.category === category);
    return [...new Set([...related, ...similar, ...products])].slice(0, 2);
  }
  return { products, tastes, questions, tasteFor, recommend };
})();
