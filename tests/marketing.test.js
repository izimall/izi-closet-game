const test=require('node:test');
const assert=require('node:assert/strict');
const m=require('../src/marketing.js');
const memory=()=>{let raw=null;return {getItem(){return raw},setItem(k,v){raw=v}}};
test('selected style is the fallback; two preference choices can override',()=>{
  assert.equal(m.classify('dress'),'lovely');
  assert.equal(m.classify('knit',['modern','modern']),'modern');
  assert.equal(m.classify('jeans',['lovely','daily']),'trendy');
  assert.equal(m.classify('dress',['__proto__','not_valid']),'lovely');
});
test('collection completion records three styles; best score and participation days preserved',()=>{
  const storage=memory();const date=new Date('2026-12-19T07:00:00Z');
  m.remember(storage,'dress',40,date);m.remember(storage,'knit',400,date);m.remember(storage,'jeans',100,date);
  const rec=m.remember(storage,'dress',200,date);
  assert.equal(rec.best,400);assert.equal(rec.played,4);assert.equal(rec.collection.length,3);assert.equal(rec.days,1);
  assert.equal(m.remember(storage,'dress',90,new Date('2026-12-20T07:00:00Z')).days,2);
});
test('invalid scores and style do not mutate records; storage errors handled',()=>{
  const store=memory();assert.equal(m.remember(store,'dress',501).played,0);assert.equal(m.remember(store,'bad',250).played,0);
  assert.deepEqual(m.current({getItem(){throw Error('blocked')}}).collection,[]);
});
test('only published, available, complete, safely imaged products shown',()=>{
  const base={id:'a',name:'샘플',image:'images/a.webp',price:30000,tags:['lovely'],available:true,published:true};
  const a=m.published([base,{...base,id:'b',available:false},{...base,id:'c',published:false},{...base,id:'d',image:'javascript:alert(1)'},{...base,id:'e',price:null}]);
  assert.equal(a.length,1);assert.equal(m.published([]).length,0);
  assert.equal(m.safeImage('images/../bad.png'),false);
});
test('recommendation prioritizes selected style; fills only eligible products',()=>{
  const base={name:'샘플',image:'images/a.webp',price:30000,available:true,published:true};
  assert.deepEqual(m.recommend([{...base,id:'b',tags:['daily']},{...base,id:'a',tags:['lovely']},{...base,id:'c',tags:['lovely'],available:false}],'lovely').map(x=>x.id),['a','b']);
});
test('world cup takes seven picks and returns one winner, rejects invalid picks',()=>{
  const t=m.tournament(m.LOOKS,()=>0.5);
  assert.equal(t.choose('bad'),false);const seen=[];
  for(let i=0;i<7;i++){const state=t.state();assert.equal(state.choices,i);assert.equal(state.pair.length,2);seen.push(state.round);assert.equal(t.choose(state.pair[0].id),true);}
  assert.deepEqual(seen,[8,8,8,8,4,4,2]);assert.ok(t.state().winner);assert.equal(t.choose(t.state().winner.id),false);
});
test('challenge URL strips unrelated parameters and personal data',()=>{
  assert.equal(m.shareUrl('https://example.com/?name=abc#secret'),'https://example.com/?source=friend');
  assert.equal(m.source('?source=qr_door'),'qr_door');assert.equal(m.source('?source=someone'),'direct');
});
test('seasonal theme uses Korean calendar month',()=>{
  assert.equal(m.seasonal(new Date('2026-12-31T15:00:00Z')),'새해 옷장');
});
test('actual photos are newest-first and duplicates/private/sold-out entries excluded',()=>{
 const base={name:'테스트용',image:'images/a.webp',tags:[],published:true};
 const input=[{...base,id:'old',photoHash:'same',takenAt:'2026-12-01'},
 {...base,id:'new',photoHash:'same',takenAt:'2026-12-19'},
 {...base,id:'mid',image:'images/b.webp',takenAt:'2026-12-18'},
 {...base,id:'private',published:false},{...base,id:'sold',available:false}];
 assert.deepEqual(m.photos(input).map(x=>x.id),['new','mid']);
 assert.equal(m.photoTournament(input).length,0);
 const pool=Array.from({length:9},(_,i)=>({...base,id:'p'+i,image:'images/p'+i+'.webp',takenAt:'2026-12-'+String(i+10)}));
 const picks=m.photoTournament(pool);
 assert.equal(picks.length,8);assert.equal(new Set(picks.map(x=>x.id)).size,8);assert.equal(picks[0].id,'p8');
 const t=m.tournament(picks,()=>.5);for(let i=0;i<7;i++)assert.ok(t.choose(t.state().pair[0].id));assert.ok(t.state().winner);
});
test('December real photo catalog: 9 showroom items, 8 distinct real photo contenders and all 14 images',()=>{
 const fs=require('node:fs'),path=require('node:path'),catalog=require('../src/catalog.js');
 const showroom=m.photos(catalog),pool=m.photoTournament(catalog);
 assert.equal(showroom.length,9);
 assert.deepEqual(showroom.slice(0,3).map(x=>x.id),['beige-vest','purple-knit','green-top']);
 assert.equal(pool.length,8);assert.equal(new Set(pool.map(x=>x.photoHash)).size,8);
 assert.ok(pool.every(x=>x.worldCup===true && !x.image.endsWith('-guide.webp')));
 const images=showroom.flatMap(x=>[x.image,...x.gallery]);
 assert.equal(new Set(images).size,14);
 for(const img of images)assert.ok(fs.existsSync(path.resolve(__dirname,'..',img)),img);
 for(const type of Object.keys(m.TYPES)){const rec=m.recommendPhotos(catalog,type);assert.equal(rec.length,2);assert.ok(rec.every(x=>x.tags.includes(type)));}
 const t=m.tournament(pool,()=>.25);const rounds=[];
 for(let i=0;i<7;i++){const state=t.state();rounds.push(state.round);assert.ok(t.choose(state.pair[0].id));}
 assert.deepEqual(rounds,[8,8,8,8,4,4,2]);assert.ok(t.state().winner);
});
