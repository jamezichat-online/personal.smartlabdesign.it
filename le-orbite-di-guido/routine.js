(function(){
 'use strict';
 const grandmaMissions={
  '2026-12-15':'Cerchiamo sassi rossi con nonna!',
  '2026-12-16':'Costruiamo un razzo con nonna!',
  '2026-12-17':'Disegniamo un pianeta con nonna!'
 };
 function routineFor(day,e,{christmas=false,date}={}){
  const grandmaMission=grandmaMissions[date], grandmaNight=date==='2026-12-15'||date==='2026-12-16', momReturns=date==='2026-12-17';
  const weekend=day>=5, bothParents=weekend||christmas;
  const cousins=date==='2026-12-12'&&!e.custom;
  const afternoon=grandmaMission
    ? {id:'afternoon',label:'Pomeriggio',text:grandmaMission,toy:'blocks',crew:['grandma']}
    : cousins
    ? {id:'afternoon',label:'Pomeriggio',text:'Giochi spaziali con i cuginetti!',icon:'✦'}
    : day===5&&!e.two
    ? {id:'afternoon',label:'Pomeriggio',text:'Guardiamo la partita di papà!',toy:'papiro-volley',crew:[]}
    : {id:'afternoon',label:'Pomeriggio',text:e.two||'Giochiamo!',icon:'✦'};
  return [
   {id:'morning',label:'Mattina',text:cousins?'Arrivano Viola, Roby e gli zii!':weekend&&!e.custom?'Buongiorno!':e.text,icon:weekend&&!e.custom?'☀':e.icon||'⌂'},
   afternoon,
   {id:'night',label:'Sera',text:grandmaNight?'Ninna con nonna':momReturns?'Torna mamma per la nanna':bothParents?'Ninna con mamma e papà':'Ninna con mamma',toy:'sleep',crew:grandmaNight?['grandma']:bothParents?['mom','dad']:['mom']}
  ];
 }
 const api={routineFor};
 if(typeof module!=='undefined')module.exports=api;else window.OrbitRoutine=api;
})();
