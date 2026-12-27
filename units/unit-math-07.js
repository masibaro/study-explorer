// unit math 7 5 8
function pattern(kind){
  const a=rand(1,73),d=rand(2,13),n=rand(5,19);
  const series=range(0,3).map(i=>a+i*d).join(', ');
  if(kind===0)return single(N(`${series}, … 다음 수는?`,a+4*d,`한 칸 갈 때마다 ${josa(d,'이/가')} 늘어나요.`,
    `${a} ──(+${d})──▶ ${a+d} ──(+${d})──▶ ${a+2*d} ──(+${d})──▶ ${a+3*d} ──(+${d})──▶ □`));
  return single(N(`${series}, … 규칙에서 ${n}번째 수는?`,a+(n-1)*d,`첫 수 ${a}에서 ${d}씩 ${n-1}번 더해요.`,'',
    {[a+n*d]:`첫째 수에서 ${n}번째 수까지는 ${n}번이 아니라 ${n-1}번 건너뛰어요!`},[a+n*d]));
}
function patternsDeep(kind){
  const n=rand(4,28);
  if(kind<2){
    const s=kind===0?4:3;
    const art=s===4?`▢▢▢ ⋯ (${n}개 이어 붙이기: 처음 4개 + 이후 3개씩)`:`△▽△ ⋯ (${n}개 이어 붙이기: 처음 3개 + 이후 2개씩)`;
    return single(N(`성냥개비로 ${s===4?'정사각형':'정삼각형'} ${n}개를 한 줄로 이어요. 옆 모양과 변 1개씩을 함께 쓰면 성냥개비는 몇 개?`,s+(n-1)*(s-1),
      `처음 ${s}개, 다음 모양마다 ${s-1}개씩 더 필요해요.`,art,
      {[n*s]:`맞닿은 변을 함께 쓰므로 두 번째 모양부터는 ${s}개가 아니라 ${s-1}개씩만 더 들어요!`},[n*s]));
  }
  if(kind===2){const a=rand(1,5),b=rand(1,5),j=rand(5,10), seq=[a,b];while(seq.length<j)seq.push(seq.at(-1)+seq.at(-2));return single(N(`앞의 두 수를 더하는 규칙이에요. ${seq.slice(0,4).join(', ')}, … ${j}번째 수는?`,seq.at(-1),`바로 앞의 두 수 ${josa(seq.at(-3),'과/와')} ${josa(seq.at(-2),'을/를')} 더하면 ${seq.at(-1)}이에요.`));}
  if(kind===3){const a=rand(1,20);return single(N(`${a}부터 ${a+n-1}까지 차례로 모두 더하면?`,n*(2*a+n-1)/2,`맨 앞과 맨 뒤를 짝지으면 합이 ${2*a+n-1}이에요. ${josa(n,'을/를')} 곱하고 2로 나눠요.`,
    `(${a} + ${a+n-1}) = ${2*a+n-1}  (모두 ${n}개의 수)`));}
  if(kind===4){const h=rand(3,7),ways=[1,1];for(let i=2;i<=h;i++)ways[i]=ways[i-1]+ways[i-2];return single(N(`계단 ${h}칸을 한 번에 1칸 또는 2칸씩 올라요. 맨 위까지 가는 방법은 몇 가지?`,ways[h],`마지막에 1칸을 오르는 ${ways[h-1]}가지와 2칸을 오르는 ${ways[h-2]}가지를 더해요.`));}
  const a=rand(4,12),b=rand(4,12);return single(N(`바둑돌을 가로 ${a}개, 세로 ${b}개인 직사각형의 테두리에만 놓아요. 모서리를 한 번만 세면 몇 개?`,2*(a+b)-4,
    `네 줄을 더한 뒤 두 번 센 모서리 4개를 빼요.`,
    `${'●'.repeat(Math.min(a,6))}${a>6?'⋯●':''}\n●${' '.repeat(Math.max(1,Math.min(a,6)-2))}${a>6?'  ':''}●  (가로 ${a}개, 세로 ${b}개 테두리)\n${'●'.repeat(Math.min(a,6))}${a>6?'⋯●':''}`,
    {[2*(a+b)]:`네 모서리의 바둑돌 4개가 가로줄과 세로줄에서 두 번씩 세어졌어요! 4개를 빼 볼까요?`},[2*(a+b)]));
}
registerMath(7, ['규칙 찾기',`🧩 수가 바뀌는 규칙을 찾으면 다음 수도 알 수 있어요.

• 3, 6, 9, 12, …는 앞의 수에 3씩 더해요. 다음 수는 15예요.
• 3이 첫째 수라면 6은 둘째, 9는 셋째예요. 첫 수에서 한 칸 움직일 때마다 3을 한 번 더해요.
• 6번째 수를 찾으려면 첫 수 3에서 3을 5번 더해 18을 구해요.

💡 첫 수에서 n번째까지 움직이는 횟수는 n − 1번이에요. 수가 커지는지, 작아지는지도 살펴요.`, '첫 모양과 새로 붙는 부분, 또는 앞의 두 수를 살펴봐요.',pattern,2,patternsDeep,6]);

function contestMath7(kind){
  const start=rand(2,20), diff=rand(2,12), n=rand(5,25);
  if(kind===0) return single(N(`일정한 수를 계속 더하는 규칙에서 첫째 수는 ${start}, 셋째 수는 ${start+2*diff}예요. ${n}번째 수는 얼마인가요?`,start+(n-1)*diff,`첫째에서 셋째까지 두 번 더해 ${2*diff}가 늘었으므로 한 번에 ${diff}씩 더해요. ${n}번째는 ${start+(n-1)*diff}예요.`));
  if(kind===1) return single(N(`첫째 수가 ${start}이고 다음 수부터 ${diff}씩 더해요. 처음으로 ${start+(n-1)*diff-1}보다 커지는 것은 몇 번째 수인가요?`,n,`${n-1}번째는 ${start+(n-2)*diff}, ${n}번째는 ${start+(n-1)*diff}이므로 처음으로 커지는 것은 ${n}번째예요.`));
  const sides=rand(3,8);
  return single(N(`성냥개비 ${sides}개로 다각형 하나를 만들어요. 같은 다각형을 한 변씩 공유하며 한 줄로 붙이면 매번 ${sides-1}개가 더 필요해요. ${n}개를 붙이면 성냥개비는 몇 개인가요?`,sides+(n-1)*(sides-1),`처음 ${sides}개에 ${n-1}번 ${sides-1}개를 더해 ${sides+(n-1)*(sides-1)}개예요.`));
}
registerContest('math', 7, '늘어나는 차이와 순서를 살펴요.', contestMath7, 3);
