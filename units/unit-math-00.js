// unit math 0 5 6
function division(kind){
  const d=rand(3,13), q=rand(5,18), r=rand(1,d-1), item=pick(supplies);
  if(kind===0) return single(N(`${item} ${d*q}개를 ${d}개씩 묶으면 몇 묶음?`,q,`${d} × ${q} = ${d*q}이므로 ${q}묶음이에요.`));
  if(kind===1){const a=rand(2,9),b=rand(2,9);return single(N(`곱셈표를 이용해 ${a*b} ÷ ${a}의 몫을 찾아요. ${a} × □ = ${a*b}에서 □는?`,b,`${a}의 단에서 ${josa(a*b,'이/가')} 나오는 칸은 ${a} × ${b}예요.`));}
  const [a,b,c]=kind===2&&rand(1,9)===1?[128,11,11]:[d*q+r,d,q], left=a-b*c;
  if(kind===2) return single(N(`${a} ÷ ${b}의 몫은?`,c,`${b} × ${josa(c,'은/는')} ${a} 이하이고, 한 묶음을 더 만들 수 없어요.`,'',{[c+1]:`${b} × ${c+1} = ${b*(c+1)}이어서 ${a}보다 커져요. 한 묶음 줄여 볼까요?`},[c+1]),
    N(`${a} ÷ ${b}에서 나머지는?`,left,`${a} − ${b*c} = ${left}예요.`,'',{[left+b]:`나머지는 나누는 수 ${b}보다 항상 작아야 해요!`}),
    step(`${a} ÷ ${b}의 최종 답은?`,`몫 ${c}, 나머지 ${left}`,[`몫 ${c+1}, 나머지 ${left}`,`몫 ${c}, 나머지 ${left+1}`,`몫 ${c-1}, 나머지 ${left}`],`나누는 수 × 몫 + 나머지 = ${b} × ${c} + ${left} = ${a}예요.`));
  return single(N(`${josa(b,'으로/로')} 나눴더니 몫이 ${c}, 나머지가 ${left}예요. 처음 수를 검산하면?`,a,`${b} × ${c} + ${left} = ${a}예요.`,
    `[처음 수 □] ÷ ${b} = 몫 ${c} ⋯ 나머지 ${left}`,{[b*c]:`나머지 ${left}도 잊지 않고 더해야 처음 수가 돼요!`},[b*c,b*c-left]));
}
function remainder(kind){
  const n=rand(16,123), d=rand(3,9), q=rand(4,17), r=rand(1,d-1);
  if(kind===0){const i=rand(0,6);return single(step(`${weekdays[i]}에서 ${n}일 뒤는 무슨 요일?`,weekdays[(i+n)%7],weekdays,`7일마다 같은 요일이에요. ${n}일을 7로 나눈 나머지인 ${n%7}일만큼 더 가요.`));}
  if(kind===1){const colors=shuffle(['빨강','주황','노랑','초록','파랑','보라']).slice(0,rand(4,6));return single(step(`${colors.join(' → ')} 순서가 반복돼요. ${n}번째 색은?`,colors[(n-1)%colors.length],colors,`첫 칸을 0부터 세면 ${josa(n-1,'을/를')} ${josa(colors.length,'으로/로')} 나눈 나머지 ${((n-1)%colors.length)}만큼 첫 색에서 이동해요.`));}
  if(kind===2) return single(N(`${pick(supplies)} ${d*q+r}개를 한 상자에 최대 ${d}개씩 담아요. 모두 담으려면 상자는 적어도 몇 개?`,q+1,`${q}상자를 채우고 남은 ${r}개도 담으려면 상자가 한 개 더 필요해요.`,
    `📦×${q}상자 (${d*q}개) + 남은 ${r}개 → 📦 1상자 추가`,{[q]:`${q}상자에는 ${d*q}개만 들어가서 ${r}개가 남아요. 상자 1개가 더 필요해요!`},[q]));
  const a=d*q+r;return single(step(`${josa(d,'으로/로')} 나누면 ${josa(r,'이/가')} 남는 수 중 ${a-2} 이상 ${a+2} 이하인 수는?`,a,[a-1,a+1,a+2],`${d} × ${q} + ${r} = ${a}이고 조건에 맞아요.`));
}
registerMath(0, ['나눗셈',`🍎 나눗셈은 똑같이 나누거나 같은 수씩 묶는 계산이에요.

• 사과 12개를 3개씩 묶으면 4묶음이에요. 12 ÷ 3 = 4라고 써요.
• 곱셈으로 거꾸로 확인해요. 3 × 4 = 12이므로 몫은 4예요.
• 14개를 3개씩 묶으면 4묶음에 2개가 남아요. 몫은 4, 나머지는 2예요.
• 검산: 나누는 수 × 몫 + 나머지 = 처음 수. 3 × 4 + 2 = 14!

💡 나머지는 항상 나누는 수보다 작아야 해요. 같거나 크면 한 묶음을 더 만들 수 있어요. 큰 수도 같은 방법으로 생각해요. 128 ÷ 11은 몫 11, 나머지 7이에요.`, '나머지로 반복의 위치나 더 필요한 상자 수를 찾아요.',division,4,remainder,4]);

function contestMath0(kind){
  const d=rand(4,15), q=rand(3,18), r=rand(1,d-1), n=d*q+r;
  if(kind===0) return single(N(`구슬 ${n}개를 한 상자에 ${d}개씩 담아요. 마지막 상자에 남은 구슬을 모두 담으면 그 상자의 빈자리는 몇 개인가요?`,d-r,`${n}=${d}×${q}+${r}이므로 마지막 상자에는 ${r}개가 있어요. 빈자리는 ${d}−${r}=${d-r}개예요.`));
  if(kind===1) return single(N(`어떤 수를 ${d}로 나누면 몫이 ${q}, 나머지는 가능한 한 커요. 어떤 수인가요?`,d*q+d-1,`가장 큰 나머지는 ${d-1}이므로 ${d}×${q}+${d-1}=${d*q+d-1}이에요.`));
  return single(N(`사탕을 ${d}명에게 똑같이 최대한 많이 나누어 주니 한 사람당 ${q}개씩 받고 ${r}개가 남았어요. 처음 사탕은 몇 개인가요?`,n,`${d}×${q}+${r}=${n}개예요.`));
}
registerContest('math', 0, '나머지와 묶음의 수를 함께 살펴요.', contestMath0, 3);
