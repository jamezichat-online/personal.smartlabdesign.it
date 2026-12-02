"use strict";

const characters = [
  { id: "cagliostro", name: "Cagliostro", title: "Campione di Ilmater", kind: "Umano · Sacerdote",
    intro: "Il sacerdote della compagnia. Affronta lo scontro con il martello in una mano e lo scudo nell’altra.",
    size: [647,1016,1], colors: ["#edc699","#3d2626","#885745"], feet: [[25,99,15],[78,99,17]], cover: [.12,24,3,0],
    gear: [["Martello da guerra","Arma contundente con testa in metallo, decorata con l’emblema delle mani legate.",14,17],["Scudo di Ilmater","Scudo con l’emblema delle mani legate, ripreso anche sulle vesti del sacerdote.",79,45]],
    deity: ["Ilmater","Dio della resistenza","Due mani legate ai polsi da un cordone rosso."] },
  { id: "kaleb", name: "Kaleb Mano Silente", alias: "Desmond Al Ramal", word: "Kaleb\nMano Silente", title: "Campione di Shar", kind: "Umano · Ninja / Guerriero",
    intro: "Impugna sempre due katane contemporaneamente. Il Macellaio porta il veleno sul filo. La Katana d’Ombra è legata a Shar.",
    size: [761,1014,1], colors: ["#e3b3f1","#32243b","#644768"], feet: [[27,99,14],[67,97,18]], cover: [.71,27,2,4],
    gear: [["Il Macellaio","Katana fisica dal profilo aggressivo. Il filo avvelenato ha un bagliore verde-giallo.",28,62],["Katana d’Ombra","La seconda katana, legata a Shar. L’aura viola accompagna una lama che favorisce l’occultamento.",85,62]],
    deity: ["Shar","Dea dell’oscurità e della perdita","Disco nero cinto da un anello viola scuro."] },
  { id: "j", name: "J", title: "Campione di Mask", kind: "Mezzelfo · Ladro",
    intro: "Infiltratore della compagnia, equipaggiato per muoversi furtivamente e combattere con la balestra.",
    size: [646,1013,.97], colors: ["#dec2a4","#342b26","#695442"], feet: [[32,99,15],[77,98,17]], cover: [.27,24,2,1],
    gear: [["Balestra","La balestra è confermata nelle indicazioni più recenti del dossier.",77,43],["Medaglione a maschera","Il medaglione richiama il suo patrono, Mask.",63,26],["Due pugnali ricurvi","Le due lame ricurve sono visibili nel ritratto di riferimento del dossier."]],
    deity: ["Mask","Dio dei ladri","Maschera nera."] },
  { id: "durnim", name: "Durnim", title: "Campione di Auril", kind: "Duergar · Mago",
    intro: "Mago duergar. Canalizza la magia attraverso il cristallo alla sommità del suo bastone arcano.",
    size: [577,848,.76], colors: ["#b9d9f3","#252d48","#505686"], feet: [[28,99,17],[66,97,20]], cover: [.41,20,1,2],
    gear: [["Bastone arcano","Il bastone con cristallo accompagna la sua magia arcana.",86,7],["Pergamene e fiale","Fanno parte del suo equipaggiamento documentato."]],
    deity: ["Auril","Dea dell’inverno","Fiocco di neve a sei punte."] },
  { id: "turok", name: "Turok", title: "Campione di Grumbar", kind: "Nano · Guerriero",
    intro: "Guerriero dalla corporatura bassa e robusta. Impugna a due mani una grande ascia da guerra nanica.",
    size: [745,832,.78], colors: ["#f0b78c","#392b22","#775038"], feet: [[20,99,19],[65,97,24]], cover: [.86,27,3,5],
    gear: [["Ascia da guerra nanica","Grande ascia bipenne impugnata a due mani.",82,19]],
    deity: ["Grumbar","Signore elementale della terra","Montagne su un campo viola."],
  },
  { id: "aramil", name: "Aramil", title: "Campione di Eilistraee", kind: "Mezzo drow · Guerriero",
    intro: "Guerriero corazzato. Impugna contemporaneamente una spada dalla lama dorata luminosa e una argentata.",
    size: [996,1510,.92], colors: ["#d7c8f3","#30253c","#574d76"], feet: [[26,99,14],[66,95,23]], cover: [.55,22,4,3],
    gear: [["Lama dorata","Spada dalla lama dorata luminosa.",37,66],["Lama d’argento","Spada dalla lama argentata.",84,68],["Armatura nera","Armatura nera e mantello viola.",36,27]],
    deity: ["Eilistraee","Signora della Danza","Spada d’argento davanti alla luna piena, con un nimbo di filamenti. Variante storica."],
  },
];
const hand = 'M34 71V62L23 52l-7-15q-2-5 2-6 2-1 5 4l5 8-7-24q-1-5 3-5 2 0 3 4l8 19-4-25q0-5 3-5 3 0 4 5l5 23 1-20q0-4 3-4 3 0 3 4l2 27 3-6q3-5 6-3 2 2 0 7l-4 13-9 12v8z';
const emblems = {
  cagliostro: `<g fill="#e9dfcc" stroke="#a79581" stroke-width="1.25" stroke-linejoin="round"><path d="${hand}"/><path d="${hand}" transform="translate(98 6) scale(-.84 .97)"/></g><path d="M32 63q12 11 42 5M33 68q12 11 42 4m-18 2 8 10m-9-10-8 9" fill="none" stroke="#dc4c4a" stroke-width="3.6" stroke-linecap="round"/>`,
  kaleb: '<circle cx="48" cy="48" r="31" fill="#060509" stroke="#9e68c5" stroke-width="2"/><circle cx="48" cy="48" r="28" fill="none" stroke="#672989" stroke-width="6"/>',
  j: '<path fill="#131016" stroke="#bab1a5" stroke-width="1.7" fill-rule="evenodd" d="M11 31q17-7 37 2 20-9 37-2l-5 21q-4 13-18 12-10-2-14-10-4 8-14 10-14 1-18-12zm11 11q11 0 19 8-9 5-15-1zm52 0q-11 0-19 8 9 5 15-1z"/>',
  durnim: `<g stroke="#c8e9ff" stroke-width="2.6" fill="none" stroke-linecap="round">${[0,60,120,180,240,300].map(turn => `<path transform="rotate(${turn} 48 48)" d="M48 48V11m-9 9 9 7 9-7m-12 14 3 3 3-3"/>`).join("")}</g><circle cx="48" cy="48" r="4" fill="#e0f3ff"/>`,
  turok: '<path d="M13 18h70v49L48 83 13 67z" fill="#4a2867" stroke="#80628d" stroke-width="1.8"/><path d="M16 65l20-29 10 13 12-20 23 36z" fill="#c6a889" stroke="#ecd2b1" stroke-width="1.7"/><path d="M36 36l4 15-7-1-7 7zm22-7 8 25-8-5-7 4z" fill="#eee0d5"/>',
  aramil: '<g stroke="#c6cce2" fill="none" stroke-width="1.2"><path d="M47 13C18 7 5 49 24 65S46 76 41 86m9-73c29-6 42 36 23 52S51 76 56 86M40 11C13 13 7 46 18 63m37-52c27 2 33 35 22 52"/><circle cx="48" cy="45" r="23" fill="#b9c1d9"/></g><path d="M48 12l5 13-2 34h10v5H51v11l-3 4-3-4V64H35v-5h10l-2-34z" fill="#f3f5ff" stroke="#5d6482" stroke-width="1.4"/>',
};
const $ = (selector, root = document) => root.querySelector(selector);
const el = (tag, cls, copy) => Object.assign(document.createElement(tag), {className: cls || "", textContent: copy || ""});
const vars = (node, values) => Object.entries(values).forEach(([key, value]) => node.style.setProperty("--" + key, value));
const views = Object.fromEntries([...document.querySelectorAll("main > .view")].map(node => [node.id, node]));
const sigilURL = id => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">${emblems[id]}</svg>`);
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
const count = characters.length;
const wrap = n => ((n % count) + count) % count;
const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
const ratio = c => c.size[0] / c.size[1];
const indexLabel = n => `${String(n + 1).padStart(2, "0")} / 06`;
const routeFor = n => "#personaggio/" + characters[wrap(n)].id;

