// unit math 8 5 8
function counting(kind){
  if(kind===0){const scene=pick([['옷','윗옷','바지','신발'],['아이스크림','맛','토핑','소스'],['빵과 음료','빵','음료','과일'],['모자와 장갑','모자','장갑','목도리']]), a=rand(2,6),b=rand(2,6),c=rand(0,3)===0?rand(2,6):1;return single(N(`${scene[0]} 고르기: ${scene[1]} ${a}가지, ${scene[2]} ${b}가지${c>1?`, ${scene[3]} ${c}가지`:''}에서 각각 하나씩 고르는 방법은?`,a*b*c,`각각의 선택을 모두 짝지어요. ${a} × ${b}${c>1?` × ${c}`:''}예요.`,'',
    {[a+b+(c>1?c:0)]:`각각 하나씩 동시에 짝지을 때는 더하지 않고 곱해요!`},[a+b+(c>1?c:0)]));}
  if(kind===2){
    const cards=rand(3,4), pickLen=rand(2,3), digits=shuffle(range(1,9)).slice(0,cards);
    const ans=pickLen===2?cards*(cards-1):cards*(cards-1)*(cards-2);
    const label=pickLen===2?'두 자리 수':'세 자리 수';
    const formula=pickLen===2?`${cards} × ${cards-1}`:`${cards} × ${cards-1} × ${cards-2}`;
    const repeatWrong=cards**pickLen;
    return single(N(`숫자 카드 ${digits.join(', ')} 중에서 서로 다른 카드를 한 번씩 골라 만들 수 있는 ${label}는 몇 개?`,ans,
      `앞자리부터 차례로 ${formula} = ${ans}개예요.`,
      `카드 [${digits.join('] [')}] → ${pickLen===2?'[십][일]':'[백][십][일]'}`,
      {[repeatWrong]:`한 번 쓴 카드는 같은 수에서 다시 쓸 수 없어요! 남은 카드 수를 곱해 보세요.`},[repeatWrong,cards+pickLen]));
  }
  const n=kind===1?rand(3,4):rand(4,5), people=shuffle(names).slice(0,n);
  if(kind===1)return single(N(`${people.join(', ')} ${n}명이 한 줄에 서는 방법은 몇 가지?`,factorial(n),`첫 자리부터 ${range(1,n).reverse().join(' × ')}가지예요.`));
  return single(N(`${people.join(', ')} 중 ${people[0]}만 맨 앞에 고정하여 모두 한 줄에 서는 방법은?`,factorial(n-1),`맨 앞을 빼고 남은 ${n-1}명만 줄을 세워요. ${range(1,n-1).reverse().join(' × ')}예요.`,
    `[1번: ${people[0]} 고정] + 나머지 ${n-1}명 줄 세우기`,
    {[factorial(n)]:`${josa(people[0],'은/는')} 맨 앞자리에 고정되어 있으므로 남은 ${n-1}명만 자리를 바꿀 수 있어요!`},[factorial(n)]));
}
function countingDeep(kind){
  const n=rand(4,23);
  if(kind===0)return single(N(`${n}명이 서로 한 번씩만 악수해요. 모두 몇 번?`,n*(n-1)/2,`한 사람당 ${n-1}번씩 세면 같은 악수를 두 번 세요. ${n} × ${n-1} ÷ 2예요.`,'',
    {[n*(n-1)]:`내가 친구와 한 악수와 친구가 나와 한 악수는 같은 1번이에요! 2로 나누어 보세요.`},[n*(n-1)]));
  if(kind===1){const m=rand(2,7), lab=pick(['별','달','해','구름','나무','꽃','물결']);return single(N(`서로 구별할 수 있도록 번호를 붙인 동전 ${m}개가 있어요. 첫 번째 동전에는 ${lab} 스티커가 붙어 있어요. 동전을 던져 각각 앞·뒤를 기록하면 가능한 기록은 몇 가지?`,2**m,`서로 다른 동전마다 앞·뒤 2가지이므로 2를 ${m}번 곱해요.`,'',
    m>2?{[2*m]:`2를 ${m}번 더하는 것(2 × ${m})이 아니라 2를 ${m}번 곱해야 해요!`}:null,[2*m]));}
  if(kind===2){const a=rand(2,6),digits=shuffle(range(1,9)).slice(0,a);return single(N(`카드 0, ${digits.join(', ')}에서 서로 다른 두 장으로 두 자리 수를 만들면 모두 몇 개?`,a*a,`십의 자리는 0을 뺀 ${a}가지, 일의 자리는 0을 포함해 남은 ${a}가지예요.`,
    `[십의 자리: 0 제외 ${a}가지] × [일의 자리: 0 포함 남은 ${a}가지]`,
    {[(a+1)*a]:`십의 자리에는 0이 올 수 없어요! 십의 자리는 ${a}가지만 가능해요.`,[a*(a-1)]:`일의 자리에는 아까 못 썼던 0 카드도 올 수 있어서 ${a}가지예요!`},[(a+1)*a,a*(a-1)]));}
  if(kind===3){const a=rand(3,15), place=pick(['도서관','학교','문구점','공원']);return single(N(`집에서 ${place}까지 길이 ${a}개 있어요. 갈 때와 돌아올 때 다른 길을 쓰는 왕복 방법은 몇 가지?`,a*(a-1),`갈 때 ${a}가지, 돌아올 때는 그 길을 뺀 ${a-1}가지예요.`));}
  return single(N(`${n}명 중 회장과 부회장을 서로 다른 사람으로 뽑는 방법은?`,n*(n-1),`회장 ${n}가지 × 남은 부회장 ${n-1}가지예요.`,'',
    {[n*(n-1)/2]:`회장과 부회장은 역할이 다르므로 순서를 구분해요! 2로 나누지 않아요.`},[n*(n-1)/2]));
}
registerMath(8, ['경우의 수',`👕 경우의 수는 고르거나 순서를 정하는 방법의 수예요.

• 윗옷 2벌과 바지 3벌에서 하나씩 고르면 윗옷마다 바지 3가지가 어울려요. 2 × 3 = 6가지예요.
• 세 사람이 한 줄에 서면 첫 자리는 3가지, 둘째는 남은 2가지, 마지막은 1가지예요. 3 × 2 × 1 = 6가지예요.
• 숫자 카드 1, 2, 3을 한 번씩 써서 세 자리 수를 만들 때도 3 × 2 × 1가지예요.

💡 선택할 때마다 남은 것이 몇 개인지 확인해요. 어떤 자리가 고정되어 있으면 그 자리는 다시 고르지 않아요.`, '같은 경우를 두 번 세지 않았는지, 쓸 수 없는 선택은 없는지 확인해요.',counting,4,countingDeep,5]);

