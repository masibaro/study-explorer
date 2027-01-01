'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {page,json,sharedStorage,flush} = require('./browser-fixture.cjs');

const deploy = 'https://offline.invalid/class/course/';
const writeRequests = app => app.requests.filter(({body})=>body && body.action!=='lookup');
const clickText = (parent,text) => {
  const button=parent.querySelectorAll('button').find(b=>!b.hidden&&b.textContent.includes(text));
  assert.ok(button,`No button containing ${text}`);button.click();
};
function startLesson(app,subject='science',unit=0,stage=0) {
  app.find(`[data-tab="${subject}"]`).click();
  app.find(`[data-home-focus="unit-${subject}-${unit}"]`).parent.open=true;
  app.find(`[data-home-focus="stage-${subject}-${unit}-${stage}"]`).click();
  clickText(app.get('lesson'),'탐험 시작');
}
const scienceAnswers = app => new Map(app.run("banks.find(([s,i])=>s==='science'&&i===0)[2][3].trim().split('\\n').map(row=>row.split('|').slice(0,2))"));
function chooseAnswer(app,answer,correct=true) {
  const choices=app.get('lesson').querySelectorAll('.answer');
  const choice=choices.find(node=>!node.disabled&&(node.textContent.replace(/^\d+\. /,'')===answer)===correct);
  assert.ok(choice,'Expected an available choice');
  choice.click();
}
function server(profile) {
  const accounts=new Map();
  const fixture={
    profile,completedReviews:0,rejectComplete:false,reviewItem:null,
    account(id){
      if(!accounts.has(id))accounts.set(id,{profile:id,username:id,stars:{},play:{},games:{circuit:0,discoveries:[]}});
      return accounts.get(id);
    },
    reply(path,body){
      if(path==='session')return json(fixture.profile?fixture.account(fixture.profile):{profile:null});
      if(!body){
        if(path==='review')return json({items:fixture.reviewItem?[fixture.reviewItem]:[],upcoming:[],dueCount:1,scheduledTotal:1});
        if(path==='mistakes')return json({mistakes:[]});
      }
      if(body.profile!==fixture.profile)return json({error:'Wrong test profile',code:'device_connection_required'},401);
      const data=fixture.account(body.profile);
      if(path==='awards'){
        if(body.action==='lookup')return json({awarded:body.questions.map(()=>false)});
        data.stars[body.stage]=Math.max(data.stars[body.stage]||0,body.score);return json(data);
      }
      if(path==='stars'){Object.assign(data.stars,body.stars);return json(data);}
      if(path==='games'){
        if(body.play)Object.assign(data.play,body.play);
        if(body.circuit)data.games.circuit=body.circuit;
        return json(data);
      }
      if(path==='mistakes')return json({mistakes:[]});
      if(path==='review'){
        if(body.action==='complete'){
          if(fixture.rejectComplete)throw new TypeError('Test connection failed before a receipt');
          fixture.completedReviews++;
        }
        return json({});
      }
      throw new Error(`Unexpected test endpoint: ${path}`);
    }
  };
  return fixture;
}

test('a static subpath loads all 57 units and opens every stage without an API',async()=>{
  const app=await page('study.html');
  assert.equal(app.get('home').hidden,false,app.get('load-status').textContent);
  assert.equal(new Set(app.assets.filter(name=>name.startsWith('units/'))).size,57);
  app.run("Math.random=(()=>{let seed=314159;return ()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);})();");
  for(const [subject,count] of [['math',17],['science',12],['english',28]]){
    app.find(`[data-tab="${subject}"]`).click();
    assert.equal(app.get('categories').children.length,count);
    for(let unit=0;unit<count;unit++)for(let level=0;level<3;level++){
      startLesson(app,subject,unit,level);
      assert.equal(new Set(app.get('lesson').querySelectorAll('.answer').map(el=>el.textContent.replace(/^\d+\. /,''))).size,4,
        `No playable question: ${subject}:${unit}:${level}`);
      clickText(app.get('lesson'),'탐험 지도로');
    }
  }
  assert.deepEqual(app.errors,[]);
  assert.deepEqual(app.requests.map(r=>r.endpoint),['session']);

  const missing=await page('study.html',{missing:['units/unit-english-27.js']});
  assert.equal(missing.get('home').hidden,true);
  assert.equal(missing.get('load-status').getAttribute('role'),'alert');
  assert.match(missing.get('load-status').textContent,/unit-english-27\.js/);
});