function portrait(c, variant = "", alt = "") {
  const img = el("img");
  img.src = `assets/${c.id}${variant}.webp`;
  img.alt = alt;
  img.draggable = false;
  return img;
}
function shadow(c) {
  const box = el("div", "portrait-shadow");
  box.setAttribute("aria-hidden", "true");
  const [a,b] = c.feet;
  const spots = [[(a[0]+b[0])/2+12,(a[1]+b[1])/2-1,b[0]-a[0]+52],a,b];
  spots.forEach(([x,y,w], i) => {
    const spot = el("span", i ? "contact" : "contact cast");
    vars(spot,{fx:x+"%",fy:y+"%",fw:w+"%"});
    box.append(spot);
  });
  return box;
}

const ensemble = $("#ensemble");
const lineup = characters.map(c => {
  const figure = el("div","cover-person");
  const [center,width,layer,entry] = c.cover;
  vars(figure,{center:center*100+"%",width:width+"%",ratio:ratio(c),stature:c.size[2],layer,entry:entry*85+"ms"});
  figure.append(shadow(c),portrait(c));
  ensemble.append(figure);
  return {figure,center,target:0,offset:0};
});
const hero = views.cover;
let heroAim = [0,0], heroPos = [0,0], heroRAF = 0, heroLast = 0;
function moveHero(now) {
  heroRAF = 0;
  const gain = 1 - Math.exp(-(heroLast ? Math.min(64,now-heroLast) : 16.7)/96);
  heroLast = now;
  heroPos = heroPos.map((v,i) => v+(heroAim[i]-v)*gain);
  vars(hero,{"dice-x":-27*heroPos[0]+"px","dice-y":-17*heroPos[1]+"px","scape-x":-8*heroPos[0]+"px","scape-y":-5*heroPos[1]+"px"});
  for (const p of lineup) {
    const delta = p.target-p.offset;
    p.offset = Math.abs(delta)<.08 ? p.target : p.offset + delta*gain;
    vars(p.figure,{repel:p.offset+"px"});
  }
  if (lineup.some(p => p.target!==p.offset) || heroAim.some((v,i)=>Math.abs(v-heroPos[i])>.004)) heroRAF = requestAnimationFrame(moveHero);
  else heroLast = 0;
}
hero.addEventListener("pointermove", e => {
  if (motion.matches || !finePointer.matches) return;
  const r = hero.getBoundingClientRect(), g = ensemble.getBoundingClientRect();
  if (!r.width || !g.width) return;
  heroAim = [2*(e.clientX-r.left)/r.width-1,2*(e.clientY-r.top)/r.height-1];
  const x = (e.clientX-g.left)/g.width, y = (g.bottom-e.clientY)/g.height;
  const vertical = clamp((y+.03)/.09,0,1)*clamp((1.09-y)/.10,0,1);
  for (const p of lineup) {
    const d = p.center-x;
    p.target = clamp(1-Math.abs(d)/.32,0,1)**1.4 * vertical * Math.tanh(d/.032) * clamp(g.width*.028,11,25);
  }
  if (!heroRAF) heroRAF=requestAnimationFrame(moveHero);
});
hero.addEventListener("pointerleave", () => {
  heroAim = [0,0];
  lineup.forEach(p => { p.target=0; });
  if (!heroRAF && !motion.matches) heroRAF=requestAnimationFrame(moveHero);
});

