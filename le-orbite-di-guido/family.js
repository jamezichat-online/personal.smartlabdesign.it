(function(){
 'use strict';
 function roleFor(text){
  const words=(String(text).toLocaleLowerCase('it').match(/[\p{L}]+/gu)||[]);
  const roles=[['papà','dad'],['nonna','grandma'],['mamma','mom']].filter(([word])=>words.includes(word));
  return roles.length===1?roles[0][1]:'';
 }
 if(typeof module!=='undefined') module.exports={roleFor};
 else window.OrbitFamily={roleFor};
})();