test('guest stars survive reload and are copied only by the explicit import',async()=>{
  const storage=sharedStorage();
  const guest=await page('study.html',{storage});
  startLesson(guest);
  chooseAnswer(guest,scienceAnswers(guest).get(guest.get('lesson').querySelector('h3').textContent));
  assert.match(guest.get('rank').textContent,/게스트 1 \/ /);
  assert.deepEqual(writeRequests(guest),[]);
  const reopened=await page('study.html',{storage});
  assert.match(reopened.get('rank').textContent,/게스트 1 \/ /);
  assert.deepEqual(writeRequests(reopened),[]);
  const file=await page('study.html',{url:'file:///course/study.html'});
  assert.equal(file.get('home').hidden,false);
  assert.deepEqual(file.requests,[]);

  const api=server('alpha');
  const signedIn=await page('study.html',{storage,api:api.reply});
  assert.match(signedIn.get('rank').textContent,/⭐ 0 \/ /);
  assert.deepEqual(writeRequests(signedIn),[]);
  assert.equal(signedIn.get('merge-local').hidden,false);
  signedIn.get('merge-local').click();await flush();
  assert.deepEqual(writeRequests(signedIn),[{endpoint:'stars',body:{stars:{'science:0:0':1},profile:'alpha'}}]);
  assert.match(signedIn.get('rank').textContent,/⭐ 1 \/ /);
});

test('an English word game loads only the selected unit and plays without account writes',async()=>{
  const app=await page('play.html',{url:`${deploy}play.html?game=wordmatch&unit=27`});
  assert.deepEqual(app.assets.filter(name=>name.startsWith('units/')),['units/unit-english-27.js']);
  assert.match(app.get('sync-status').textContent,/자유 연습/);
  const meanings=new Map(app.run('game.levels[0][1].map(([word,meaning])=>[word,meaning])'));
  for(let i=0;i<meanings.size;i++){
    const word=app.get('work').querySelector('.word-prompt').textContent;
    clickText(app.get('work'),meanings.get(word));
    if(i<meanings.size-1)clickText(app.get('work'),'다음 단어');
  }
  assert.equal(app.get('result').dataset.ok,'true');
  assert.deepEqual(app.requests,[]);
  const missing=await page('play.html',{url:`${deploy}play.html?game=wordmatch&unit=28`});
  assert.equal(missing.get('game').hidden,true);
  assert.match(missing.get('title').textContent,/준비하지 못했어요/);
});

test('clock controls cross midnight forward and solar noon backward, and grade the period',async()=>{
  const storage=sharedStorage({'play-explorer-v1':'{"clock":1}'});
  const app=await page('play.html',{url:`file:///course/play.html?game=clock`,storage});
  for(let i=0;i<5;i++)clickText(app.get('work'),'+5분');
  assert.match(app.get('work').textContent,/오전 12시 15분 \(24시각: 0시 15분\)/);
  clickText(app.get('work'),'오전 → 오후');app.get('check').click();
  assert.equal(app.get('result').dataset.ok,'false');
  clickText(app.get('work'),'오후 → 오전');app.get('check').click();
  assert.equal(app.get('result').dataset.ok,'true');
  assert.equal(app.document.activeElement,app.get('next'));
  app.get('next').click();
  for(let i=0;i<7;i++)clickText(app.get('work'),'−5분');
  assert.match(app.get('work').textContent,/오전 11시 35분/);
  app.get('check').click();
  assert.equal(app.get('progress').value,3);
});