let view = "", selected = 0, position = 0, target = 0, orbitRAF = 0, gesture, suppressClick = 0;
let wheelSum = 0, wheelLast = -Infinity, wheelStep = -Infinity;
let displayed = -1, detailIndex = -1, detailScene, direction = 1;
const orbit = $("#orbit");
const orbitFigures = characters.map((c,i) => {
  const figure = el("div","orbit-person");
  const button = el("button","orbit-hit");
  button.type = "button";
  button.setAttribute("aria-label",c.name);
  const images = ["","-soft","-haze"].map(v => portrait(c,v));
  images.slice(1).forEach(image=>{ image.loading="lazy"; image.decoding="async"; });
  figure.append(shadow(c),...images,button);
  orbit.append(figure);
  button.addEventListener("click",() => {
    if (performance.now()<suppressClick) return;
    if (selected===i) openDetail();
    else {
      const current=Math.round(position);
      target=current+wrap(i-current+count/2)-count/2;
      glide(false);
    }
  });
  return {figure,button,images};
});
function renderOrbit() {
  const w=orbit.clientWidth, h=orbit.clientHeight;
  if (!w || !h) return;
  const mobile=w<=650;
  selected=wrap(Math.round(position));
  if (displayed!==selected) {
    displayed=selected;
    const c=characters[selected];
    $("#roster-name").textContent=c.name;
    $("#roster-allegiance").textContent=c.title;
    $("#roster-counter").textContent=indexLabel(selected);
    $("#roster-kit").replaceChildren(...c.gear.map(([name])=>el("li","",name)));
  }
  for (const [i,{figure,button,images}] of orbitFigures.entries()) {
    const c=characters[i], angle=(i-position)/count*Math.PI*2;
    const depth=(1+Math.cos(angle))/2, front=depth**2.35;
    const size=Math.min(h*(mobile?.72:.905),w*(mobile?1.08:.61))*c.size[2];
    const x=w/2+Math.sin(angle)*w*(mobile?.62:.46)*(.54+depth*.46);
    const y=h*(mobile?.77:.934)-(1-front)*h*(mobile?.18:.29);
    const soft=clamp((1-depth)/.25,0,1), far=clamp((.75-depth)/.53,0,1);
    images[0].style.opacity=1-soft;
    images[1].style.opacity=soft*(1-far);
    images[2].style.opacity=far;
    Object.assign(figure.style,{height:size+"px",width:size*ratio(c)+"px",transform:`translate(${x-size*ratio(c)/2}px,${y-size}px) scale(${.35+front*.65})`,opacity:.11+.89*depth**1.12,zIndex:Math.round(depth*100),pointerEvents:depth<.37?"none":"auto"});
    vars(figure,{shadow:.4+front*.6});
    button.tabIndex=i===selected?0:-1;
    if (i===selected) button.setAttribute("aria-current","true");
    else button.removeAttribute("aria-current");
  }
}
function glide(byWheel) {
  cancelAnimationFrame(orbitRAF);
  const start=position, end=target, at=performance.now(), distance=Math.abs(end-start);
  const duration=motion.matches?0:byWheel?Math.min(860,630+distance*100):Math.min(570,360+distance*55);
  const frame=now=>{
    const t=duration?clamp((now-at)/duration,0,1):1;
    const amount=byWheel?t**3*(10+t*(6*t-15)):1-(1-t)**3;
    position=start+(end-start)*amount;
    renderOrbit();
    if (t<1) orbitRAF=requestAnimationFrame(frame);
  };
  orbitRAF=requestAnimationFrame(frame);
}
function advance(step, wheel=false) {
  if (view==="detail") {
    views.detail.classList.toggle("wheel-turn",wheel);
    direction=step;
    location.hash=routeFor(selected+step);
  } else if (view==="roster") {
    const end=target+step;
    if (wheel && Math.abs(end-Math.round(position))>1) return;
    target=end;
    glide(wheel);
  }
}
function openDetail() {
  direction=1;
  location.hash=routeFor(selected);
}
orbit.addEventListener("pointerdown",e=>{
  if (e.button!==0 || !e.isPrimary) return;
  cancelAnimationFrame(orbitRAF);
  gesture={id:e.pointerId,x:e.clientX,y:e.clientY,start:position,drag:false};
});
window.addEventListener("pointermove",e=>{
  if (!gesture || gesture.id!==e.pointerId) return;
  const delta=e.clientX-gesture.x;
  if (!gesture.drag && Math.abs(delta)<8) return;
  if (!gesture.drag && Math.abs(e.clientY-gesture.y)>Math.abs(delta)) {
    gesture=undefined;
    glide(false);
    return;
  }
  gesture.drag=true;
  orbit.classList.add("dragging");
  position=gesture.start-delta/Math.max(108,orbit.clientWidth*.19);
  renderOrbit();
});
function endDrag(e) {
  if (!gesture || e.pointerId!==gesture.id) return;
  if (gesture.drag) {
    target=Math.round(position);
    suppressClick=performance.now()+260;
    orbit.classList.remove("dragging");
  }
  gesture=undefined;
  glide(false);
}
window.addEventListener("pointerup",endDrag);
window.addEventListener("pointercancel",endDrag);