function contestMath8(kind){
  const a=rand(3,15), b=rand(2,12);
  if(kind===0) return single(N(`집에서 공원까지 가는 길이 ${a}개, 공원에서 도서관까지 가는 길이 ${b}개예요. 공원을 거쳐 가는 방법은 몇 가지인가요?`,a*b,`첫 길 ${a}가지마다 다음 길 ${b}가지가 있으므로 ${a*b}가지예요.`));
  if(kind===1) return single(N(`서로 다른 학생 ${a+b}명 중 두 명을 뽑아요. 뽑는 순서는 구분하지 않아요. 몇 가지인가요?`,(a+b)*(a+b-1)/2,`순서를 세면 ${(a+b)*(a+b-1)}가지인데 같은 두 사람을 두 번씩 세므로 절반인 ${(a+b)*(a+b-1)/2}가지예요.`));
  return single(N(`서로 다른 학생 ${a+b}명 중 회장과 부회장을 한 명씩 뽑아요. 이 중 ${b}명은 회장이 될 수 없지만 부회장은 될 수 있어요. 두 자리에 서로 다른 사람을 뽑는 방법은 몇 가지인가요?`,a*(a+b-1),`회장은 ${a}명 중 하나이고, 회장이 정해지면 부회장은 나머지 ${a+b-1}명 중 하나이므로 ${a*(a+b-1)}가지예요.`));
}
registerContest('math', 8, '순서를 구분하는지 확인하고 빠짐없이 세어요.', contestMath8, 3);
