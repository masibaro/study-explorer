// unit math 14 5 6
const chartTopics=[
  ['좋아하는 과일',['사과','포도','귤'],'명'],['읽은 책',['민준','서윤','하늘'],'권'],
  ['모은 스티커',['1반','2반','3반'],'장'],['심은 꽃',['장미','튤립','해바라기'],'송이']
];
function dataBasic(kind){
  if(kind===0){
    const [title,labels,unit]=pick(chartTopics), scale=pick([2,3,5,10]);
    const bars=[rand(2,8),rand(2,8),rand(2,8)];
    while(bars[0]===bars[1]&&bars[1]===bars[2])bars[2]=rand(2,8);
    const diagram=`[${title} · ■ 한 칸 = ${scale}${unit}]\n`+labels.map((l,i)=>`${l}: ${'■'.repeat(bars[i])} (${bars[i]}칸)`).join('\n');
    const summaryText=labels.map((l,i)=>`${l} ${bars[i]}칸`).join(', ');
    if(rand(0,1)===0){
      const sum=bars.reduce((a,b)=>a+b,0)*scale;
      return single(N(`${title} 막대그래프(${summaryText})에서 ■ 한 칸이 ${scale}${unit}일 때, 세 항목의 합계는 모두 몇 ${unit}인가요?`,sum,
        `칸 수 합은 ${bars.join(' + ')} = ${bars.reduce((a,b)=>a+b,0)}칸이고 한 칸이 ${scale}${unit}이므로 ${sum}${unit}이에요.`,diagram,
        {[bars.reduce((a,b)=>a+b,0)]:`칸 수 합에 한 칸의 크기 ${scale}${unit}을 곱해야 실제 수가 돼요!`},[bars.reduce((a,b)=>a+b,0)]));
    }
    const maxB=Math.max(...bars), minB=Math.min(...bars), diff=(maxB-minB)*scale;
    return single(N(`${title} 그래프(${summaryText})에서 ■ 한 칸이 ${scale}${unit}일 때 가장 많은 것과 가장 적은 것의 차이는 몇 ${unit}인가요?`,diff,
      `가장 많은 칸(${maxB}칸)과 가장 적은 칸(${minB}칸)의 차이는 ${maxB-minB}칸이므로 ${(maxB-minB)*scale}${unit}이에요.`,diagram));
  }
  if(kind===1){
    const avg=rand(8,32), d1=rand(1,6), d2=rand(1,5);
    const list=shuffle([avg-d1,avg+d1,avg-d2,avg+d2]);
    const sum=list.reduce((a,b)=>a+b,0);
    return single(N(`네 번의 기록이 ${list.join(', ')}일 때 평균은 얼마인가요?`,avg,
      `모두 더하면 ${sum}이고 자료가 4개이므로 ${sum} ÷ 4 = ${avg}이에요.`,
      `합계 (${list.join(' + ')} = ${sum}) ÷ 4개 = 평균 □`,
      {[sum]:`${sum}은(는) 네 기록의 합계예요! 자료 수 4로 나누어야 평균이 나와요.`},[sum]));
  }
  const a=rand(12,48), b=pick(range(12,48).filter(x=>x!==a));
  const pic=n=>`${'●'.repeat(Math.floor(n/10))}${'○'.repeat(n%10)}`;
  const diagram=`[그림그래프 · ● = 10명, ○ = 1명]\n가 모둠: ${pic(a)}\n나 모둠: ${pic(b)}`;
  return single(N(`그림그래프(● 10명, ○ 1명)에서 가 모둠(● ${Math.floor(a/10)}개·○ ${a%10}개)과 나 모둠(● ${Math.floor(b/10)}개·○ ${b%10}개)을 합치면 모두 몇 명인가요?`,a+b,
    `가 모둠은 ${a}명, 나 모둠은 ${b}명이므로 합치면 ${a+b}명이에요.`,diagram,
    {[Math.floor(a/10)+a%10+Math.floor(b/10)+b%10]:`큰 동그라미 ● 한 개는 1명이 아니라 10명이에요!`},
    [Math.floor(a/10)+a%10+Math.floor(b/10)+b%10]));
}
function dataDeep(kind){
  if(kind===0){
    const n=rand(3,8), avg=rand(11,45), item=pick(['책','줄넘기','스티커','구슬']);
    return single(N(`모둠 친구 ${n}명이 모은 ${item} 수의 평균이 ${avg}개예요. ${n}명이 모은 ${item}은 모두 몇 개인가요?`,n*avg,
      `평균 × 자료 수 = 전체 합계이므로 ${avg} × ${n} = ${n*avg}개예요.`,'',
      {[avg+n]:`전체 합계는 평균에 사람 수 ${josa(n,'을/를')} 곱해서 구해요!`},[avg+n]));
  }
  if(kind===1){
    const target=rand(78,96), a=target-rand(2,8), b=target+rand(1,5), c=target-rand(1,6);
    const needed=4*target-(a+b+c);
    return single(N(`세 번의 퀴즈 점수가 ${a}점, ${b}점, ${c}점이에요. 네 번의 평균이 ${target}점이 되려면 네 번째 퀴즈에서 몇 점을 받아야 하나요?`,needed,
      `네 번 점수의 합이 ${target} × 4 = ${4*target}점이어야 해요. ${4*target} − (${a} + ${b} + ${c}) = ${needed}점이에요.`,
      `(${a} + ${b} + ${c} + □) ÷ 4 = ${target}점`));
  }
  if(kind===2){
    const start=rand(10,22), changes=shuffle([rand(1,3),rand(4,7),rand(8,12)]);
    const vals=[start,start+changes[0],start+changes[0]+changes[1],start+changes[0]+changes[1]+changes[2]];
    const slots=['1일→2일','2일→3일','3일→4일'], maxIdx=changes.indexOf(Math.max(...changes));
    const diagram=`꺾은선 기록: 1일(${vals[0]}cm) ─ 2일(${vals[1]}cm) ─ 3일(${vals[2]}cm) ─ 4일(${vals[3]}cm)`;
    return single(step(`강낭콩 키 기록(1일 ${vals[0]}cm, 2일 ${vals[1]}cm, 3일 ${vals[2]}cm, 4일 ${vals[3]}cm)에서 가장 많이 자란 구간은 언제인가요?`,slots[maxIdx],
      [...slots,'모두 똑같이 자랐어요'],
      `구간별 자란 길이는 ${changes.map((c,i)=>`${slots[i]}: ${c}cm`).join(', ')}이므로 ${slots[maxIdx]}에 가장 많이 자랐어요.`,diagram));
  }
  const n=rand(4,8), prevAvg=rand(15,40), diff=rand(1,5)*n, higher=rand(0,1)===1;
  const last=higher?prevAvg+diff:Math.max(0,prevAvg-diff), newAvg=((n-1)*prevAvg+last)/n;
  return single(N(`${n-1}명의 기록 평균이 ${prevAvg}점이었는데, 마지막 친구가 ${last}점을 받아 모두 ${n}명이 되었어요. ${n}명의 새 평균은 몇 점인가요?`,newAvg,
    `처음 ${n-1}명의 합계는 ${(n-1)*prevAvg}점이고 ${last}점을 더하면 ${(n-1)*prevAvg+last}점이에요. ${josa(n,'으로/로')} 나누면 ${newAvg}점이에요.`,'',
    {[Math.round((prevAvg+last)/2)]:`이전 평균과 새 점수만 둘로 나누면 안 돼요! ${n-1}명의 총합 ${(n-1)*prevAvg}점에 ${last}점을 더한 뒤 ${josa(n,'으로/로')} 나누어요.`},
    [Math.round((prevAvg+last)/2)]));
}
registerMath(14, ['자료와 그래프 · 평균',`📊 그래프는 자료를 한눈에 비교하게 해 주고, 평균은 자료의 대표값을 알려 줘요.

• 막대그래프는 막대의 길이로 많고 적음을 한눈에 비교하기 좋아요. 눈금 한 칸의 크기를 먼저 확인해요.
• 꺾은선그래프는 시간에 따라 변하는 모습을 살피기 좋아요. 선이 가파를수록 변화가 커요.
• 평균은 여러 자료의 값을 고르게 한 수예요. (자료 값의 합계) ÷ (자료의 수)로 구해요.
• 거꾸로 (전체 합계) = (평균) × (자료의 수)로도 구할 수 있어요.

💡 그래프를 읽을 때는 '한 칸이 몇을 나타내는지'부터 꼭 살펴요.`, '평균과 자료의 수로 전체 합계를 구해 숨은 값을 찾아봐요.',dataBasic,3,dataDeep,4]);

