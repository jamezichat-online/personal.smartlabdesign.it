// Folders open a real, accessible window: on the virtual desktop when it is
// large enough, otherwise over the whole page.
import {PORTRAIT} from './layout.mjs?v=desk-2';
export const FOLDERS={
  projects:{title:'Projects',items:[
    ['The Right One','Cinematic story','/the-right-one/'],
    ['Giggiooo Burger','Brand experience','/giggiooo-burger-v2/'],
    ['3D Video Frames','Interactive tool','/3d-frames/'],
    ['Void Signal','Brand, shop, web and social','/voidsignal/'],
    ['Type Lens','Creative coding','/type-lens/'],
    ['POMATA','Fashion brand experience','/pomata/'],
    ['Ideas Into Worlds','Interactive book','/ideas-into-worlds/'],
    ['Gratitude Bloom','Message design tool','/roses-gratitude/']
  ]},
  studio:{title:'SmartLabDesign',items:[
    ['The studio','Selected work and approach','/'],
    ['Founder','The path, drawn as a metro map','/linea-talluto/'],
    ['Get in touch','Jamez.ichat@gmail.com','mailto:Jamez.ichat@gmail.com']
  ]}
};

// Below this size the virtual screen cannot hold readable labels.
export const deskFits=({width,height})=>width>=640&&height*.94>=260;

export function makeFinder(dialog,{desk,screen,onToggle=()=>{}}){
  const title=dialog.querySelector('h2'), list=dialog.querySelector('ul'), close=dialog.querySelector('.finder-close');
  const home=dialog.parentElement, portrait=matchMedia(PORTRAIT);
  let opener=null;
  const embedded=()=>dialog.classList.contains('on-desk');
  const fits=()=>!portrait.matches&&desk.dataset.view==='pov'&&deskFits(screen.getBoundingClientRect());
  function shut(){if(dialog.open)dialog.close()}
  close.addEventListener('click',shut);
  dialog.addEventListener('click',e=>{if(e.target===dialog)shut()});
  dialog.addEventListener('close',()=>{
    onToggle(false);
    const free=document.activeElement===document.body||dialog.contains(document.activeElement);
    if(embedded()&&free)opener?.focus({preventScroll:true});
  });
  // The window on the desktop is not modal: it handles Escape and outside presses.
  addEventListener('keydown',e=>{if(e.key==='Escape'&&dialog.open&&embedded()){e.preventDefault();shut()}});
  addEventListener('pointerdown',e=>{if(dialog.open&&embedded()&&!dialog.contains(e.target))shut()},true);
  function open(key,from){
    const folder=FOLDERS[key];if(!folder||dialog.open)return;
    title.textContent=folder.title;
    list.replaceChildren(...folder.items.map(([name,about,href])=>{
      const li=document.createElement('li'), a=document.createElement('a');
      const icon=document.createElement('i'), label=document.createElement('strong'), note=document.createElement('span');
      icon.className=href.startsWith('mailto:')?'document':'folder';icon.setAttribute('aria-hidden','true');
      a.href=href;label.textContent=name;note.textContent=about;a.append(icon,label,note);li.append(a);return li;
    }));
    const onDesk=fits();
    dialog.classList.toggle('on-desk',onDesk);
    (onDesk?desk:home).append(dialog);
    opener=from;
    if(onDesk){dialog.show();close.focus({preventScroll:true})}else dialog.showModal();
    onToggle(onDesk);
  }
  // A resize may leave no room on the virtual screen.
  const refit=()=>{if(dialog.open&&embedded()&&!fits())shut()};
  return {open,shut,refit,get isOpen(){return dialog.open}};
}

// A live window dragged over a folder takes its place in the hit order.
export function covers(a,b){return a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top}
