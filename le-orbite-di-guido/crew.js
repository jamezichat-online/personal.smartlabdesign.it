(function(){
 'use strict';
 const crew=[{role:'dad',label:'Papà'},{role:'mom',label:'Mamma'},{role:'grandma',label:'Nonna'}];
 const choose=role=>crew.find(person=>person.role===role)||crew[0];
 if(typeof module!=='undefined'){module.exports={crew,choose};return}
 const opener=document.getElementById('crewOpen'),gallery=document.getElementById('crewGallery');
 const portrait=document.getElementById('crewPortrait'),name=document.getElementById('crewName'),choices=document.getElementById('crewChoices');
 const buttons=crew.map(({role,label})=>{
  const button=document.createElement('button');button.type='button';button.className='crew-choice';button.dataset.role=role;
  const thumb=document.createElement('span');thumb.className='portrait';thumb.dataset.role=role;thumb.setAttribute('aria-hidden','true');
  const title=document.createElement('span');title.textContent=label;
  button.append(thumb,title);button.addEventListener('click',()=>select(role));choices.append(button);return button;
 });
 function select(role){
  const person=choose(role);gallery.dataset.role=person.role;portrait.dataset.role=person.role;
  portrait.setAttribute('aria-label',person.label+' in versione astronauta');name.textContent=person.label;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.role===person.role)));
 }
 opener.addEventListener('click',()=>{select(portrait.dataset.role);gallery.showModal()});
})();
