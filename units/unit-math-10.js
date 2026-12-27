// unit math 10 5 8
function measures(kind){
  const [item,u,s]=pick(unitSizes),a=rand(1,12), b=rand(25,975);
  if(kind===0)return single(N(`${item} ${a}${u} ${b}${s}는 몇 ${s}?`,1000*a+b,`1${u}는 1000${s}예요. ${a} × 1000 + ${b}예요.`,'',
    {[100*a+b]:`1${u}는 100${s}가 아니라 1000${s}예요!`},[100*a+b]));
  const c=rand(1001-b,1500-b), f=n=>`${Math.floor(n/1000)}${u} ${n%1000}${s}`, total=a*1000+b+c;
  return single(step(`${item} ${a}${u} ${b}${s}에 ${c}${s}를 더하면?`,f(total),[f(total+10),f(total-10),f(total-1000)],`${s}를 더하고 1000${s}마다 1${u}로 올려요.`,'',
    {[f(total-1000)]:`${b} + ${c} = ${b+c}${s}이므로 1000${s}를 1${u}로 받아올림해야 해요!`}));
}
function measuresDeep(kind){
  const a=rand(3,39), b=rand(2,21), cup=rand(2,12)*25;
  if(kind===0)return single(N(`${a*50}mL 병을 딱 반만 채우려면 몇 mL?`,a*25,`${a*50} ÷ 2 = ${a*25}mL예요.`));
  if(kind===1)return single(N(`${cup*b}mL를 컵에 담아요. 한 컵에 ${cup}mL씩 담으면 몇 컵이 가득 차나요?`,b,`${cup*b} ÷ ${cup} = ${b}이므로 ${b}컵이에요.`));
  return single(N(`양팔저울 왼쪽에 ${a*50+b*25}g 추를 올려요. 오른쪽에 ${a*50}g 추가 있다면 오른쪽에 몇 g을 더해야 균형일까요?`,b*25,
    `양쪽의 무게가 같아야 해요. ${a*50+b*25} − ${a*50} = ${b*25}g이에요.`,
    `⚖️ [왼쪽: ${a*50+b*25}g] ═══ [오른쪽: ${a*50}g + □g]`));
}
registerMath(10, ['들이와 무게',`🥛 들이는 그릇에 담을 수 있는 양이고, 무게는 물건의 무거운 정도예요.

• 물의 양에는 L와 mL를 써요. 1L = 1000mL예요.
• 무게에는 kg과 g을 써요. 1kg = 1000g이에요.
• 2L 300mL는 2000mL + 300mL = 2300mL예요.
• 1kg 800g에 400g을 더하면 1kg 1200g이고, 1000g을 1kg으로 바꾸어 2kg 200g이에요.

💡 같은 단위끼리 계산하고, 1000이 모이면 큰 단위 하나로 바꾸어요.`, '반은 둘로 똑같이 나눈 양이고, 균형은 양쪽 무게가 같다는 뜻이에요.',measures,2,measuresDeep,3]);

function contestMath10(kind){
  const n=rand(2,8), unit=rand(3,19)*50, box=rand(2,15)*50;
  if(kind===0) return single(N(`빈 상자는 ${box}g이고 같은 공 ${n}개를 넣은 상자의 전체 무게는 ${box+n*unit}g이에요. 공 한 개는 몇 g인가요?`,unit,`공의 무게 합은 ${box+n*unit}−${box}=${n*unit}g이고 ${n}으로 나누면 ${unit}g이에요.`));
  if(kind===1){const liters=rand(2,8), poured=rand(1,liters*10-1)*100;return single(N(`${liters}L 물통에 물 ${poured}mL가 있어요. 가득 채우려면 몇 mL를 더 넣어야 하나요?`,liters*1000-poured,`${liters}L는 ${liters*1000}mL이므로 ${liters*1000}−${poured}=${liters*1000-poured}mL가 필요해요.`));}
  return single(N(`같은 병 ${n}개에 주스가 ${unit}mL씩 있어요. 모두 모아 두 사람에게 똑같이 나누면 한 사람은 몇 mL를 받나요?`,n*unit/2,`주스는 ${n}×${unit}=${n*unit}mL이고 반으로 나누면 ${n*unit/2}mL예요.`));
}
registerContest('math', 10, '들이와 무게를 같은 단위로 바꾸어요.', contestMath10, 3);
