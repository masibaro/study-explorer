'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname,'..');
const flush = () => new Promise(resolve=>setImmediate(resolve));
const json = (data,status=200) => new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json'}});
const camel = name => name.replace(/-([a-z])/g,(_,c)=>c.toUpperCase());

function sharedStorage(seed={}) {
  const data = new Map(Object.entries(seed)), receivers = [], messages = [];
  function open(receive) {
    receivers.push(receive);
    function change(key,value) {
      const oldValue = data.get(key)??null;
      if (value===null) data.delete(key);
      else data.set(key,value);
      if (value!==oldValue) for (const listener of receivers) {
        if (listener!==receive) messages.push(()=>listener({key,newValue:value,oldValue}));
      }
    }
    return {
      get length() { return data.size; },
      key: index => [...data.keys()][index]??null,
      getItem: key => data.get(key)??null,
      setItem: (key,value) => change(key,String(value)),
      removeItem: key => change(key,null)
    };
  }
  return {open,data,deliver(){while(messages.length)messages.shift()();}};
}

function matches(element,selector) {
  let match = true;
  selector = selector.replace(/:not\(([^)]+)\)/g,(_,inner)=>{
    if (matches(element,inner)) match=false;
    return '';
  });
  if (!match) return false;
  if (selector===':disabled') return element.disabled;
  selector = selector.replace(/\[([\w-]+)(?:="([^"]+)")?\]/g,(_,name,value)=>{
    const actual=element.getAttribute(name);
    if (actual===null || (value!==undefined && actual!==value)) match=false;
    return '';
  });
  if (selector.startsWith('#')) return match && element.id===selector.slice(1);
  if (selector.startsWith('.')) return match && element.className.split(' ').includes(selector.slice(1));
  return match && (!selector || element.tagName===selector.toUpperCase());
}

