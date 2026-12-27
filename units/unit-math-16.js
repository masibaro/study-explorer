// unit math 16 5 6
const pctBases=[4,5,10,20,25,50];
function ratioBasic(kind){
  if(kind===0){
    const b=rand(4,16), a=rand(1,b-1), rev=frac(b,a);
    return single(F(`전체 ${b}칸 중 색칠한 칸이 ${a}칸이에요. 전체에 대한 색칠한 칸 수의 비율을 기약분수로 나타내면?`,a,b,
      `기준량(전체) ${b}이 분모, 비교하는 양 ${a}이 분자가 되어 ${a}/${b} = ${frac(a,b)}이에요.`,
      barDiagram(a,b,`전체 ${b}칸 중 ${a}칸`),
      {[rev]:`'~에 대한'이 붙은 전체(${b})가 기준량이 되어 분모(아래)에 들어가야 해요!`},[rev]));
  }
  if(kind===1){
    const base=pick(pctBases), part=rand(1,base-1), pct=part*100/base;
    return single(N(`비율 ${josa(`${part}/${base}`,'을/를')} 백분율(%)로 나타내면 몇 %인가요?`,pct,
      `백분율은 기준량을 100으로 볼 때의 비율이에요. (${part} ÷ ${base}) × 100 = ${pct}%예요.`,
      `${part}/${base} = □/100 = □%`,
      part!==pct?{[part]:`분모가 ${base}이므로 분모·분자에 ${100/base}을 곱해 기준량을 100으로 맞춰야 해요!`}:null,[part]));
  }
  const stepUnit=pick([2,4,5,10]), total=stepUnit*rand(5,25), pct=pick([10,20,25,30,40,50,60,75,80]);
  if(total*pct%100!==0)return ratioBasic(2);
  const ans=total*pct/100;
  return single(N(`전체 학생 ${total}명 중 ${pct}%가 체험 학습을 신청했어요. 신청한 학생은 몇 명인가요?`,ans,
    `${total} × (${pct}/100) = ${ans}명이에요.`,'',
    total-ans!==ans?{[total-ans]:`${total-ans}명은 신청하지 않은 남은 학생 수예요!`}:null,[total-ans]));
}
const saltCombos=[[10,90],[15,85],[20,80],[25,75],[30,170],[40,160],[50,150],[60,240],[45,255],[36,264],[12,188],[24,176],[35,215],[18,182],[48,352],[75,225]];
function ratioDeep(kind){
  if(kind===0){
    const price=rand(2,25)*1000, rate=pick([10,15,20,25,30,40]), off=price*rate/100, pay=price-off;
    return single(step(`정가가 ${price}원인 책을 ${rate}% 할인받아 사려고 해요. 실제로 내야 하는 금액은 몇 원인가요?`,pay,
      [off,price-rate*100,pay+1000,Math.max(100,pay-1000),pay+500,pay+2000],
      `할인 금액은 ${price} × ${rate}/100 = ${off}원이고, 정가에서 빼면 ${price} − ${off} = ${pay}원을 내요.`,
      `정가 ${price}원 − 할인(${rate}% = ${off}원) = 내는 돈 □원`,
      {[off]:`${off}원은 깎아 주는 할인 금액이에요! 정가 ${price}원에서 ${off}원을 뺀 금액을 구해 보세요.`}));
  }
  if(kind===1){
    const [salt,water]=pick(saltCombos), total=salt+water, pct=salt*100/total;
    const wrongWater=Math.round(salt*100/water);
    return single(N(`소금 ${salt}g을 물 ${water}g에 모두 녹여 소금물을 만들었어요. 이 소금물의 진하기는 몇 %인가요?`,pct,
      `소금물 전체 무게는 ${salt} + ${water} = ${total}g이에요. (${salt} ÷ ${total}) × 100 = ${pct}%예요.`,
      `소금물 = 소금(${salt}g) + 물(${water}g) = ${total}g`,
      wrongWater!==pct?{[wrongWater]:`물 무게(${water}g)가 아니라 소금+물을 합친 '소금물 전체 무게(${total}g)'로 나누어야 해요!`}:null,[wrongWater]));
  }
  if(kind===2){
    const [a,b]=pick(proper), k=rand(2,9);
    const ans=`${a} : ${b}`;
    return single(step(`비 ${a*k} : ${josa(b*k,'을/를')} 가장 간단한 자연수의 비로 나타내면?`,ans,
      [`${b} : ${a}`,`${a*2} : ${b*2}`,`${a} : ${b*k}`],
      `전항과 후항을 최대공약수 ${josa(k,'으로/로')} 나누면 ${ans}예요.`,'',
      {[`${b} : ${a}`]:`앞뒤 순서(전항과 후항)가 바뀌지 않도록 그대로 나누어야 해요!`}));
  }
  const [a,b]=pick(proper), unit=rand(2,15), total=(a+b)*unit;
  return single(N(`사탕 ${total}개를 민준이와 서윤이가 ${a} : ${b}의 비로 나누어 가져요. 민준이(앞사람)는 몇 개를 가지나요?`,a*unit,
    `전체를 ${a} + ${b} = ${a+b}묶음으로 보면 민준이는 ${total} × ${a}/${a+b} = ${a*unit}개를 가져요.`,
    `전체 ${total}개 → [${a}묶음 : ${b}묶음] (모두 ${a+b}묶음)`,
    {[b*unit]:`${b*unit}개는 뒷사람(서윤이)의 몫이에요! 앞사람(${a}묶음)의 몫을 확인해요.`},[b*unit]));
}
registerMath(16, ['비와 비율 · 백분율',`⚖️ 비와 비율은 두 양을 배 관계로 비교할 때 써요.

• '3 대 5'는 3 : 5로 쓰고, 기준량(뒤에 있는 5)에 대한 비교하는 양(3)의 비율은 3/5 = 0.6이에요.
• 백분율(%)은 기준량을 100으로 바꾼 비율이에요. 3/5 = 60/100 = 60%예요.
• 소금물의 진하기(%) = (소금의 양 ÷ 소금물 전체 양) × 100이에요. 분모는 물이 아니라 '소금 + 물'이에요!
• 비례배분은 전체를 주어진 비의 합만큼으로 나누어 각각 몫을 구해요.

💡 '~에 대한'이 붙은 쪽이 기준량(분모)이 된다는 점을 기억해요.`, '할인 가격, 용액의 진하기, 비례배분을 실생활 상황에 적용해요.',ratioBasic,3,ratioDeep,4]);

