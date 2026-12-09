(function(){
 'use strict';
 const worlds=[
  {name:'Luna',color:'#d8dced',type:'satellite'},
  {name:'Marte',color:'#ff9d76',type:'pianeta'},
  {name:'Mercurio',color:'#e4c9ad',type:'pianeta'},
  {name:'Giove',color:'#ffcb9d',type:'pianeta'},
  {name:'Venere',color:'#ffe2a5',type:'pianeta'},
  {name:'Saturno',color:'#f9d998',type:'pianeta'},
  {name:'Sole',color:'#ffbb65',type:'stella'}
 ];
 const shifted=(d,i)=>new Date(d.getTime()+i*86400000);
 const dateISO=(d,i)=>shifted(d,i).toISOString().slice(0,10);
 const dayNumber=(d,i)=>shifted(d,i).getUTCDate();
 const landingFor=(i,today,reduce)=>i===today&&!reduce;
 const api={worlds,dateISO,dayNumber,landingFor};
 if(typeof module!=='undefined')module.exports=api;else window.OrbitSolar=api;
})();
