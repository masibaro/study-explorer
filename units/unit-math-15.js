// unit math 15 5 6
const mixedText = (w,r,d) => `${w}과 ${r}/${d}`;
function mixedSubBasic(kind){
  if(kind===0){
    const d=rand(3,11), w=rand(1,7), r=rand(1,d-1), imp=w*d+r;
    const ans=mixedText(w,r,d);
    const alts=[mixedText(w+1,r,d),mixedText(r,w,d),mixedText(Math.max(1,w-1),d-r,d),mixedText(w+2,r,d),mixedText(w+1,d-r,d)];
    return single(step(`가분수 ${josa(`${imp}/${d}`,'을/를')} 대분수로 바르게 나타낸 것은?`,ans,alts,
      `${imp} ÷ ${d} = 몫 ${w}, 나머지 ${r}이므로 자연수 ${w}과 진분수 ${r}/${d}를 합쳐 ${ans}예요.`,
      `${imp}/${d} = ${d}/${d}가 ${w}개 + ${r}/${d}`));
  }
  if(kind===1){
    const d=rand(3,12), w=rand(1,8), r=rand(1,d-1);
    return single(N(`대분수 ${josa(mixedText(w,r,d),'을/를')} 가분수 □/${d}로 나타낼 때 □는 얼마인가요?`,w*d+r,
      `자연수 ${w}은 ${w*d}/${d}이므로 분자는 ${w} × ${d} + ${r} = ${w*d+r}이에요.`,'',
      {[w+r]:`자연수 ${w}을 그냥 더하지 않고, ${w} × ${d} = ${w*d}조각으로 바꾼 뒤 ${josa(r,'을/를')} 더해요!`},[w+r,w*r+d]));
  }
  const d=rand(5,16), a=rand(3,d-1), b=rand(1,a-1);
  return single(F(`${a}/${d} − ${josa(`${b}/${d}`,'을/를')} 계산하고 기약분수로 약분하면?`,a-b,d,
    `분모가 같으므로 분자끼리 ${a} − ${b} = ${a-b}을 계산해 ${frac(a-b,d)}이에요.`,
    barDiagram(a-b,d,`${a}/${d}에서 ${b}/${d} 빼기`)));
}
function mixedSubDeep(kind){
  if(kind===0){
    const d=rand(4,11), w2=rand(1,4), w1=w2+rand(1,4), r2=rand(2,d-1), r1=rand(1,r2-1);
    const nw=w1-1-w2, nr=d+r1-r2;
    const ans=nw===0?`${nr}/${d}`:mixedText(nw,nr,d);
    const noBorrow=mixedText(w1-w2,r2-r1,d), forgotDec=mixedText(w1-w2,nr,d);
    const alts=[noBorrow,forgotDec,mixedText(nw+1,Math.max(1,nr-1),d),`${nr}/${d}`,mixedText(nw+2,nr,d)];
    return single(step(`받아내림하여 ${mixedText(w1,r1,d)} − ${josa(mixedText(w2,r2,d),'을/를')} 계산하면? (약분하지 않은 분모 ${d} 기준)`,ans,alts,
      `${r1}/${d}에서 ${r2}/${d}를 뺄 수 없으므로 자연수 1을 ${d}/${d}로 받아내려 ${mixedText(w1-1,d+r1,d)} − ${mixedText(w2,r2,d)} = ${ans}이에요.`,
      `${mixedText(w1,r1,d)} → ${mixedText(w1-1,d+r1,d)}`,
      {[noBorrow]:`뒤의 분자에서 앞의 분자를 거꾸로 빼면 안 돼요! 자연수 1을 ${d}/${d}로 빌려와서 빼 보세요.`,
       [forgotDec]:`자연수에서 1을 빌려주었으니 자연수 부분이 1 줄어든 것을 확인해 보세요!`}));
  }
  if(kind===1){
    const d=rand(3,12), w=rand(2,9), r=rand(1,d-1);
    const ans=mixedText(w-1,d-r,d);
    return single(step(`자연수에서 분수를 빼요. ${w} − ${r}/${d}의 값은?`,ans,
      [mixedText(w,d-r,d),mixedText(w-1,r,d),`${w-1}/${d}`,mixedText(w+1,d-r,d),mixedText(w,r,d)],
      `${w} 중 1을 ${d}/${d}로 바꾸면 ${mixedText(w-1,d,d)} − ${r}/${d} = ${ans}이에요.`,
      `${w} = ${w-1}과 ${d}/${d}`,
      {[mixedText(w,d-r,d)]:`${w}에서 1을 ${d}/${d}로 바꾸어 썼으므로 자연수는 ${w-1}이 남아요!`}));
  }
  if(kind===2){
    const w2=rand(1,6), w1=w2+rand(1,6), d2=rand(5,9), d1=rand(1,d2-1);
    const a=w1*10+d1, b=w2*10+d2, diff=a-b;
    const revWrong=(w1-w2)*10+(d2-d1);
    return single(D(`${fixed(a)} − ${josa(fixed(b),'은/는')}?`,diff,
      `0.1이 ${a}개에서 ${b}개를 빼면 ${diff}개이므로 ${fixed(diff)}예요.`,
      `${fixed(a)} − ${fixed(b)} (일의 자리에서 1 = 0.1×10 받아내림)`,
      {[fixed(revWrong)]:`소수 첫째 자리 ${d1}에서 ${d2}를 못 뺄 때는 일의 자리에서 1(0.1 열 개)을 빌려와야 해요!`,[fixed(diff+10)]:`일의 자리에서 1을 빌려주었으니 일의 자리가 1 줄어들어요!`},
      [revWrong,diff+10]));
  }
  const a=rand(105,495), b=rand(12,a-10), f2=n=>(n/100).toFixed(2);
  if(rand(0,1)===0){
    return single(N(`소수 ${f2(a)}에는 0.01이 모두 몇 개 들어 있나요?`,a,
      `1은 0.01이 100개, 0.1은 0.01이 10개이므로 모두 ${a}개예요.`,'',
      {[a%100]:`소수점 앞의 자연수 ${Math.floor(a/100)}에도 0.01이 ${Math.floor(a/100)*100}개 들어 있어요!`},[a%100,Math.floor(a/10)]));
  }
  const ans=a-b;
  return single(step(`${f2(a)} − ${josa(f2(b),'은/는')}?`,f2(ans),[f2(ans+1),f2(ans-1),f2(ans+10)],
    `0.01이 ${a}개에서 ${b}개를 빼면 ${ans}개이므로 ${f2(ans)}이에요.`));
}
registerMath(15, ['분수와 소수의 뺄셈 · 대분수',`🍰 1보다 큰 분수는 대분수와 가분수로 바꾸어 나타낼 수 있어요.

• 분자가 분모보다 크거나 같은 분수는 가분수(예: 7/4), 자연수와 진분수를 함께 쓴 분수는 대분수(예: 1과 3/4)예요.
• 분수 뺄셈에서 앞의 분자가 더 작으면 자연수 1을 분모만큼의 조각(예: 4/4)으로 받아내려 빼요.
• 소수 뺄셈도 소수점을 맞추고, 모자라면 앞자리 1을 작은 단위 10개로 받아내려 계산해요.
• 1을 100칸으로 똑같이 나눈 한 칸은 0.01(소수 둘째 자리)이에요.

💡 자연수 1을 빌려줄 때 앞자리 자연수를 1 줄이는 것을 꼭 확인해요.`, '자연수 1을 조각으로 받아내려 대분수와 소수의 뺄셈을 해결해요.',mixedSubBasic,3,mixedSubDeep,4]);

