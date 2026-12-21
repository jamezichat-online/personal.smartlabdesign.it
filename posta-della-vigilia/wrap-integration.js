'use strict';
(function(global){
 const toChild=n=>n==='Roby'?'roby':'viola';
 const status=(opened,ready)=>opened?'Scartato':ready?'Da scartare':'Sigillato · 25 dic';
 function cards(n,count,ready,gifts={}){
  const child=toChild(n),safeCount=Math.max(0,Math.min(6,Number(count)||0));
  return Array.from({length:safeCount},(_,i)=>{
   const pack=i+1,text=status(!!gifts[pack]?.opened,ready);
   return '<button type="button" class="giftcard giftcard-wrapped" data-pack="'+pack+'"><img class="gift-wrap-thumb" src="wrapped-previews/'+child+'-'+pack+'.webp" width="288" height="272" alt="" draggable="false"><strong>Pacco '+pack+'</strong><small>'+text+'</small></button>';
  }).join('');
 }
 function photoSource(reveal,href){
  try{
   if(typeof reveal?.src!=='string')return null;
   const page=new URL(href),u=new URL(reveal.src,page);
   if(u.origin!==page.origin||!['http:','https:','blob:'].includes(u.protocol))return null;
   return u.href;
  }catch{return null;}
 }
 function mergeGiftState(gift,next){
  if(typeof next?.opened!=='boolean'||typeof next.ribbon!=='boolean'||!Number.isFinite(next.percent))return null;
  let wrapV2=null;
  if(next.wrapV2&&typeof next.wrapV2==='object'){
   const t=JSON.stringify(next.wrapV2);if(t.length>180000)return null;
   wrapV2=next.wrapV2;
  }
  const was=!!gift.opened, previousPercent=Number(gift.wrapPercent)||0;
  gift.ribbon=!!(gift.ribbon||next.ribbon||next.opened);
  gift.opened=!!(was||next.opened);
  gift.wrapV2=gift.opened?null:wrapV2;
  const percent=gift.opened?100:Math.max(previousPercent,Math.min(99,Math.max(0,Math.round(next.percent))));
  gift.wrapPercent=percent;
  return {percent,opened:gift.opened,ribbon:gift.ribbon,justOpened:!was&&gift.opened};
 }
 function mount({host,gift,pack,child,reveal,onChange,onOpen,onReady,release,sound}){
  const frame=document.createElement('iframe'),origin=location.origin,photo=photoSource(reveal,location.href);
  const target=new URL('wrapped/index.html',location.href);
  target.search=new URLSearchParams({embed:'1',pack:toChild(child),slot:String(pack)}).toString();
  frame.className='gift-interactive-frame';
  frame.title='Scarta il pacco '+pack+' di '+child;
  const fallback=document.createElement('p');fallback.className='gift-frame-load';fallback.textContent='Babbo Natale sta preparando il pacco…';
  let alive=true,loaded=false;
  const onMessage=ev=>{
   if(!alive||ev.origin!==origin||ev.source!==frame.contentWindow||ev.data?.type!=='santa-wrap-state')return;
   const s=mergeGiftState(gift,ev.data.data);if(!s)return;
   onChange(s.percent,s.opened,s.ribbon);
   if(s.justOpened)onOpen();
  };
  const dispose=()=>{if(!alive)return;alive=false;global.removeEventListener('message',onMessage);watch.disconnect();release?.();};
  const watch=new MutationObserver(()=>{if(!frame.isConnected)dispose();});
  watch.observe(document.body,{childList:true,subtree:true});
  global.addEventListener('message',onMessage);
  frame.addEventListener('load',()=>{
   if(!alive||loaded)return;loaded=true;fallback.hidden=true;onReady?.();
   frame.contentWindow.postMessage({type:'santa-wrap-init',data:{
    opened:!!gift.opened,ribbon:!!gift.ribbon,pieces:gift.pieces,wrapV2:gift.wrapV2||null,
    percent:Number(gift.wrapPercent)||0,photo:photo||undefined,forcePhoto:pack===1&&!!photo&&photo.startsWith('blob:'),
    previewText:typeof reveal==='string'?reveal:'Una sorpresa ti aspetta!',sound:!!sound
   }},origin);
  });
  frame.src=target.href;
  host.classList.add('gift-host-integrated');host.replaceChildren(fallback,frame);
  return {frame,dispose};
 }
 const api={cards,photoSource,mergeGiftState,mount};
 if(typeof module!=='undefined')module.exports=api;
 else global.BottegaWrap=api;
})(globalThis);
