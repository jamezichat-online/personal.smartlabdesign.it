(()=>{
 'use strict';
 const dialog=document.getElementById('missionDay');
 let start=null;
 function isOutside(e){
  if(e.target!==dialog)return false;
  const r=dialog.getBoundingClientRect();
  return e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top||e.clientY>=r.bottom;
 }
 dialog.addEventListener('pointerdown',e=>{
  if(e.isPrimary===false)return;
  start=e.button===0&&isOutside(e)?[e.clientX,e.clientY]:null;
 });
 dialog.addEventListener('pointercancel',()=>{start=null});
 dialog.addEventListener('close',()=>{start=null});
 dialog.addEventListener('click',e=>{
  const from=start;start=null;
  if(dialog.open&&from&&isOutside(e)&&Math.hypot(e.clientX-from[0],e.clientY-from[1])<=12)dialog.close();
 });
})();
