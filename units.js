'use strict';
const UnitLoader = (() => {
  const counts = Object.freeze({math:17, science:12, english:28});
  const base = new URL('.', document.currentScript.src);
  const requests = new Map();
  function load(subject, index) {
    if (!Object.hasOwn(counts,subject) || !Number.isInteger(index) || index<0 || index>=counts[subject]) {
      return Promise.reject(new Error('등록되지 않은 단원이에요.'));
    }
    const path = `units/unit-${subject}-${String(index).padStart(2,'0')}.js`;
    if (!requests.has(path)) {
      requests.set(path,new Promise((resolve,reject) => {
        const script = document.createElement('script');
        script.src = new URL(path,base).href;
        script.onload = resolve;
        script.onerror = () => reject(new Error(`단원 파일을 불러오지 못했어요: ${path}`));
        document.head.append(script);
      }));
    }
    return requests.get(path);
  }
  return {counts,load,loadAll:() => Promise.all(Object.entries(counts).flatMap(([subject,count]) =>
    Array.from({length:count},(_,index) => load(subject,index))))};
})();
