const valid=(v,n=32)=>Number.isInteger(v)&&v>=0&&v<Math.min(n,32)&&(v<12||v>15);
export function pair(x,a,b,n=32){
 if(!valid(x?.[a],n)||!valid(x?.[b],n)||x[a]===x[b])return null;
 return {[a]:x[a],[b]:x[b]};
}
export function decode(s){
 const m=/^#joymap=(-|\d{1,2}),(-|\d{1,2}),(-|\d{1,2}),(-|\d{1,2})$/.exec(s);
 if(!m)return null;
 const [c,b,o,i]=m.slice(1).map(v=>v==='-'?null:Number(v));
 const controls=pair({confirm:c,back:b},'confirm','back'),zoom=pair({out:o,in:i},'out','in');
 if((!controls&&(c!==null||b!==null))||(!zoom&&(o!==null||i!==null))||(!controls&&!zoom)||controls&&zoom&&[c,b].some(v=>v===o||v===i))return null;
 return {controls,zoom};
}
export function merge(map,controls,zoom,n){
 const c=pair(map?.controls,'confirm','back',n),z=pair(map?.zoom,'out','in',n);
 let cn=c??pair(controls,'confirm','back',n),zn=z??pair(zoom,'out','in',n);
 const conflict=Boolean(cn&&zn&&[cn.confirm,cn.back].some(v=>v===zn.out||v===zn.in));
 if(conflict){if(c&&!z)zn=null;else cn=null;}
 return {controls:cn,zoom:zn,imported:!!(c||z),conflict};
}
export function saved(storage,prefix,id,shape,a,b,n){
 const newKey=prefix+id+':'+shape;
 const load=k=>{try{return pair(JSON.parse(storage.getItem(k)),a,b,n);}catch{return null;}};
 const exact=load(newKey);if(exact)return exact;
 for(let i=storage.length-1;i>=0;i--){
  const k=storage.key(i);if(!k?.startsWith(prefix+id+':')||!k.endsWith(':'+shape))continue;
  const slot=k.slice((prefix+id+':').length,-(':'+shape).length);
  if(!/^\d+$/.test(slot))continue;
  const result=load(k);if(result){try{storage.setItem(newKey,JSON.stringify(result));}catch{}return result;}
 }
 return null;
}
export function rightPreset(p){
 const id=p?.id??'';
 if(p?.mapping==='standard'||p?.axes?.length!==4||p?.buttons?.length!==17||
    !/joy[ -]?con.*(?:\(r\)|right)/i.test(id)||/\(l\)|left|\(l\s*\/\s*r\)|\bpair(?:ed)?\b|\bcombined\b/i.test(id))return null;
 return {controls:{confirm:2,back:0},zoom:{out:4,in:5}};
}