function contestMath14(kind){
  if(kind===0){
    const n=rand(4,8), stepDiff=rand(1,5), delta=stepDiff*n, real=rand(45,88), wrong=real-delta, wrongAvg=rand(60,85);
    return single(N(`${n}개 수의 평균을 구하는데 ${real}을 잘못 보고 ${josa(wrong,'으로/로')} 계산했더니 평균이 ${wrongAvg}이 되었어요. 바르게 계산한 평균은 얼마인가요?`,wrongAvg+stepDiff,
      `원래보다 ${delta}만큼 작게 더했으므로 전체 합계에 ${delta}을 더해야 해요. 평균은 ${delta} ÷ ${n} = ${stepDiff}만큼 커져 ${wrongAvg+stepDiff}이에요.`));
  }
  if(kind===1){
    const a=rand(2,5), b=rand(2,5), k=rand(2,6), m1=rand(60,85), m2=m1+k*(a+b);
    const ans=(a*m1+b*m2)/(a+b);
    return single(N(`가 모둠 ${a}명의 평균은 ${m1}점이고, 나 모둠 ${b}명의 평균은 ${m2}점이에요. 두 모둠 ${a+b}명 전체의 평균은 몇 점인가요?`,ans,
      `전체 점수 합은 ${a}×${m1} + ${b}×${m2} = ${a*m1+b*m2}점이고 전체 인원 ${a+b}명으로 나누면 ${ans}점이에요.`));
  }
  const midAvg=rand(20,50), lo=rand(5,midAvg-5), hi=rand(midAvg+5,midAvg+25);
  const sum5=3*midAvg+lo+hi;
  return single(N(`다섯 수 중 가장 큰 수 ${josa(hi,'과/와')} 가장 작은 수 ${josa(lo,'을/를')} 뺀 나머지 세 수의 평균이 ${midAvg}이에요. 다섯 수 전체의 합은 얼마인가요?`,sum5,
    `나머지 세 수의 합은 ${midAvg} × 3 = ${3*midAvg}이고, 여기에 ${lo}과(와) ${hi}을 더하면 ${sum5}이에요.`));
}
registerContest('math', 14, '잘못 본 값의 차이와 모둠별 총합으로 평균을 추론해요.', contestMath14, 3);