test('game progress is owned by its profile; prior unscoped saves are explicit imports',async()=>{
  const api=server('alpha');
  const storage=sharedStorage({'play-explorer-v1':'{"clock":3}','circuit-explorer-v1':'4'});
  const clock=await page('play.html',{api:api.reply,storage,url:`${deploy}play.html?game=clock`});
  const circuit=await page('circuit.html',{api:api.reply,storage});
  assert.equal(clock.get('progress').value,0);
  assert.equal(circuit.get('level-select').value,'0');
  assert.deepEqual(writeRequests(clock),[]);assert.deepEqual(writeRequests(circuit),[]);

  clock.navigator.onLine=false;
  for(let i=0;i<3;i++)clickText(clock.get('work'),'+1시간');
  for(let i=0;i<6;i++)clickText(clock.get('work'),'+5분');
  clock.get('check').click();
  assert.equal(clock.get('progress').value,1);
  assert.deepEqual(writeRequests(clock),[]);
  for(const [part,slot] of [['전지 (+ −)','-1:0'],['전구','0:0'],['전선','0:1']]){
    clickText(circuit.get('palette'),part);circuit.find(`[data-slot="${slot}"]`).click();
  }
  await flush();
  assert.equal(api.account('alpha').games.circuit,1);

  api.profile='beta';
  clock.emit('storage',{key:'study-explorer-ping',newValue:'{"type":"session"}'});
  circuit.emit('storage',{key:'study-explorer-ping',newValue:'{"type":"session"}'});
  await flush();
  assert.equal(clock.get('progress').value,0);
  assert.equal(circuit.get('level-select').value,'0');
  assert.deepEqual(writeRequests(clock),[]);
  assert.equal(writeRequests(circuit).length,1);
  clock.navigator.onLine=true;
  clock.get('import-guest').click();circuit.get('sync-current').click();await flush();
  assert.equal(api.account('beta').play.clock,3);
  assert.equal(api.account('beta').games.circuit,4);
  assert.equal(api.account('alpha').play.clock,undefined);

  api.profile='alpha';
  const reopened=await page('play.html',{api:api.reply,storage,url:`${deploy}play.html?game=clock`});
  assert.equal(reopened.get('progress').value,1);
  assert.equal(api.account('alpha').play.clock,1);
  assert.equal(writeRequests(reopened).length,1);
});

test('lesson writes survive reload, and an unconfirmed review is not called saved or blindly replayed',async()=>{
  const api=server('alpha'), storage=sharedStorage();
  const first=await page('study.html',{storage,api:api.reply});
  startLesson(first);first.navigator.onLine=false;
  const keys=scienceAnswers(first);
  for(let i=0;i<5;i++){
    const answer=keys.get(first.get('lesson').querySelector('h3').textContent);
    if(i===0)chooseAnswer(first,answer,false);
    chooseAnswer(first,answer);
    clickText(first.get('lesson'),i===4?'결과 보기':'다음 문제');
  }
  assert.deepEqual(writeRequests(first),[]);
  assert.match(first.get('progress-sync').textContent,/6개/);
  assert.match(first.get('lesson').textContent,/서버 저장은 아직 확인되지 않았어요/);

  api.profile='beta';
  const next=await page('study.html',{storage,api:api.reply});
  assert.deepEqual(writeRequests(next),[]);
  assert.equal(next.get('retry-progress').hidden,true);
  api.profile='alpha';
  const restored=await page('study.html',{storage,api:api.reply});
  const writes=writeRequests(restored);
  assert.deepEqual(writes.map(x=>x.body.action),['record','save','save','save','save','schedule']);
  assert.ok(writes.every(x=>x.body.profile==='alpha'));
  assert.equal(restored.get('retry-progress').hidden,true);
  api.reviewItem={id:'review-1',stage:'science:0:0',source:'due',box:1,question:writes.at(-1).body.questions[0]};
  api.rejectComplete=true;
  restored.get('daily-open').click();await flush();
  clickText(restored.get('lesson'),'복습 꾸러미 시작');
  chooseAnswer(restored,api.reviewItem.question.answer);await flush();
  assert.match(restored.get('progress-sync').textContent,/받았는지 확인하지 못했어요/);
  assert.match(restored.get('lesson').textContent,/서버 저장은 아직 확인되지 않았어요/);
  assert.equal(api.completedReviews,0);

  api.rejectComplete=false;
  let confirmations=0;
  const replay=await page('study.html',{storage,api:api.reply,confirm(){confirmations++;return true;}});
  assert.deepEqual(writeRequests(replay),[]);
  replay.get('retry-progress').click();await flush();
  assert.equal(confirmations,1);
  assert.equal(api.completedReviews,1);
  assert.equal(replay.get('retry-progress').hidden,true);
});

