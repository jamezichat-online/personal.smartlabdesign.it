(function(){
 'use strict';
 const planetEffects=['moon','dust','glint','storm','cloud','rings','corona'];
 const planetLines=['La Luna fa capolino!','Sbuffi rossi in vista!','Mercurio fa l’occhiolino!','Giove ha un gran vortice!','Cucù, nuvole di Venere!','Guarda quanti anelli!','Il Sole fa il pieno di luce!'];
 function activityIcon(text,icon){
  const words=text.toLocaleLowerCase('it');
  if(/\basilo\b|\bscuola\b/.test(words))return 'backpack';
  if(/\bgioc/.test(words))return 'blocks';
  return ({'⌂':'backpack','♥':'heart','☀':'kite','♫':'music','✦':'star'})[icon]||'star';
 }
 const api={activityIcon,planetEffects,planetLines};
 if(typeof module!=='undefined')module.exports=api;else window.OrbitToys=api;
})();