function handleWheel(e) {
  if (e.ctrlKey || e.metaKey || gesture) return;
  const horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY);
  if (view==="detail" && !horizontal && views.detail.clientWidth<=650) return;
  const delta=horizontal?e.deltaX:e.deltaY;
  if (!delta) return;
  if (view==="detail" && !horizontal) {
    const panel=e.target.closest(".equipment");
    const limit=panel?panel.scrollHeight-panel.clientHeight:0;
    if (limit>1) return;
  }
  e.preventDefault();
  const now=performance.now(), side=Math.sign(delta);
  if (now-wheelLast>160 || Math.sign(wheelSum)!==side) wheelSum=0;
  wheelLast=now;
  wheelSum=clamp(wheelSum+delta*(e.deltaMode===1?34:e.deltaMode===2?90:1),-100,100);
  if (Math.abs(wheelSum)<52 || now-wheelStep<(view==="detail"?740:255)) return;
  wheelSum=0;
  wheelStep=now;
  advance(side,true);
}
views.roster.addEventListener("wheel",handleWheel,{passive:false});
views.detail.addEventListener("wheel",handleWheel,{passive:false});

const portraitIndex = $("#portrait-index");
characters.forEach((character, index) => {
  const link = linked("", routeFor(index), "portrait-link");
  const image = portrait(character);
  const caption = el("span", "", character.name);
  link.append(image, caption);
  portraitIndex.append(link);
});

