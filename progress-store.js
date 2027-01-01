'use strict';
const ProgressStore = (() => {
  const prefix = 'study-explorer-progress-v2:';
  const volatile = new Map();
  const bucket = (profile,kind) => `${prefix}${profile===null?'guest':`profile:${encodeURIComponent(profile)}`}:${kind}:`;
  const key = (profile,kind,id) => bucket(profile,kind)+encodeURIComponent(id);
  function readLegacy(name) {
    try { return JSON.parse(localStorage.getItem(name)); }
    catch { return null; }
  }
  function put(profile,kind,id,value) {
    const name = key(profile,kind,id);
    try {
      localStorage.setItem(name,JSON.stringify(value));
      volatile.delete(name);
      return true;
    } catch {
      volatile.set(name,value);
      return false;
    }
  }
  function remove(profile,kind,id) {
    const name = key(profile,kind,id);
    try {
      localStorage.removeItem(name);
      volatile.delete(name);
      return true;
    } catch {
      volatile.set(name,undefined);
      return false;
    }
  }
  function list(profile,kind) {
    const group = bucket(profile,kind), entries = new Map();
    try {
      for (let i=0;i<localStorage.length;i++) {
        const name = localStorage.key(i);
        if (name?.startsWith(group) && !volatile.has(name)) {
          try { entries.set(decodeURIComponent(name.slice(group.length)),JSON.parse(localStorage.getItem(name))); }
          catch { /* Skip a corrupt entry without dropping the rest of this profile. */ }
        }
      }
    } catch { /* Storage may be unavailable; include the tab's records below. */ }
    for (const [name,value] of volatile) {
      if (value!==undefined && name.startsWith(group)) entries.set(decodeURIComponent(name.slice(group.length)),value);
    }
    return entries;
  }
  // A separate key for each achieved score avoids replacing another tab's higher score.
  const score = (profile,kind,id,value) => put(profile,kind,`${id}/${value}`,{id,value});
  function scores(profile,kind) {
    const result = Object.create(null);
    for (const entry of list(profile,kind).values()) {
      if (typeof entry?.id!=='string' || !Number.isInteger(entry.value) || entry.value<0) continue;
      result[entry.id] = Math.max(result[entry.id]||0,entry.value);
    }
    return result;
  }
  function affects(event,profile,kind) {
    return event.key===null || event.key?.startsWith(bucket(profile,kind));
  }
  function hasVolatile(profile,kind) {
    return [...volatile].some(([name,value]) => value!==undefined &&
      (kind===undefined || name.startsWith(bucket(profile,kind))));
  }
  window.addEventListener('beforeunload',event => {
    if (hasVolatile()) { event.preventDefault(); event.returnValue=''; }
  });
  return {readLegacy,put,remove,list,score,scores,affects,hasVolatile};
})();