function contestMath15(kind){
  if(kind===0){
    const bottle=rand(2,8), halfWater=rand(4,18), full=bottle+2*halfWater, half=bottle+halfWater;
    return single(D(`물이 가득 찬 물통의 무게는 ${fixed(full)}kg이고, 물을 정확히 절반 마신 뒤 재었더니 ${fixed(half)}kg이었어요. 빈 물통만의 무게는 몇 kg인가요?`,bottle,
      `마신 물 절반의 무게가 ${fixed(full)} − ${fixed(half)} = ${fixed(halfWater)}kg이므로, 남은 물 절반도 ${fixed(halfWater)}kg이에요. 빈 물통은 ${fixed(half)} − ${fixed(halfWater)} = ${fixed(bottle)}kg이에요.`,
      `[빈 통 + 물 전체] = ${fixed(full)}kg,  [빈 통 + 물 절반] = ${fixed(half)}kg`));
  }
  if(kind===1){
    const a=rand(25,95), b=rand(6,22), wrong=a+b, right=a-b;
    return single(D(`어떤 소수에서 ${josa(fixed(b),'을/를')} 빼야 할 것을 잘못하여 더했더니 ${fixed(wrong)}이 되었어요. 바르게 계산한 답은 얼마인가요?`,right,
      `처음 소수는 ${fixed(wrong)} − ${fixed(b)} = ${fixed(a)}이고, 바르게 ${josa(fixed(b),'을/를')} 빼면 ${fixed(right)}이에요.`));
  }
  const a=rand(5,60), gap=rand(3,25);
  return single(D(`수직선에서 ${josa(fixed(a),'과/와')} ${fixed(a+2*gap)}의 한가운데에 있는 소수는 얼마인가요?`,a+gap,
    `두 수 사이의 거리는 ${fixed(2*gap)}이고 절반인 ${fixed(gap)}만큼 오른쪽으로 가면 ${fixed(a+gap)}이에요.`));
}
registerContest('math', 15, '절반 줄어든 양과 거꾸로 계산하기로 숨은 소수를 찾아요.', contestMath15, 3);
