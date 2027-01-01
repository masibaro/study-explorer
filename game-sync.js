'use strict';
const SyncChannel = (() => {
  let channel = null;
  let sequence = 0;
  const sender=Math.random().toString(36).slice(2);
  try { if ('BroadcastChannel' in window) channel = new BroadcastChannel('study-explorer-sync'); }
  catch (error) { console.warn(error); }
  return {
    notify(type) {
      const payload = {type,id:`${sender}:${++sequence}`};
      try { channel?.postMessage(payload); } catch (error) { console.warn(error); }
      try { localStorage.setItem('study-explorer-ping', JSON.stringify(payload)); } catch (error) { console.warn(error); }
    },
    subscribe(handler) {
      const recent=new Set();
      const receive=message=>{
        if (message?.id) {
          if (recent.has(message.id)) return;
          recent.add(message.id);
          if (recent.size>32) recent.delete(recent.values().next().value);
        }
        handler(message);
      };
      if (channel) channel.addEventListener('message', event => receive(event.data));
      window.addEventListener('storage', event => {
        if (event.key === 'study-explorer-ping' && event.newValue) {
          try { receive(JSON.parse(event.newValue)); } catch (error) { console.warn(error); }
        }
      });
    }
  };
})();
const GameSync = {
  serverPage: ['http:','https:'].includes(location.protocol),
  async request(path, body) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const options = {credentials:'same-origin', mode:'same-origin', cache:'no-store', signal:controller.signal};
      if (body !== undefined) Object.assign(options, {
        method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)
      });
      const response = await fetch(`api/${path}`, options);
      if (!response.headers.get('Content-Type')?.includes('application/json')) throw new Error('별 계정 서버 응답을 읽을 수 없어요.');
      const data = await response.json();
      if (!response.ok || !data || typeof data!=='object' || Array.isArray(data) || data.error || data.ok===false || data.success===false) {
        throw Object.assign(new Error(data?.error || '서버 요청을 확인하지 못했어요.'),{status:response.status,code:data?.code});
      }
      return data;
    } catch (error) {
      if (error instanceof TypeError || error.name === 'AbortError') throw new Error('서버 연결을 확인하고 다시 시도해 주세요.', {cause:error});
      throw error;
    } finally { clearTimeout(timer); }
  },
  session() { return this.request('session'); },
  save(profile, data) { return this.request('games', {...data, profile}); },
  notify: type => SyncChannel.notify(type),
  subscribe: handler => SyncChannel.subscribe(handler)
};
function watchGameSession(update,failed,invalidate=()=>{}) {
  let version=0;
  async function refresh() {
    if (!GameSync.serverPage) return;
    const request=++version;
    try {
      const data=await GameSync.session();
      if (request!==version) return;
      if (data.profile!==null && (typeof data.profile!=='string' || !data.profile)) throw new Error('별 계정을 확인하지 못했어요.');
      update(data);
    } catch (error) { if (request===version) failed(error); }
  }
  GameSync.subscribe(message=>{
    if (message?.type==='session') {
      invalidate();
      refresh();
    }
  });
  window.addEventListener('focus',refresh);
  window.addEventListener('online',refresh);
  return refresh;
}
const GameProgress = (() => {
  const bounded = (value,max) => Number.isInteger(value)&&value>=0&&value<=max?value:0;
  const legacyKeys = {play:'play-explorer-v1',circuit:'circuit-explorer-v1'};
  function scores(profile,kind) {
    const result=ProgressStore.scores(profile,kind);
    if (profile===null) {
      const legacy=ProgressStore.readLegacy(legacyKeys[kind]);
      if (kind==='circuit') result.circuit=Math.max(bounded(legacy,7),result.circuit||0);
      if (kind==='play' && legacy && typeof legacy==='object' && !Array.isArray(legacy)) {
        for (const [id,value] of Object.entries(legacy)) result[id]=Math.max(bounded(value,3),result[id]||0);
      }
    }
    return result;
  }
  function track({kind,id,max,payload,remote,render}) {
    let profile=null,saved=0,version=0,saving=false,ready=!GameSync.serverPage,error='';
    const local=owner=>bounded(scores(owner,kind)[id],max);
    const completed=()=>Math.max(saved,local(profile));
    function show(changed=false) {
      const missing=local(profile)>saved, onlyTab=ProgressStore.hasVolatile(profile,kind);
      const message=error || (!GameSync.serverPage?'브라우저에서만 사용하는 진행 기록이에요.':!ready?'별 계정을 확인하는 중이에요. 게스트로 플레이할 수 있어요.':
        !profile?'게스트 기록은 이 브라우저에만 남아요. 계정에 가져오려면 직접 선택해 주세요.':saving?'서버에 진행 기록을 저장하는 중이에요…':
        missing?'서버 저장을 기다리는 진행 기록이 있어요.':`서버에서 확인한 기록: ${saved}단계`);
      render({completed:completed(),canImport:!!profile&&ready&&local(null)>completed(),
        message:message+(onlyTab&&(!profile||missing)?' 브라우저에 저장하지 못한 진도는 이 탭에만 남아요.':'')},changed);
    }
    async function flush() {
      if (!profile || !ready || error || saving || local(profile)<=saved || navigator.onLine===false) return;
      const owner=profile, generation=version;
      saving=true;show();
      try {
        while (version===generation && ready && local(owner)>saved) {
          const requested=local(owner);
          const result=await GameSync.save(owner,payload(requested));
          if (version!==generation) break;
          const confirmed=remote(result);
          if ((Object.hasOwn(result,'profile') && result.profile!==owner) || bounded(confirmed,max)<requested) {
            throw new Error('서버가 저장된 단계를 확인해 주지 않았어요.');
          }
          saved=Math.max(saved,confirmed);
          GameSync.notify('progress');
        }
      } catch (failure) {
        if (version===generation) error=`서버 저장을 확인하지 못했어요. ${failure.message} 다시 확인할 수 있어요.`;
      } finally {
        saving=false;show();
        if (version!==generation) flush();
      }
    }
    const refresh=watchGameSession(data=>{
      const changed=profile!==data.profile;
      if (changed) { profile=data.profile;version++;saved=0; }
      if (profile) saved=Math.max(saved,bounded(remote(data),max));
      ready=true;error='';show(changed);flush();
    },()=>{
      ready=false;error='별 계정 서버를 확인할 수 없어요. 브라우저의 진행 기록을 표시해요.';show();
    },()=>{
      const changed=profile!==null;
      version++;profile=null;saved=0;ready=false;error='';show(changed);
    });
    window.addEventListener('storage',event=>{
      if (ProgressStore.affects(event,profile,kind) || ProgressStore.affects(event,null,kind) || event.key===legacyKeys[kind]) {
        show();flush();
      }
    });
    return {completed,refresh,show,
      record(value) {
        ProgressStore.score(profile,kind,id,value);show();flush();
      },
      importGuest() {
        const value=local(null);
        if (!profile || !ready || value<=completed()) return;
        if (window.confirm('이 브라우저의 게스트·이전 게임 기록을 현재 별 계정에 복사할까요? 내 기록일 때만 가져오세요.')) {
          ProgressStore.score(profile,kind,id,value);show();flush();
        }
      }};
  }
  return {scores,track};
})();
