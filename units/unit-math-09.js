// unit math 9 5 6
function reverse(kind){
  const a=rand(3,42),b=rand(2,12),c=rand(2,12);
  if(kind===0){const add=rand(0,1);return single(N(add?`□ + ${b} = ${a+b}일 때 □는?`:`□ × ${b} = ${a*b}일 때 □는?`,a,
    add?`거꾸로 ${a+b} − ${josa(b,'을/를')} 해요.`:`거꾸로 ${a*b} ÷ ${josa(b,'을/를')} 해요.`,
    add?`[ □ ] ──(+${b})──▶ [ ${a+b} ]`:`[ □ ] ──(×${b})──▶ [ ${a*b} ]`));}
  const brackets=rand(0,1), ans=brackets?(a+b)*c:a+b*c, wrongOrder=brackets?a+b*c:(a+b)*c;
  return single(N(brackets?`(${a} + ${b}) × ${josa(c,'은/는')}?`:`${a} + ${b} × ${josa(c,'은/는')}?`,ans,
    brackets?`괄호 안 ${a} + ${josa(b,'을/를')} 먼저 계산해요.`:`곱셈 ${b} × ${josa(c,'을/를')} 덧셈보다 먼저 해요.`,'',
    {[wrongOrder]:brackets?`괄호가 있을 때는 괄호 안 (${a} + ${b})을 먼저 계산한 뒤 ${josa(c,'을/를')} 곱해요!`:`괄호가 없을 때는 앞에서부터 더하지 않고 곱셈(${b} × ${c})을 먼저 계산해요!`},[wrongOrder]));
}
function reverseDeep(kind){
  const a=rand(3,29),b=rand(2,13);
  if(kind===0){const ops=['+','−','×','÷'], x=b*rand(3,17), values=[x+b,x-b,x*b,x/b],i=rand(0,3);return single(step(`${x} □ ${b} = ${values[i]}일 때 맞는 기호는?`,ops[i],ops,`${x} ${ops[i]} ${josa(b,'을/를')} 계산하면 ${values[i]}예요.`));}
  if(kind===1)return single(N(`두 수의 합이 ${2*a+b}이고 차가 ${b}예요. 작은 수는?`,a,
    `합에서 차 ${josa(b,'을/를')} 빼면 작은 수가 두 개 남아요. ${josa(2*a,'을/를')} 2로 나눠요.`,
    `큰 수: ├──── 작은 수 ────┼── ${b} ──┤\n작은 수: ├──── 작은 수 ────┤  (합: ${2*a+b})`,
    {[a+b]:`${a+b}은(는) 큰 수예요! 문제에서 묻는 작은 수를 확인해 보세요.`},[a+b]));
  if(kind===2){const [x,y]=shuffle(['⭐','🍀','💎','🌙']);return single(N(`${x} + ${x} = ${2*a}, ${x} + ${y} = ${a+b}라면 ${y}는 얼마?`,b,`${x}는 ${2*a} ÷ 2 = ${a}. ${a+b}에서 ${josa(a,'을/를')} 빼요.`));}
  return single(N(`닭과 토끼가 모두 ${a+b}마리이고 다리는 ${2*a+4*b}개예요. 토끼는 몇 마리?`,b,
    `모두 닭이라면 다리가 ${2*(a+b)}개예요. 남는 다리 ${2*b}개를 2로 나누면 토끼 수예요.`,
    `🐔(다리 2개) + 🐰(다리 4개) = 모두 ${a+b}마리, 다리 ${2*a+4*b}개`,
    a!==b?{[a]:`${a}마리는 닭의 수예요! 토끼가 몇 마리인지 다시 확인해 보세요.`}:null,[a]));
}
registerMath(9, ['거꾸로 풀기와 계산 순서',`🔄 거꾸로 풀기는 결과에서 반대 계산을 하여 처음 수를 찾는 방법이에요.

• □ + 5 = 12라면 12 − 5 = 7이므로 □는 7이에요.
• □ × 3 = 21이라면 21 ÷ 3 = 7이에요.
• 계산 순서: 괄호 안을 먼저, 곱셈과 나눗셈을 덧셈과 뺄셈보다 먼저 해요. 같은 순서의 계산은 왼쪽부터 해요.
• 2 + 3 × 4 = 2 + 12 = 14이지만, (2 + 3) × 4 = 5 × 4 = 20이에요.

💡 찾은 수를 빈칸에 다시 넣어 식이 맞는지 확인해요.`, '모두 같은 경우라고 생각하거나 합에서 차를 빼서 단순하게 만들어요.',reverse,2,reverseDeep,4]);

function contestMath9(kind){
  const a=rand(3,30), b=rand(2,15), c=rand(2,9);
  if(kind===0) return single(N(`어떤 수에 ${b}를 더한 뒤 ${c}를 곱하니 ${(a+b)*c}이 되었어요. 처음 수는 얼마인가요?`,a,`거꾸로 ${(a+b)*c}÷${c}−${b}=${a}예요.`));
  if(kind===1) return single(N(`두 수의 합이 ${2*a+b}이고 큰 수가 작은 수보다 ${b} 커요. 두 수를 곱하면 얼마인가요?`,a*(a+b),`작은 수는 (${2*a+b}−${b})÷2=${a}, 큰 수는 ${a+b}예요. 두 수의 곱은 ${a*(a+b)}예요.`));
  return single(N(`구슬을 절반 나누어 주고 ${b}개를 더 주었더니 ${a}개가 남았어요. 처음 구슬은 몇 개인가요?`,2*(a+b),`나머지에 ${b}개를 더하면 처음의 절반인 ${a+b}개이므로 처음은 ${2*(a+b)}개예요.`));
}
registerContest('math', 9, '거꾸로 풀고 식을 확인해요.', contestMath9, 3);
