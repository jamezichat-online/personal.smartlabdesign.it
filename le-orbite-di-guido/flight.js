(function(){
 'use strict';
 const planetSource=(index,animate)=>animate?'spin-'+index+'.webp?v='+(index===6?11:7):'planet-'+index+'.webp?v='+(index===6?11:4);
 const shouldPuff=(landing,reduce)=>landing&&!reduce;
 const api={planetSource,shouldPuff};
 if(typeof module!=='undefined')module.exports=api;else window.OrbitFlight=api;
})();