test('switching accounts while a lesson is open leaves its awards with the starting profile',async()=>{
  const api=server('alpha'), storage=sharedStorage();
  const app=await page('study.html',{storage,api:api.reply});
  startLesson(app);await flush();
  api.profile='beta';
  app.emit('storage',{key:'study-explorer-ping',newValue:'{"type":"session"}'});await flush();
  assert.match(app.get('account-name').textContent,/beta/);
  chooseAnswer(app,scienceAnswers(app).get(app.get('lesson').querySelector('h3').textContent));
  assert.deepEqual(writeRequests(app),[]);
  assert.match(app.get('award-progress').textContent,/시작한 별 계정에만/);
  api.profile='alpha';
  app.emit('storage',{key:'study-explorer-ping',newValue:'{"type":"session"}'});await flush();
  assert.deepEqual(writeRequests(app).map(({body})=>body.profile),['alpha']);
  assert.match(app.get('award-progress').textContent,/서버 저장 확인/);
});

test('removing a sequence or sorting choice keeps keyboard focus on the replacement control',async()=>{
  const sequence=await page('play.html',{url:`${deploy}play.html?game=food`});
  const part=sequence.get('work').querySelector('.choices').firstElementChild;
  part.click();
  const slot=sequence.get('work').querySelector('.slot-btn');slot.click();
  assert.equal(sequence.document.activeElement,part);
  const sorter=await page('play.html',{url:`${deploy}play.html?game=sort`});
  const bin=sorter.get('work').querySelector('.choices').firstElementChild;
  bin.click();
  sorter.get('work').querySelector('ol').firstElementChild.firstElementChild.click();
  assert.equal(sorter.document.activeElement,bin);
});

test('two tabs discovering different elements retain both and the report uses the same catalog',async()=>{
  const storage=sharedStorage();
  const a=await page('element.html',{storage});
  const b=await page('element.html',{storage});
  const study=await page('study.html',{storage});
  study.get('report-open').click();
  const discover=(app,name)=>{
    const card=app.get('grid').querySelectorAll('button').find(el=>el.getAttribute('aria-label').includes(name));
    card.click();card.click();
  };
  discover(a,'수소, H');discover(b,'산소, O');
  storage.deliver();
  const total=a.get('progress').max;
  assert.ok(total>49);
  const reopened=await page('element.html',{storage});
  for(const app of [a,b,reopened])assert.equal(app.get('count').textContent,`2 / ${total}`);
  assert.ok(study.get('lesson').textContent.includes(`2 / ${total}종`));
  const api=server('alpha');
  const signedIn=await page('element.html',{storage,api:api.reply});
  assert.equal(signedIn.get('count').textContent,`0 / ${total}`);
  signedIn.get('import-guest').click();
  assert.equal(signedIn.get('count').textContent,`2 / ${total}`);
  assert.deepEqual(writeRequests(signedIn),[]);
});
