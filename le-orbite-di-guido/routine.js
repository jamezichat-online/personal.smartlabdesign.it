(function(){
 'use strict';
 function routineFor(day,e,{christmas=false,date}={}){
  const weekend=day>=5, bothParents=weekend||christmas;
  const cousins=date==='2026-12-12'&&!e.custom;
  const afternoon=cousins
    ? {id:'afternoon',label:'Pomeriggio',text:'Giochi spaziali con i cuginetti!',icon:'✦'}
    : day===5&&!e.two
    ? {id:'afternoon',label:'Pomeriggio',text:'Guardiamo la partita di papà!',toy:'papiro-volley',crew:[]}
    : {id:'afternoon',label:'Pomeriggio',text:e.two||'Giochiamo!',icon:'✦'};
  return [
   {id:'morning',label:'Mattina',text:cousins?'Arrivano Viola, Roby e gli zii!':weekend&&!e.custom?'Buongiorno!':e.text,icon:weekend&&!e.custom?'☀':e.icon||'⌂'},
   afternoon,
   {id:'night',label:'Sera',text:bothParents?'Ninna con mamma e papà':'Ninna con mamma',toy:'sleep',crew:bothParents?['mom','dad']:['mom']}
  ];
 }
 const api={routineFor};
 if(typeof module!=='undefined')module.exports=api;else window.OrbitRoutine=api;
})();
