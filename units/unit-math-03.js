// unit math 3 5 8
function factors(kind){
  if(kind===0){const n=pick(divisorPool),ds=divisors(n), d=pick(ds.slice(1,-1));return single(step(`${n}의 약수인 수를 찾아요.`,d,shuffle(range(2,n+2).filter(x=>n%x!==0)),`${n} ÷ ${d} = ${josa(n/d,'으로/로')} 나누어떨어져요. 약수는 ${ds.join(', ')}예요.`));}
  const [a,b]=pick(kind===1?smallPairs:commonPairs), answer=kind===1?lcm(a,b):gcd(a,b);
  const confused=kind===1?gcd(a,b):lcm(a,b);
  return single(N(`${josa(a,'과/와')} ${b}의 ${kind===1?'최소공배수':'최대공약수'}는?`,answer,
    kind===1?`${josa(answer,'은/는')} ${josa(a,'과/와')} ${b}의 배수에 처음으로 함께 나오는 수예요.`:`${a}의 약수와 ${b}의 약수를 비교하면 함께 나오는 수 중 가장 큰 수가 ${answer}예요.`,'',
    {[confused]:kind===1?`${josa(confused,'은/는')} 공약수 쪽이에요! 두 수를 배수로 늘려 처음 만나는 공배수를 찾아보세요.`:`${josa(confused,'은/는')} 공배수예요! 두 수를 공통으로 나누는 가장 큰 약수를 찾아보세요.`},[confused]));
}
const countDivisorPool = range(8,72).filter(n=>divisors(n).length>=3&&divisors(n).length<=12);
function factorsDeep(kind){
  const [a,b]=pick(kind===1?commonPairs:smallPairs), m=lcm(a,b);
  if(kind===0)return single(N(`${pick(['두 종','두 알람','두 전등'])}이 각각 ${a}분, ${b}분마다 작동해요. 지금 함께 작동했다면 몇 분 뒤 처음으로 다시 만날까요?`,m,`두 간격의 최소공배수 ${m}분 뒤 다시 만나요.`,
    `간격 A: ${a}분, ${2*a}분, …\n간격 B: ${b}분, ${2*b}분, …`,{[a*b]:m!==a*b?`${a*b}분도 함께 울리지만, 그보다 먼저 만나는 최소공배수가 있어요!`:''},[a*b]));
  if(kind===1)return single(N(`${pick(supplies.filter(item=>item!=='연필'))} ${a}개와 연필 ${b}개를 종류별로 똑같이 나누어 봉지에 남김없이 담아요. 최대 몇 봉지?`,gcd(a,b),`봉지 수는 ${josa(a,'과/와')} ${b}의 공약수여야 해요. 가장 큰 것은 ${gcd(a,b)}예요.`));
  if(kind===2){
    const n=pick(countDivisorPool), ds=divisors(n), c=ds.length;
    const square=Number.isInteger(Math.sqrt(n));
    return single(N(`${n}의 약수는 모두 몇 개?`,c,
      `${n}의 약수는 ${ds.join(', ')}이므로 모두 ${c}개예요.${square?` (${Math.sqrt(n)} × ${Math.sqrt(n)}처럼 같은 수끼리 곱해지는 수가 있어 홀수 개예요.)`:''}`,'',
      square?{[c+1]:`${Math.sqrt(n)} × ${Math.sqrt(n)} = ${n}에서 ${josa(Math.sqrt(n),'은/는')} 한 번만 세어야 해요!`}:{[c-2]:`1과 자기 자신(${n})도 약수에 꼭 넣었는지 확인해 보세요!`},
      [c+1,Math.max(2,c-1),Math.max(2,c-2),c+2]));
  }
  if(kind===3)return single(N(`이빨이 ${a}개와 ${b}개인 톱니바퀴의 맞물린 이빨에 표시했어요. 표시끼리 다시 만날 때까지 ${a}개짜리는 몇 바퀴?`,m/a,`${m}개의 이빨이 지날 때 처음 다시 맞물려요. ${m} ÷ ${a} = ${m/a}바퀴예요.`,'',
    {[m]:`${m}개는 지나간 이빨 수예요! 이빨 수 ${josa(a,'으로/로')} 나누어야 바퀴 수가 나와요.`},[m,m/b]));
  const r=rand(1,Math.min(a,b)-1);return single(N(`${josa(a,'으로/로')} 나눠도 ${josa(b,'으로/로')} 나눠도 ${josa(r,'이/가')} 남는 수 중 ${Math.max(a,b)}보다 큰 가장 작은 수는?`,m+r,`${josa(r,'을/를')} 빼면 양쪽으로 나누어떨어져요. 최소공배수 ${m}에 ${josa(r,'을/를')} 더해요.`,'',
    {[m]:`최소공배수 ${m}은(는) 나누어떨어지는 수예요. 나머지 ${josa(r,'이/가')} 남으려면 ${josa(r,'을/를')} 더해야 해요!`,[m-r]:`${josa(r,'을/를')} 빼면 나머지가 달라져요. 최소공배수에 ${josa(r,'을/를')} 더해 보세요!`},[m,m-r]));
}
registerMath(3, ['약수와 배수',`🔎 약수와 배수는 곱셈과 나눗셈으로 이어져요.

• 12 = 3 × 4예요. 12를 나머지 없이 나누는 3과 4는 12의 약수예요. 12의 약수는 1, 2, 3, 4, 6, 12예요.
• 3의 배수는 3, 6, 9, 12, …처럼 3을 1배, 2배, 3배 한 수예요.
• 4와 6의 공배수 중 가장 작은 수는 12예요. 이것이 최소공배수예요.
• 8과 12의 공약수는 1, 2, 4이고 그중 가장 큰 수 4가 최대공약수예요.

💡 약수는 짝을 지어 곱해서 찾고, 배수는 곱셈표를 차례로 써서 찾아요.`, '함께 반복되는 때에는 공배수, 똑같이 나누는 데에는 공약수를 써요.',factors,3,factorsDeep,5]);

function contestMath3(kind){
  const a=rand(3,15), b=rand(3,15), g=gcd(a,b), m=lcm(a,b);
  if(kind===0) return single(N(`빨간 리본 ${a}개와 파란 리본 ${b}개를 남김없이 똑같은 묶음으로 나눠요. 묶음 수는 최대 몇 개인가요?`,g,`묶음 수는 ${a}와 ${b}의 공약수여야 해요. 가장 큰 공약수는 ${g}예요.`));
  if(kind===1) return single(N(`두 종이 지금 함께 울렸어요. 하나는 ${a}분마다, 다른 하나는 ${b}분마다 울려요. 지금을 빼고 두 번째로 함께 울리는 때는 몇 분 뒤인가요?`,2*m,`${a}와 ${b}의 최소공배수인 ${m}분마다 함께 울려요. 두 번째는 ${m}×2=${2*m}분 뒤예요.`));
  const r=rand(1,Math.min(a,b)-1);
  return single(N(`구슬을 ${a}개씩 또는 ${b}개씩 나누면 각각 ${r}개가 남고, 구슬은 ${r}개보다 많아요. 구슬은 적어도 몇 개인가요?`,m+r,`조건의 구슬 수에서 ${r}을 빼면 양의 공배수여야 하므로 최소는 ${m}+${r}=${m+r}개예요.`));
}
registerContest('math', 3, '공약수와 공배수로 조건을 확인해요.', contestMath3, 3);
