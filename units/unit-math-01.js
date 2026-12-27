// unit math 1 5 6
function equalFraction(kind){
  const [a,b]=pick(proper), k=rand(2,5);
  const bar=b*k<=20?`${barDiagram(a,b,`${a}/${b}`)}\n${barDiagram(a*k,b*k,`${a*k}/${b*k}`)}`:barDiagram(a,b,`${a}/${b}`);
  if(kind===0) return single(step(`${josa(`${a}/${b}`,'과/와')} 크기가 같은 분수는? (분모는 ${b*k})`,`${a*k}/${b*k}`,
    [`${a}/${b*k}`,...nums(a*k,1).map(n=>`${n}/${b*k}`)],`분모와 분자에 모두 ${josa(k,'을/를')} 곱하면 ${a*k}/${b*k}이에요.`,bar,
    {[`${a}/${b*k}`]:`분모가 ${k}배가 되었으니 분자 ${a}에도 똑같이 ${josa(k,'을/를')} 곱해야 크기가 같아요!`}));
  if(kind===1) return single(N(`${a}/${b} = □/${b*k}일 때 □는?`,a*k,`분모가 ${k}배이므로 분자도 ${a} × ${k} = ${a*k}이에요.`,bar,
    {[a]:`분모가 ${b}에서 ${b*k}로 ${k}배 커졌어요. 분자에도 ${josa(k,'을/를')} 곱해 볼까요?`},[a]));
  return single(F(`${josa(`${a*k}/${b*k}`,'을/를')} 더 이상 줄일 수 없을 때까지 약분하면?`,a,b,`분모와 분자를 모두 ${josa(k,'으로/로')} 나누면 기약분수 ${a}/${b}이에요.`,bar));
}
function fractionBasic(kind){
  if(kind<3)return equalFraction(kind);
  const a=rand(1,7), b=rand(a+1,10), c=rand(1,7), d=pick(range(c+1,12).filter(n=>n!==b)), m=lcm(b,d);
  if(kind===3)return single(N(`${josa(`${a}/${b}`,'과/와')} ${josa(`${c}/${d}`,'을/를')} 통분할 때 가장 작은 공통 분모는?`,m,`${josa(b,'과/와')} ${d}의 최소공배수는 ${m}이에요.`,'',
    {[b+d]:`두 분모를 더하지 않고, ${josa(b,'과/와')} ${d}의 최소공배수를 찾아요!`},[b+d,b*d]));
  const wrongAdd=frac(a+c,b+d), num=a*m/b+c*m/d;
  return single(F(`${a}/${b} + ${josa(`${c}/${d}`,'을/를')} 계산하고 약분하면?`,num,m,
    `공통 분모 ${josa(m,'으로/로')} 바꾸어 ${josa(`${a*m/b}/${m}`,'과/와')} ${c*m/d}/${m}의 분자를 더해요.`,'',
    {[wrongAdd]:'분모끼리는 더하지 않아요! 먼저 공통 분모로 통분한 뒤 분자끼리만 더해요.'},[wrongAdd]));
}
function fractionDeep(kind){
  const b=rand(5,18),a=rand(1,b-2),c=rand(1,b-a-1), d=rand(2,9), e=rand(1,d-1);
  if(kind===0)return single(F(`물 한 통에서 ${a}/${b}만큼 쓰고, 처음 양의 ${c}/${b}만큼 또 썼어요. 처음 양의 얼마가 남았나요?`,b-a-c,b,
    `한 통은 ${b}/${b}. 분자에서 ${josa(a,'과/와')} ${josa(c,'을/를')} 빼요.`,barDiagram(b-a-c,b,`남은 양 ${b-a-c}/${b}`),
    {[frac(a+c,b)]:`${frac(a+c,b)}은(는) 사용한 양이에요! 한 통(1)에서 사용한 양을 빼서 남은 양을 구해 보세요.`},[frac(a+c,b)]));
  if(kind===1){const m=lcm(b,d), x=a*m/b,y=e*m/d;return single(step(`${josa(`${a}/${b}`,'과/와')} ${e}/${d}의 크기를 비교하면?`,x===y?'같아요':x>y?'왼쪽이 커요':'오른쪽이 커요',['같아요','왼쪽이 커요','오른쪽이 커요','비교할 수 없어요'],`분모를 ${josa(m,'으로/로')} 맞추면 분자는 각각 ${x}, ${y}예요.`));}
  if(kind===2)return single(N(`□/${b} + ${a}/${b} = ${a+c}/${b}일 때 □는?`,c,`분모는 같으니 분자끼리 ${a+c} − ${a} = ${c}예요.`,'',
    {[a+a+c]:`덧셈식에서 빈칸을 찾을 때는 합 ${a+c}에서 ${josa(a,'을/를')} 빼야 해요!`},[a+a+c]));
  return single(step(`다음 중 ${a}/${b} + ${josa(`${c}/${b}`,'을/를')} 계산한 틀린 식은?`,`${a+c}/${b*2}라고 답하기`,
    [`${a+c}/${b}라고 답하기`,`(${a} + ${c})/${b}로 쓰기`,`1/${b} 조각 ${a+c}개로 세기`],`분모는 더하지 않아요. 틀린 식만 분모를 ${josa(b*2,'으로/로')} 바꾸었어요.`));
}
registerMath(1, ['분수',`🍕 분수는 한 전체를 똑같이 나눈 양을 나타내요.

• 3/4는 전체를 4조각으로 나눈 것 중 3조각이에요. 아래 4는 분모, 위 3은 분자예요.
• 1/2과 2/4는 크기가 같아요. 분자와 분모에 같은 수 2를 곱했기 때문이에요. 거꾸로 둘 다 2로 나누면 약분이에요.
• 분모가 다른 분수는 조각 크기를 같게 바꿔요. 이것을 통분이라고 해요.
• 예: 1/2 + 1/4 = 2/4 + 1/4 = 3/4예요. 분모가 같아지면 분자끼리 더해요.

💡 비교하거나 더할 때는 같은 크기의 전체를 기준으로 삼아요. 분모끼리는 더하지 않아요.`, '한 전체를 기준으로 남은 양을 찾고, 같은 분모로 바꾸어 비교해요.',fractionBasic,5,fractionDeep,4]);

function contestMath1(kind){
  const parts=rand(4,12), unit=2*rand(1,10), used=rand(1,parts-2), total=parts*unit;
  if(kind===0) return single(N(`책의 ${used}/${parts}을 읽고 남은 쪽이 ${total-used*unit}쪽이에요. 책은 모두 몇 쪽인가요?`,total,`남은 ${parts-used}/${parts}이 ${total-used*unit}쪽이므로 1/${parts}은 ${unit}쪽, 전체는 ${total}쪽이에요.`));
  if(kind===1) return single(N(`구슬 전체의 1/${parts}이 ${unit}개예요. 전체의 ${used}/${parts}은 몇 개인가요?`,used*unit,`1/${parts}이 ${unit}개이므로 ${used}/${parts}은 ${unit}×${used}=${used*unit}개예요.`));
  return single(N(`길이가 ${total}cm인 끈의 ${used}/${parts}을 자르고 남은 끈의 절반을 썼어요. 마지막에 남은 끈은 몇 cm인가요?`,(total-used*unit)/2,`남은 ${parts-used}/${parts}은 ${total-used*unit}cm이고 그 절반은 ${(total-used*unit)/2}cm예요.`));
}
registerContest('math', 1, '같은 전체를 기준으로 남은 양을 구해요.', contestMath1, 3);
