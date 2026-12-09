(function(){
 'use strict';
 function routineFor(day,e,{christmas=false}={}){
  const weekend=day>=5, bothParents=weekend||christmas;
  const afternoon=day===5&&!e.two
    ? {id:'afternoon',label:'Pomeriggio',text:'Guardiamo la partita di papà!',toy:'papiro-volley',crew:[]}
    : {id:'afternoon',label:'Pomeriggio',text:e.two||'Giochiamo!',icon:'✦'};
  return [
   {id:'morning',label:'Mattina',text:weekend&&!e.custom?'Buongiorno!':e.text,icon:weekend&&!e.custom?'☀':e.icon||'⌂'},
   afternoon,
   {id:'night',label:'Sera',text:bothParents?'Ninna con mamma e papà':'Ninna con mamma',toy:'sleep',crew:bothParents?['mom','dad']:['mom']}
  ];
 }
 const api={routineFor};
 if(typeof module!=='undefined')module.exports=api;else window.OrbitRoutine=api;
})();
