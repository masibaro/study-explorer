// unit math 2 5 6
function multiply(kind){
  const a=rand(12,89), b=kind===2?rand(12,48):rand(2,9), tens=a-a%10;
  if(kind===0)return single(N(`${a} × ${josa(b,'을/를')} (${tens} × ${b}) + (${a%10} × ${b})로 쪼개면 얼마?`,a*b,`${josa(tens*b,'과/와')} ${josa(a%10*b,'을/를')} 더해요.`,
    `${a} × ${b} = (${tens} × ${b}) + (${a%10} × ${b}) = ${tens*b} + □`));
  if(kind===1){const x=10*rand(1,8)+rand(5,9), y=rand(2,9), carry=Math.floor(x%10*y/10);return single(
    N(`${x} × ${y}의 세로식에서 일의 자리끼리 곱할 때 십의 자리로 올리는 수는?`,carry,`${x%10} × ${y} = ${x%10*y}. 그 곱의 십의 자리 수를 올려요.`,'',
      {[(x%10*y)%10]:`${(x%10*y)%10}은(는) 일의 자리에 남는 수예요! 십의 자리로 올리는 수를 찾아보세요.`},[(x%10*y)%10]),
    N(`${x} × ${y}의 곱은?`,x*y,`${x-x%10} × ${josa(y,'과/와')} ${x%10} × ${josa(y,'을/를')} 더해요.`,'',
      {[x*y-carry*10]:`올림한 ${josa(carry*10,'을/를')} 십의 자리에 더하는 것을 잊지 마세요!`},[x*y-carry*10]));}
  const wrongPlace=a*(Math.floor(b/10)+b%10);
  return single(N(`${a} × ${josa(b,'은/는')}?`,a*b,`${a} × ${josa(b-b%10,'과/와')} ${a} × ${b%10}의 결과를 더해요.`,'',
    {[wrongPlace]:`십의 자리 ${Math.floor(b/10)}은(는) 실제로 ${b-b%10}이므로 자리를 한 칸 왼쪽으로 맞춰 더해야 해요!`},[wrongPlace]));
}
const estPool = range(12,89).filter(n=>n%5!==0);
function multiplyDeep(kind){
  const a=rand(12,89),b=rand(12,89);
  if(kind===0)return single(step(`${a} × ${b} 결과의 일의 자리 숫자는?`,a*b%10,shuffle(range(0,9)),`일의 자리끼리 ${a%10} × ${josa(b%10,'을/를')} 곱한 뒤 일의 자리만 봐요.`));
  if(kind===1){const x=rand(2,29),y=rand(2,29),p=rand(1,3),q=rand(1,3),prod=x*y*10**(p+q),z=String(prod).match(/0*$/)[0].length;return single(N(`${x*10**p} × ${y*10**q}의 결과에서 맨 끝에 이어진 0은 몇 개?`,z,`먼저 ${x} × ${y} = ${josa(x*y,'을/를')} 계산하고 뒤에 0을 ${p+q}개 붙여 세어요.`,'',
    z>p+q?{[p+q]:`뒤에 붙은 0(${p+q}개) 말고도 ${x} × ${y} = ${x*y}에서 새로 생기는 0까지 함께 세어야 해요!`}:null,[p+q]));}
  if(kind===2){
    const u=pick(estPool),v=pick(estPool),x=Math.round(u/10)*10,y=Math.round(v/10)*10,ans=x*y;
    const alt=[Math.max(10,x-10)*y,(x+10)*y,x*Math.max(10,y-10),x*(y+10),Math.max(100,ans-100),ans+100,ans+200,ans+300];
    const trunc=(Math.floor(u/10)*10)*(Math.floor(v/10)*10);
    return single(step(`${u} × ${v}에서 두 수를 각각 반올림해 가장 가까운 10의 배수로 바꾸어 어림하면?`,ans,[trunc,...alt],
      `${josa(u,'은/는')} ${josa(x,'으로/로')}, ${josa(v,'은/는')} ${josa(y,'으로/로')} 어림해요. ${x} × ${y} = ${ans}예요.`,
      `${u} → 약 ${x},  ${v} → 약 ${y}`,
      trunc!==ans?{[trunc]:`버림이 아니라 더 가까운 10의 배수(일의 자리가 6~9이면 올림)로 바꿔 어림해 보세요!`}:null));
  }
  const x=rand(15,35), d=rand(2,10);return single(step(`두 수의 합이 모두 ${2*x}예요. ${x} × ${josa(x,'과/와')} ${x-d} × ${x+d} 중 더 큰 곱은?`,`${x} × ${x}`,[`${x-d} × ${x+d}`,'두 곱이 같아요','비교할 수 없어요'],`두 곱은 각각 ${x*x}, ${(x-d)*(x+d)}예요. 같은 합에서는 두 수가 가까울수록 곱이 커져요.`));
}
registerMath(2, ['곱셈',`🧺 곱셈은 같은 수를 여러 번 더하는 계산이에요.

• 4개씩 3묶음은 4 + 4 + 4 = 4 × 3 = 12개예요.
• 큰 수는 십의 자리와 일의 자리로 쪼개요. 23 × 4 = (20 × 4) + (3 × 4) = 80 + 12 = 92예요.
• 세로식에서는 일의 자리부터 곱해요. 3 × 4 = 12이면 2를 쓰고 십의 자리에 1을 올려요.
• 두 자리끼리 곱할 때도 나누어 생각해요. 23 × 14 = (23 × 10) + (23 × 4) = 322예요.

💡 0을 빠뜨리지 않았는지, 올린 수를 더했는지 확인해요.`, '끝자리만 보거나, 가까운 10의 배수로 바꾸어 어림해요.',multiply,3,multiplyDeep,4]);

function contestMath2(kind){
  const a=rand(11,30), b=rand(4,15), c=rand(1,3);
  if(kind===0) return single(N(`한 줄에 의자 ${a}개씩 ${b}줄이 있어요. 각 줄에서 ${c}개씩 빼면 남은 의자는 모두 몇 개인가요?`,(a-c)*b,`한 줄에 ${a-c}개씩 ${b}줄이므로 ${(a-c)*b}개예요.`));
  if(kind===1) return single(N(`어떤 수에 ${b}를 곱해야 하는데 ${b+c}을 곱했더니 답이 ${a*c}만큼 컸어요. 어떤 수인가요?`,a,`두 곱의 차이는 그 수의 ${c}배이므로 ${a*c}÷${c}=${a}예요.`));
  return single(N(`상자 ${b}개에 사과가 ${a}개씩 있어요. 상자마다 ${c}개씩 더 넣으면 사과는 모두 몇 개인가요?`,(a+c)*b,`상자마다 ${a+c}개씩 ${b}상자이므로 ${(a+c)*b}개예요.`));
}
registerContest('math', 2, '곱셈을 나누어 계산하고 차이를 살펴요.', contestMath2, 3);