function contestMath16(kind){
  if(kind===0){
    const pairs=[[15,100,200],[20,100,150],[30,150,150],[24,100,200],[18,100,200],[40,200,200],[25,100,150],[12,100,100],[36,150,150],[45,150,300]];
    const [s,orig,added]=pick(pairs);
    const k=rand(1,4), sScaled=s*k, origScaled=orig*k, addScaled=added*k;
    const origPct=sScaled*100/origScaled, newPct=sScaled*100/(origScaled+addScaled);
    return single(N(`진하기가 ${origPct}%인 소금물 ${origScaled}g에 순수한 물 ${addScaled}g을 더 넣었어요. 새로 만든 소금물의 진하기는 몇 %인가요?`,newPct,
      `녹아 있는 소금은 ${origScaled} × ${origPct}/100 = ${sScaled}g으로 변하지 않아요. 전체 소금물이 ${origScaled+addScaled}g이 되었으므로 (${sScaled} ÷ ${origScaled+addScaled}) × 100 = ${newPct}%예요.`));
  }
  if(kind===1){
    const a=rand(1,4), b=rand(2,5), c=rand(1,5);
    if(a===b||b===c)return contestMath16(1);
    const unit=rand(2,12), total=(a+b+c)*unit;
    return single(N(`가, 나, 다 세 사람이 구슬 ${total}개를 나누어 가져요. 가 : 나 = ${a} : ${b}이고 나 : 다 = ${b} : ${c}일 때, 다는 몇 개를 가지나요?`,c*unit,
      `세 사람의 비를 이으면 가 : 나 : 다 = ${a} : ${b} : ${c}이에요. 전체 ${a+b+c}묶음 중 다는 ${c}묶음이므로 ${c*unit}개예요.`));
  }
  const rate=pick([10,20,25,30,40,50]), orig=rand(2,25)*1000, paid=orig*(100-rate)/100;
  return single(N(`어떤 운동화를 정가에서 ${rate}% 할인받아 ${paid}원을 내고 샀어요. 할인받기 전 원래 정가는 몇 원인가요?`,orig,
    `낸 금액 ${paid}원은 정가의 ${100-rate}%예요. 정가는 ${paid} ÷ ${100-rate} × 100 = ${orig}원이에요.`));
}
registerContest('math', 16, '변하지 않는 소금의 양과 기준량(정가·연비)을 먼저 찾아요.', contestMath16, 3);