function createDossier(c) {
  const scene=$("#profile").content.firstElementChild.cloneNode(true);
  scene.dataset.character=c.id;
  const word=c.word||c.name;
  vars(scene,{accent:c.colors[0],surface:c.colors[1],halo:c.colors[2],ratio:ratio(c),stature:clamp(c.size[2]+.06,.84,1),word:clamp(168/Math.max(...word.split("\n").map(line=>line.length)),13,61)+"vw"});
  const fields={".dossier-word":word,h1:c.name,".allegiance":c.title,".classification":c.kind,".intro":c.intro};
  for (const [selector,copy] of Object.entries(fields)) $(selector,scene).textContent=copy;
  if (c.alias) {
    const alias=$(".alias",scene);
    alias.textContent=c.alias;
    alias.hidden=false;
  }
  const [deity]=c.deity;
  const profile=campaign.heroes[c.id];
  $(".hero-physical",scene).textContent=profile.height+" · "+profile.profile;
  for (const [chapter,copy] of profile.milestones) {
    const item=el("li");
    item.append(linked(campaign.chapters[chapter].title,chapterHref(chapter)),el("p","",copy));
    $(".hero-timeline",scene).append(item);
  }
  $(".divinity-name",scene).textContent=deity;
  $(".divinity-aspect",scene).textContent = "Emblema illustrativo";
  $(".divinity img",scene).src = sigilURL(c.id);
  const deityEntry=campaign.codex.find(entry=>entry.title===deity);
  if (deityEntry) $(".divinity-sources",scene).append(linked("Apri nel Codex",codexHref(deityEntry.id)));
  $(".divinity-symbol",scene).textContent="Dossier · p. "+profile.page;
  $(".portrait",scene).prepend(shadow(c),portrait(c,"",c.name+" a figura intera con il suo equipaggiamento"));
  const parts=[];
  const profileTabs = [...scene.querySelectorAll("[data-profile-panel]")];
  const panels = [...scene.querySelectorAll("[data-panel]")];
  function selectPanel(name) {
    for (const panel of panels) panel.hidden = panel.dataset.panel !== name;
    for (const tab of profileTabs) tab.setAttribute("aria-pressed", String(tab.dataset.profilePanel === name));
  }
  profileTabs.forEach(tab => tab.addEventListener("click", () => selectPanel(tab.dataset.profilePanel)));
  let active=-1;
  function show(index) {
    active=active===index?-1:index;
    parts.forEach(({button,description,hotspot,plus},i)=>{
      const open=i===active;
      button.setAttribute("aria-expanded",String(open));
      hotspot?.setAttribute("aria-pressed",String(open));
      description.hidden=!open;
      plus.textContent=open?"−":"+";
    });
  }
  c.gear.forEach(([name,copy,x,y],i)=>{
    const row=el("div","equipment-item"), button=el("button"), description=el("p","",copy);
    button.type="button";
    description.id=`${c.id}-gear-${i}`;
    description.hidden=true;
    button.setAttribute("aria-controls",description.id);
    button.setAttribute("aria-expanded","false");
    const number=el("span","",String(i+1).padStart(2,"0")), plus=el("span","","+");
    number.setAttribute("aria-hidden","true"); plus.setAttribute("aria-hidden","true");
    button.append(number,el("span","",name),plus);
    button.addEventListener("click",()=>show(i));
    row.append(button,description);
    $(".equipment-list",scene).append(row);
    if (x === undefined || y === undefined) { parts.push({button,description,plus}); return; }
    const hotspot=el("button","hotspot",String(i+1));
    hotspot.type="button";
    hotspot.setAttribute("aria-pressed","false");
    hotspot.setAttribute("aria-label",name);
    vars(hotspot,{x:x+"%",y:y+"%"});
    hotspot.addEventListener("click",()=>{
      selectPanel("kit");
      if (active !== i) show(i);
      button.focus({preventScroll:true});
    });
    $(".hotspots",scene).append(hotspot);
    parts.push({button,description,hotspot,plus});
  });
  return scene;
}
function renderDetail(index, inside) {
  if (detailScene && detailIndex===index) return;
  const scene=createDossier(characters[index]), scenes=$("#detail-scenes");
  if (inside && detailScene && !motion.matches) {
    scenes.querySelectorAll(".leave").forEach(node=>node.remove());
    const old=detailScene;
    old.inert=true;
    old.setAttribute("aria-hidden","true");
    vars(old,{outgoing:-direction*23+"vw"});
    old.classList.add("leave");
    setTimeout(()=>old.remove(),views.detail.classList.contains("wheel-turn")?780:510);
    vars(scene,{incoming:direction*22+"vw"});
    scene.classList.add("enter");
    scenes.append(scene);
    scene.getBoundingClientRect();
    requestAnimationFrame(()=>{
      scene.classList.remove("enter");
      scene.classList.add("is-new");
    });
  } else {
    scenes.replaceChildren(scene);
    scene.classList.add("is-new");
  }
  detailIndex=index;
  detailScene=scene;
  $("#detail-counter").textContent=indexLabel(index);
  [...portraitIndex.children].forEach((link, i) => {
    if (i === index) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}
function syncRoute() {
  const hash=location.hash;
  const index=hash.startsWith("#personaggio/")?characters.findIndex(c=>c.id===hash.slice(13)):-1;
  const previous=view;
  const [route, subroute=""] = hash.slice(1).split("/");
  view=index>=0?"detail":hash==="#compagnia"?"roster":companionRoutes[route]||"cover";
  for (const [key,node] of Object.entries(views)) node.hidden=key!==view;
  document.querySelectorAll("[data-nav]").forEach(link=>{
    if (link.dataset.nav===(view==="detail"?"roster":view)) link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  });
  if (view!==previous) {
    if (previous==="roster") cancelAnimationFrame(orbitRAF);
    if (previous==="detail") views.detail.classList.remove("wheel-turn");
    wheelSum=0;
    wheelLast=wheelStep=-Infinity;
  }
  if (view==="detail") {
    selected=position=target=index;
    renderDetail(index,previous==="detail");
  } else if (view==="roster") renderOrbit();
  else renderCompanion(view, subroute);
  if (view!==previous || view==="detail" || view==="chronicle") window.scrollTo(0,0);
  if (previous && view!==previous) {
    const heading=views[view].querySelector("h1");
    heading?.setAttribute("tabindex","-1");
    heading?.focus({preventScroll:true});
  }
  document.title=view==="detail"?characters[selected].name+" · Roll for Imagination":"Roll for Imagination";
}
$("#inspect").addEventListener("click",openDetail);
document.querySelectorAll("[data-step]").forEach(button=>button.addEventListener("click",()=>advance(Number(button.dataset.step))));
window.addEventListener("keydown",e=>{
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !["roster","detail"].includes(view) || e.target.closest("input,textarea,select")) return;
  if (e.key==="Escape") {
    location.hash=view==="detail"?"#compagnia":"#";
  } else if (["ArrowLeft","ArrowRight"].includes(e.key)) {
    e.preventDefault();
    advance(e.key==="ArrowLeft"?-1:1);
  }
});
window.addEventListener("resize",renderOrbit);
$(".skip").addEventListener("click",event=>{
  event.preventDefault();
  $("#main-content").focus();
});
window.addEventListener("hashchange",syncRoute);
initializeCompanion();
syncRoute();
