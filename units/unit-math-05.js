// unit math 5 5 8
function lengthBasic(kind){
  const a=rand(1,24),b=rand(2,99),c=rand(100-b,99);
  if(kind===0)return single(N(`${a}m ${b}cm는 몇 cm?`,100*a+b,`1m는 100cm예요. ${a} × 100 + ${b}예요.`));
  const label=n=>`${Math.floor(n/100)}m ${n%100}cm`;
  return single(step(`${a}m ${b}cm인 리본에 ${c}cm를 이으면?`,label(100*a+b+c),[label(100*a+b+c+1),label(100*a+b+c-1),label(100*a+b+c-100)],`cm를 더하고 100cm마다 1m로 올려요.`));
}
function lengthDeep(kind){
  const n=rand(4,24), d=rand(2,11), a=rand(12,48),b=rand(13,50),o=rand(2,9);
  if(kind===0)return single(N(`${n*d}m 직선 길에 ${d}m 간격으로 나무를 심어요. 양 끝에도 심으면 몇 그루?`,n+1,
    `간격은 ${n}개이고, 직선 양 끝을 포함하면 나무는 ${n+1}그루예요.`,
    `🌳──(${d}m)──🌳 ⋯ 🌳  (간격 ${n}개 + 첫 나무 1그루)`,
    {[n]:`${n}개는 나무 사이의 간격 수예요! 양 끝에도 심으면 나무가 1그루 더 많아요.`},[n]));
  if(kind===1)return single(N(`둘레 ${n*d}m인 둥근 연못 둘레에 ${d}m 간격으로 나무를 심어요. 몇 그루?`,n,
    `시작과 끝이 같은 자리라서 간격 수인 ${n}그루예요.`,
    `⭕ 둘레 ${n*d}m ÷ ${d}m 간격 → 처음과 끝이 이어져요`,
    {[n+1]:`둥근 길에서는 처음과 끝이 만나므로 간격 수와 나무 수가 같아요!`},[n+1]));
  if(kind===2)return single(N(`${n*d}cm 통나무를 ${d}cm씩 자를 때, 겹쳐 자르지 않으면 몇 번 잘라요?`,n-1,
    `조각은 ${n}개이고, 처음 조각부터 마지막 조각 사이를 ${n-1}번 잘라요.`,
    `[ ${d}cm | ${d}cm | ⋯ | ${d}cm ] (${n}조각 → 자르는 선 ${n-1}번)`,
    {[n]:`통나무가 ${n}조각으로 나뉠 때 마지막 조각은 저절로 생기므로 ${n-1}번만 잘라요!`},[n]));
  if(kind===3)return single(N(`${a}cm와 ${b}cm 테이프를 ${o}cm 겹쳐 이으면 길이는 몇 cm?`,a+b-o,
    `겹친 부분을 두 번 셌으니 ${a} + ${b} − ${o}예요.`,
    `├──── ${a}cm ────┤\n          ├── ${o}cm ──┼──── ${b-o}cm ────┤`,
    {[a+b]:`겹친 ${o}cm가 두 번 더해졌어요! 한 번 빼 주어야 전체 길이가 돼요.`,[a+b-2*o]:`겹친 ${o}cm는 두 번이 아니라 한 번만 빼야 그 자리의 길이가 남아요!`},[a+b,a+b-2*o]));
  return single(N(`가로 ${a}cm, 세로 ${b}cm인 직사각형 둘레에 철사를 한 바퀴 두르려면 몇 cm?`,2*(a+b),`가로와 세로가 각각 두 번 나와요. (${a} + ${b}) × 2예요.`,'',
    {[a+b]:`${a+b}cm는 가로 한 번과 세로 한 번만 더한 길이예요! 마주 보는 변까지 2배를 해야 한 바퀴가 돼요.`},[a+b]));
}
registerMath(5, ['길이',`📏 길이는 얼마나 긴지를 나타내요.

• 1m는 100cm예요. 2m 35cm는 200cm + 35cm = 235cm예요.
• 길이를 더할 때는 단위를 맞춰요. 1m 70cm + 45cm는 1m 115cm예요.
• 115cm를 1m 15cm로 바꾸면 답은 2m 15cm예요.

💡 cm를 모두 더한 뒤 100cm마다 1m로 바꾸어요. 단위까지 꼭 써요.`, '직선과 원에서 간격과 자리의 수가 어떻게 다른지 살펴봐요.',lengthBasic,2,lengthDeep,5]);

function contestMath5(kind){
  const gap=rand(2,12), n=rand(4,20), length=gap*n;
  if(kind===0) return single(N(`길이 ${length}m인 곧은 길의 양쪽에 각각 양 끝을 포함하여 ${gap}m마다 나무를 심어요. 모두 몇 그루인가요?`,2*(n+1),`한쪽은 간격 ${n}개에 나무 ${n+1}그루예요. 양쪽이므로 ${n+1}×2=${2*(n+1)}그루예요.`));
  if(kind===1) return single(N(`둘레 ${length}m인 원형 길에 ${gap}m마다 나무를 심으려고 해요. 시작점에 한 그루가 이미 있다면 나무를 몇 그루 더 심어야 하나요?`,n-1,`원에서 필요한 나무는 ${length}÷${gap}=${n}그루예요. 이미 심은 한 그루를 빼면 ${n-1}그루가 남아요.`));
  const a=rand(20,80), b=rand(20,80), overlap=rand(2,15);
  return single(N(`길이 ${a}cm와 ${b}cm인 막대를 ${overlap}cm 겹쳐 일직선으로 이었어요. 전체 길이는 몇 cm인가요?`,a+b-overlap,`겹친 부분을 한 번만 세므로 ${a}+${b}−${overlap}=${a+b-overlap}cm예요.`));
}
registerContest('math', 5, '길이와 간격, 겹친 부분을 살펴요.', contestMath5, 3);
