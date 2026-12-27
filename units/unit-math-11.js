// unit math 11 5 8
function decimal(kind){
  const a=rand(1,99),b=rand(1,99);
  if(kind===0)return single(N(`${fixed(a)}에는 0.1이 몇 개 들어 있나요?`,a,`1은 0.1이 10개예요. 모두 세면 ${a}개예요.`,
    a<=15?`0 ${'─┼'.repeat(a)} (${fixed(a)} = 0.1이 ${a}칸)`:'',
    a>=10?{[a%10]:`소수점 앞의 자연수 ${Math.floor(a/10)}에도 0.1이 ${Math.floor(a/10)*10}개 들어 있어요!`}:null,a>=10?[a%10]:[]));
  if(kind===1)return single(step(`${josa(fixed(a),'과/와')} ${josa(fixed(b),'을/를')} 비교하면?`,a===b?'같아요':a>b?'왼쪽이 커요':'오른쪽이 커요',['같아요','왼쪽이 커요','오른쪽이 커요','비교할 수 없어요'],`0.1 단위로 세면 각각 ${a}개, ${b}개예요.`));
  return single(D(`${fixed(a)} + ${josa(fixed(b),'은/는')}?`,a+b,`0.1이 ${a}개와 ${b}개 있으므로 합치면 ${a+b}개예요.`));
}
function decimalDeep(kind){
  const a=rand(1,85),b=rand(a+1,96),c=rand(b+1,99), s=shuffle([a,b,c]).map(fixed).join(', ');
  if(kind===0){const f=x=>x.map(fixed).join(' → ');return single(step(`${s}을(를) 작은 수부터 차례로 쓰면?`,f([a,b,c]),[f([c,b,a]),f([b,a,c]),f([a,c,b])],`0.1이 각각 ${a}, ${b}, ${c}개인 순으로 커져요.`,'',
    {[f([c,b,a])]:`큰 수부터가 아니라 '작은 수부터' 차례로 놓아야 해요!`}));}
  if(kind===1){const x=rand(1,8),y=rand(1,9-x);return single(D(`${fixed(x)} + ${fixed(y)} + □ = 1일 때 □는?`,10-x-y,`1은 0.1이 10개예요. ${x}개와 ${y}개를 빼면 ${10-x-y}개가 남아요.`,
    barDiagram(x+y,10,`${fixed(x+y)} + □ = 1.0`)));}
  return single(N(`${fixed(a)}m는 몇 cm?`,a*10,`0.1m는 10cm이므로 ${a} × 10 = ${a*10}cm예요.`,'',
    {[a]:`1m = 100cm이므로 0.1m = 10cm예요! 10을 곱해 보세요.`},[a]));
}
registerMath(11, ['소수',`🔟 소수는 1보다 작은 부분도 나타낼 수 있는 수예요.

• 1을 똑같이 10개로 나눈 한 조각은 0.1이고, 그 3개는 0.3이에요.
• 1.4는 1과 0.1 네 개를 합한 수예요. 0.1로 세면 모두 14개예요.
• 1.4와 1.7은 0.1이 각각 14개와 17개라서 1.7이 더 커요.
• 0.6 + 0.7은 0.1이 13개이므로 1.3이에요.

💡 소수점을 기준으로 같은 자리끼리 비교하고 더해요. 0.1이 10개 모이면 1이에요.`, '0.1 조각을 세어서 순서를 정하고, 길이 단위도 바꿔요.',decimal,3,decimalDeep,3]);

function contestMath11(kind){
  const a=rand(10,80), b=rand(1,a-1), n=rand(2,9);
  if(kind===0){const result=(a-b)/10;return single(step(`${(a/10).toFixed(1)}m 끈에서 ${(b/10).toFixed(1)}m를 잘라 냈어요. 몇 m가 남나요?`,result.toFixed(1),[result+0.1,result+0.2,result+0.3].map(x=>x.toFixed(1)),`0.1m를 ${a}개에서 ${b}개 빼면 ${a-b}개이므로 ${result.toFixed(1)}m예요.`));}
  if(kind===1){const result=a*n/10;return single(step(`같은 무게의 가방 ${n}개가 각각 ${(a/10).toFixed(1)}kg이에요. 전체는 몇 kg인가요?`,result.toFixed(1),[result+0.1,result+0.2,result+0.3].map(x=>x.toFixed(1)),`0.1kg이 ${a}개씩 ${n}묶음이므로 ${a*n}개, 즉 ${result.toFixed(1)}kg이에요.`));}
  const upper=a+n;
  return single(N(`소수 첫째 자리까지 나타낸 수 중 ${(a/10).toFixed(1)}보다 크고 ${(upper/10).toFixed(1)}보다 작은 수는 몇 개인가요?`,n-1,`0.1씩 ${n}간격 사이에서 양 끝을 제외하므로 ${n-1}개예요.`));
}
registerContest('math', 11, '소수의 자리와 단위를 맞추어 계산해요.', contestMath11, 3);
