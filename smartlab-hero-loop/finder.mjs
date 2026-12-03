// Folders on the virtual desktop open a real, accessible window over the hero.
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

export function makeFinder(dialog){
  const title=dialog.querySelector('h2'), list=dialog.querySelector('ul'), close=dialog.querySelector('.finder-close');
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  return function open(key){
    const folder=FOLDERS[key];if(!folder||dialog.open)return;
    title.textContent=folder.title;
    list.replaceChildren(...folder.items.map(([name,about,href])=>{
      const li=document.createElement('li'), a=document.createElement('a');
      const label=document.createElement('strong'), note=document.createElement('span');
      a.href=href;label.textContent=name;note.textContent=about;a.append(label,note);li.append(a);return li;
    }));
    dialog.showModal();
  };
}

// A live window dragged over a folder takes its place in the hit order.
export function covers(a,b){return a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top}