function documentFor(html,loadScript) {
  let focus;
  class Element {
    constructor(tag,attributes={}) {
      this.tagName=tag.toUpperCase();this.parent=null;this.children=[];this.text='';
      this.attributes={};this.dataset={};this.events=new Map();this.style={setProperty(){}};
      this.hidden=false;this.disabled=false;this.value='';this.className='';this.open=false;
      this.classList={
        add:name=>this.classList.toggle(name,true),
        toggle:(name,on)=>{
          const classes=new Set(this.className.split(' ').filter(Boolean));
          if(on??!classes.has(name))classes.add(name);else classes.delete(name);
          this.className=[...classes].join(' ');
        }
      };
      for (const [name,value] of Object.entries(attributes)) this.setAttribute(name,value);
    }
    setAttribute(name,value) {
      this.attributes[name]=String(value);
      if (name.startsWith('data-')) this.dataset[camel(name.slice(5))]=String(value);
      else if (['hidden','disabled','open'].includes(name)) this[name]=true;
      else if (name==='class') this.className=String(value);
      else if (['id','value','src','href'].includes(name)) this[name]=String(value);
    }
    getAttribute(name) {
      if (name.startsWith('data-')) return this.dataset[camel(name.slice(5))]??null;
      return this.attributes[name]??null;
    }
    removeAttribute(name) { delete this.attributes[name]; }
    get firstElementChild() { return this.children[0]; }
    get lastChild() { return this.children.at(-1); }
    get isConnected() { return this===doc.documentElement||!!this.parent?.isConnected; }
    get textContent() { return this.text+this.children.map(child=>child.textContent).join(''); }
    set textContent(text) { this.replaceChildren();this.text=String(text); }
    append(...elements) {
      for (const child of elements) {
        if (typeof child==='string') { this.text+=child;continue; }
        child.parent=this;this.children.push(child);
        if (this===doc.head && child.tagName==='SCRIPT') queueMicrotask(()=>loadScript(child));
      }
    }
    replaceChildren(...elements) {
      for (const child of this.children) child.parent=null;
      this.children=[];this.text='';this.append(...elements);
    }
    addEventListener(type,listener) {
      if (!this.events.has(type)) this.events.set(type,[]);
      this.events.get(type).push(listener);
    }
    emit(type) {
      const event={target:this,currentTarget:this,preventDefault(){}};
      for(const listener of this.events.get(type)||[]) listener(event);
      this[`on${type}`]?.(event);
    }
    click() { if(!this.disabled){this.focus();this.emit('click');} }
    focus() { if (!this.disabled && !this.hidden) focus=this; }
    scrollIntoView() {}
    contains(other) { return this===other||this.children.some(child=>child.contains(other)); }
    querySelector(selector) { return this.querySelectorAll(selector)[0]??null; }
    querySelectorAll(selector) {
      const results=[];
      const groups=selector.split(',').map(part=>part.trim().split(/\s+/));
      const visit=element=>{
        if(groups.some(parts=>{
          if(!matches(element,parts.at(-1)))return false;
          let ancestor=element.parent;
          for(let i=parts.length-2;i>=0;i--){
            while(ancestor&&!matches(ancestor,parts[i]))ancestor=ancestor.parent;
            if(!ancestor)return false;
            ancestor=ancestor.parent;
          }
          return true;
        }))results.push(element);
        element.children.forEach(visit);
      };
      this.children.forEach(visit);
      return results;
    }
  }
  const doc={
    documentElement:new Element('html'),head:new Element('head'),body:new Element('body'),
    createElement:tag=>new Element(tag),createElementNS:(_,tag)=>new Element(tag),
    get activeElement(){return focus?.isConnected&&!focus.disabled?focus:this.body;},
    querySelector:selector=>doc.documentElement.querySelector(selector),
    querySelectorAll:selector=>doc.documentElement.querySelectorAll(selector),
    getElementById:id=>doc.documentElement.querySelector('#'+id)
  };
  doc.documentElement.append(doc.head,doc.body);
  // Parse the controls from the actual page instead of duplicating its IDs in the fixture.
  const stack=[doc.body];
  const markup=html.match(/<body>([\s\S]*)<\/body>/)[1].replace(/<script\b[\s\S]*?<\/script>/g,'');
  for (const [token] of markup.matchAll(/<\/?[\w-]+(?:\s+(?:[^"'<>]|"[^"]*"|'[^']*')*)?\s*>|[^<]+/g)) {
    if(!token.startsWith('<')) { if(token.trim())stack.at(-1).append(token.trim());continue; }
    const [,closing,tag,attrs]=token.match(/^<(\/?)([\w-]+)([\s\S]*?)>$/);
    if(closing){stack.pop();continue;}
    const attributes=Object.fromEntries([...attrs.matchAll(/([\w-]+)(?:="([^"]*)")?/g)].map(([,key,value])=>[key,value??'']));
    const element=new Element(tag,attributes);stack.at(-1).append(element);
    if(!['input','br','hr','img','meta','link','area','source'].includes(tag))stack.push(element);
  }
  return doc;
}

async function page(file,{url=`https://offline.invalid/class/course/${file}`,storage=sharedStorage(),api,missing=[],confirm=()=>true}={}) {
  const location=new URL(url), base=new URL('.',location), assets=[], requests=[], errors=[], events=new Map();
  const emit=(name,event)=>{ for(const listener of events.get(name)||[])listener(event); };
  const localStorage=storage.open(event=>emit('storage',event));
  function asset(relative) {
    const href=new URL(relative,location);
    assert.equal(href.origin,location.origin);
    assert.ok(href.pathname.startsWith(base.pathname), `asset outside deployment path: ${href}`);
    const name=href.pathname.slice(base.pathname.length);
    assets.push(name);
    if(missing.includes(name))throw new Error(`Missing fixture asset: ${name}`);
    return {href:href.href,body:fs.readFileSync(path.join(root,name),'utf8')};
  }
  const html=asset(file.split('?')[0]).body;
  function run(code,name){vm.runInContext(code,context,{filename:name});}
  function loadScript(script) {
    let source;
    try{source=asset(script.src);}
    catch(error){if(script.onerror){script.onerror(error);return;}throw error;}
    document.currentScript={src:source.href};
    try{run(source.body,script.src);}
    catch(error){errors.push(error);}
    finally{document.currentScript=null;}
    script.onload?.();
  }
  const document=documentFor(html,loadScript);
  const navigator={onLine:true};
  const context=vm.createContext({document,location,localStorage,navigator,URL,URLSearchParams,AbortController,setTimeout,clearTimeout,
    confirm,console:{warn(){},error(error){errors.push(error);}},
    addEventListener(name,callback){if(!events.has(name))events.set(name,[]);events.get(name).push(callback);},
    async fetch(relative,options){
      const target=new URL(relative,location);
      assert.equal(target.origin,location.origin);
      assert.ok(target.pathname.startsWith(`${base.pathname}api/`));
      const endpoint=target.pathname.slice(`${base.pathname}api/`.length);
      const body=options.body===undefined?undefined:JSON.parse(options.body);
      requests.push({endpoint,body});
      return api?api(endpoint,body):new Response('static: not found',{status:404});
    }
  });
  context.window=context;
  for(const [,attrs,code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)){
    const src=attrs.match(/\bsrc="([^"]+)"/)?.[1];
    if(src)loadScript({src});else run(code,file);
  }
  await flush();
  return {document,assets,requests,errors,navigator,emit,run:code=>vm.runInContext(code,context),
    get:id=>document.getElementById(id),find:selector=>document.querySelector(selector)};
}

module.exports={page,json,sharedStorage,flush};
