'use strict';
const SyncChannel = (() => {
  let channel = null;
  try { if ('BroadcastChannel' in window) channel = new BroadcastChannel('study-explorer-sync'); }
  catch (error) { console.warn(error); }
  return {
    notify(type) {
      const payload = {type, at: Date.now()};
      try { channel?.postMessage(payload); } catch (error) { console.warn(error); }
      try { localStorage.setItem('study-explorer-ping', JSON.stringify(payload)); } catch (error) { console.warn(error); }
    },
    subscribe(handler) {
      if (channel) channel.addEventListener('message', event => handler(event.data));
      window.addEventListener('storage', event => {
        if (event.key === 'study-explorer-ping' && event.newValue) {
          try { handler(JSON.parse(event.newValue)); } catch (error) { console.warn(error); }
        }
      });
    }
  };
})();
const GameSync = {
  async request(path, body) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const options = {credentials:'same-origin', mode:'same-origin', cache:'no-store', signal:controller.signal};
      if (body !== undefined) Object.assign(options, {
        method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)
      });
      const response = await fetch(`api/${path}`, options);
      if (!response.headers.get('Content-Type')?.includes('application/json')) throw new Error('서버 응답을 읽을 수 없어요.');
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || '서버 요청이 실패했어요.');
      return data;
    } catch (error) {
      if (error instanceof TypeError || error.name === 'AbortError') throw new Error('서버 연결을 확인하고 다시 시도해 주세요.', {cause:error});
      throw error;
    } finally { clearTimeout(timer); }
  },
  session() { return this.request('session'); },
  async save(profile, data) {
    const result = await this.request('games', {profile, ...data});
    SyncChannel.notify('progress');
    return result;
  },
  notify: type => SyncChannel.notify(type),
  subscribe: handler => SyncChannel.subscribe(handler)
};
