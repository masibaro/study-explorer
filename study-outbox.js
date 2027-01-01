'use strict';
const StudyOutbox = (() => {
  const kind = 'outbox';
  const paths = new Set(['awards','mistakes','review','stars']);
  const tab = Math.random().toString(36).slice(2);
  const busy = new Set();
  let sequence = 0, lastTime = 0;
  function enqueue(profile,path,body) {
    if (!profile || !paths.has(path)) throw new Error('별 계정의 저장 요청이 아니에요.');
    lastTime = Math.max(Date.now(),lastTime);
    const id = `${lastTime}-${tab}-${String(++sequence).padStart(8,'0')}`;
    return {id,durable:ProgressStore.put(profile,kind,id,{path,body})};
  }
  function pending(profile) {
    return [...ProgressStore.list(profile,kind)]
      .filter(([,item]) => paths.has(item?.path) && item.body && typeof item.body==='object')
      .sort(([a],[b]) => a.localeCompare(b));
  }
  async function flush(profile,{current,request,accept,acknowledge,changed,retry=false}) {
    if (!profile || busy.has(profile)) return;
    busy.add(profile);
    const drain = async () => {
      let sent = 0;
      while (true) {
        const next = pending(profile)[0];
        if (!next) break;
        const [id,item] = next;
        if (!current() || navigator.onLine===false) break;
        if (item.attempted && !retry) return {sent,uncertain:true};
        // A crash or lost response after POST is not proof that the write failed.
        if (!ProgressStore.put(profile,kind,id,{...item,attempted:true})) {
          ProgressStore.put(profile,kind,id,item);
          return {sent,storageFailed:true};
        }
        changed();
        let result;
        try {
          result = await request(item.path,{...item.body,profile});
          accept(item,result);
        } catch (error) {
          const rejected = error.status>=400 && error.status<500;
          if (rejected) ProgressStore.put(profile,kind,id,{path:item.path,body:item.body});
          return {sent,error,uncertain:!rejected};
        }
        const cleared = ProgressStore.remove(profile,kind,id);
        sent++;
        acknowledge(id,item,result);
        if (!cleared) return {sent,cleanupFailed:true};
      }
      return {sent};
    };
    try {
      // A same-origin lock keeps two supported tabs from replaying the same outbox.
      if (navigator.locks?.request) return await navigator.locks.request(`study-explorer-outbox:${profile}`,drain);
      return await drain();
    } finally {
      busy.delete(profile);
      changed();
    }
  }
  return {enqueue,pending,flush,affects:(event,profile) => ProgressStore.affects(event,profile,kind),
    volatile:profile => ProgressStore.hasVolatile(profile,kind)};
})();
