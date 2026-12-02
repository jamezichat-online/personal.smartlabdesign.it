"use strict";

const atlasScales = {all:"Tutti", continent:"Continente", region:"Regione", city:"Città", site:"Luogo", scene:"Scena tattica", depth:"Underdark"};
const atlasEvidence = {setting:"Ambientazione", regional_activity:"Attività documentata", mentioned:"Menzionato", attested_visit:"Visita attestata"};
const atlasIcons = {continent:"chronicle", region:"chronicle", city:"city", site:"quest", scene:"dungeon", depth:"dungeon"};
const replayScenes = [
  ["underdark",0,["kaleb"],"chronicle"], ["underdark",0,[],"dungeon"],
  ["icewind",1,[],"chronicle"], ["cyric",2,["kaleb","aramil","cagliostro","turok"],"battle"],
  [null,3,[],"portal"], ["calimport",3,[],"city"], [null,3,[],"battle"], ["villa",4,[],"dungeon"]
];
const atlasByPlace = new Map(campaign.locations.map(place => [place.id, place]));
const atlasReduced = matchMedia("(prefers-reduced-motion: reduce)");
const atlasState = {id:"faerun", scale:"all", info:"overview", mode:"explore", step:0, seen:0, fog:false, playing:false, timer:0, sceneKey:""};
const atlasReferences = new Map([
  ["tavola-generale", {url:"living-map/maps/world-overview.webp", name:"Tavola generale della campagna", bundled:true}],
  ["tavola-dettaglio", {url:"living-map/maps/faerun-detail.webp", name:"Tavola di dettaglio di Faerûn", bundled:true}]
]);
const atlasReferenceTitles = {"tavola-generale":"Tavola generale", "tavola-dettaglio":"Tavola di dettaglio"};
const atlasStory = atlasData.events.map((event,index) => {
  const [image,chapter,heroes,icon] = replayScenes[index];
  return {...event,image,chapter,heroes,icon};
});

function atlasMarker(category, state = "idle") {
  const image = el("img", "atlas-glyph");
  image.alt = "";
  image.width = image.height = 44;
  image.src = atlasMarkerPath(atlasData.markers.find(marker => marker.id === category).files[state]);
  return image;
}

function atlasMarkerPath(file) {
  return "assets/map-markers/" + file;
}

function atlasRow(title, href, category, selected, copy) {
  const link = linked("", href, "atlas-row");
  link.append(atlasMarker(category, selected ? "selected" : "idle"));
  const text = el("span", "atlas-row-label", title);
  if (copy) text.append(el("small", "", copy));
  link.append(text);
  if (selected) link.setAttribute("aria-current","location");
  if (!selected) {
    const glyph = link.firstElementChild;
    const type = atlasData.markers.find(marker => marker.id === category);
    const replace = state => { glyph.src = atlasMarkerPath(type.files[state]); };
    link.addEventListener("pointerenter", () => replace("hover"));
    link.addEventListener("focus", () => replace("hover"));
    link.addEventListener("pointerleave", () => { if (document.activeElement !== link) replace("idle"); });
    link.addEventListener("blur", () => { if (!link.matches(":hover")) replace("idle"); });
  }
  return link;
}

function atlasPlaceIndex() {
  const query = normalizeSearch($("#atlas-search").value.trim());
  const places = campaign.locations.filter(place => {
    if (atlasState.scale !== "all" && place.level !== atlasState.scale) return false;
    return normalizeSearch(place.title).includes(query);
  });
  const list = $("#atlas-places");
  const active = document.activeElement?.getAttribute("href");
  const restore = list.contains(document.activeElement);
  list.replaceChildren(...places.map(place => atlasRow(place.title, placeHref(place.id), atlasIcons[place.level],
    atlasState.id === place.id, atlasEvidence[place.campaignEvidence])));
  if (!places.length) list.append(el("p", "source-note", "Nessun luogo corrispondente."));
  if (restore) [...list.children].find(link => link.getAttribute("href") === active)?.focus({preventScroll:true});
  $("#atlas-scales").querySelectorAll("button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.scale === atlasState.scale)));
}

function presentAtlasInfo() {
  const replay = atlasState.mode === "replay";
  const record = replay ? atlasStory[atlasState.step] : atlasByPlace.get(atlasState.id);
  const title = record.title;
  const note = $("#map-note");
  const chapters = replay ? [record.chapter] : record.chapters;
  const evidence = replay ? (record.kind === "magical_transition" ? "Passaggio magico" : "Ordine del dossier") : atlasEvidence[record.campaignEvidence];
  const body = [el("p","eyebrow",evidence),el("h2","",title)];
  if (atlasState.info === "overview") {
    body.push(el("p","",record.note),el("p","source-note","Dossier · pp. " + record.dossierPages.join(", ")));
    if (!replay && record.candidateFrameId) {
      const frame = atlasData.frames.find(item => item.id === record.candidateFrameId);
      body.push(el("p","source-note", frame.status === "pending" ? "Tavola cartografica in attesa di verifica." : "Registro cartografico disponibile."));
    }
  }
  if (atlasState.info === "chronicle") {
    const links = chapters.map(i => [campaign.chapters[i].title,chapterHref(i)]);
    const relatedPlaces = replay ? record.placeIds.map(id => atlasByPlace.get(id)) :
      campaign.locations.filter(place => place.parentId === record.id || place.id === record.parentId);
    const groups = [relations("Cronache",links),
      relations("Luoghi collegati",relatedPlaces.map(place => [place.title,placeHref(place.id)])),
      relations("Campioni", (record.heroes || []).map(id => [characters.find(hero => hero.id === id).name,heroHref(id)]))].filter(Boolean);
    body.push(...groups);
  }
  if (atlasState.info === "linked") {
    const codexIds = replay ? ({
      portale:["saira","naerth","zharem"], cyric:["vendicatore","cyric"], calimport:["vashti","lama-silente"],
      agguato:["lama-vipera","vashti"], villa:["otavein","aldric"], nord:["trama-perpetua"]
    }[record.id] || []) : [record.id,...(record.codex || [])];
    const questIds = replay ? ({cyric:["vendicatore"],villa:["bambina","aldric"]}[record.id] || []) : record.quests || [];
    const groups = [
      relations("Codex",campaign.codex.filter(item => codexIds.includes(item.id)).map(item => [item.title,codexHref(item.id)])),
      relations("Missioni",campaign.quests.filter(item => questIds.includes(item.id)).map(item => [item.title,questHref(item.id)]))
    ].filter(Boolean);
    body.push(...groups);
  }
  if (atlasState.info === "reveal") {
    const slot = el("div", "atlas-reveal");
    const help = el("p","source-note","Le rivelazioni territoriali approvate dal Master sono disponibili ai giocatori autenticati.");
    const refresh = control("Carica rivelazioni", "secondary", async () => {
      refresh.disabled = true;
      help.textContent = "Caricamento…";
      try {
        const entries = (await sessionAPI("published")).filter(entry => entry.kind === "location");
        slot.replaceChildren(el("p","source-note",entries.length ? "Luoghi pubblicati dal Master" : "Nessuna rivelazione territoriale pubblicata."));
        entries.forEach(entry => {
          const row = el("details","ops-row");
          row.append(el("summary","",entry.title),el("p","",entry.body),el("p","source-note",entry.source));
          slot.append(row);
        });
      } catch {
        help.textContent = "Accesso alla Tavola richiesto.";
        if (!slot.querySelector("a")) slot.append(linked("Apri la Sessione Live per accedere","#live","secondary"));
        refresh.disabled = false;
      }
    });
    slot.append(help,refresh);
    body.push(slot);
  }
  if (body.length === 2) body.push(el("p","source-note","Nessun collegamento documentato per questa voce."));
  note.replaceChildren(...body);
  $("#atlas-info-tabs").querySelectorAll("button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.info === atlasState.info)));
}

function verifiedFrame(frame) {
  return Boolean(frame?.status === "approved" && frame.sourceId && frame.sourceSheet && frame.rightsEvidence &&
    /^[a-f0-9]{64}$/i.test(frame.masterSha256 || "") && frame.dimensionsPx?.length === 2 &&
    frame.dimensionsPx.every(n => Number.isInteger(n) && n > 0) &&
    /^assets\/atlas\/[\w.-]+\.(webp|png)$/i.test(frame.raster || ""));
}

function placeOnFrame(place, frame) {
  const position = place.position;
  if (!position || position.frameId !== frame.id || position.reviewStatus !== "approved" ||
      !position.sourceId || !position.sourceSheet || !position.method || !Number.isFinite(position.uncertaintyPx) ||
      position.uncertaintyPx < 0 || !Array.isArray(position.xy) || position.xy.length !== 2) return null;
  if (!position.xy.every((n,i) => Number.isFinite(n) && n >= 0 && n <= frame.dimensionsPx[i])) return null;
  return position.xy.map((n,i) => n / frame.dimensionsPx[i]);
}

function atlasPlate(frame) {
  const plane = el("div","atlas-plate");
  const raster = el("img");
  raster.src = frame.raster;
  raster.alt = frame.sourceSheet;
  plane.style.aspectRatio = frame.dimensionsPx.join(" / ");
  plane.append(raster);
  for (const place of campaign.locations) {
    const position = placeOnFrame(place,frame);
    if (!position) continue;
    const link = linked("",placeHref(place.id),"atlas-pin");
    link.setAttribute("aria-label",place.title);
    link.style.left = position[0]*100 + "%";
    link.style.top = position[1]*100 + "%";
    link.style.translate = (-atlasData.anchor[0]*100)+"% "+(-atlasData.anchor[1]*100)+"%";
    link.append(atlasMarker(atlasIcons[place.level], place.id === atlasState.id ? "selected" : "idle"));
    plane.append(link);
  }
  return plane;
}

function drawAtlasScene(record) {
  const replay = atlasState.mode === "replay";
  const image = record.image;
  const frame = !replay && atlasData.frames.find(item => item.id === record.candidateFrameId);
  const useFrame = verifiedFrame(frame);
  const canZoom = Boolean(image || useFrame);
  $("#atlas-tilt").hidden = !useFrame;
  setAtlasTilt(false);
  const status = useFrame ? "Tavola verificata" : image ? "Scena illustrata" :
    record.kind === "magical_transition" ? "Passaggio via portale" : "Scheda senza posizione";
  $("#atlas-status").textContent = status;
  const content = el("div", "atlas-visual");
  if (useFrame) content.append(atlasPlate(frame));
  else if (image) content.append(chapterArt(campaign.chapters.find(chapter => chapter.image === image)));
  else {
    content.classList.add(record.kind === "magical_transition" ? "atlas-portal-visual" : "atlas-inscription");
    content.append(atlasMarker(record.icon || atlasIcons[record.level], "selected"));
  }
  const stage = $("#map-stage");
  const key = atlasState.mode + "/" + record.id;
  if (key !== atlasState.sceneKey) {
    const previous = stage.querySelector(".atlas-visual:not(.atlas-leaving)");
    const portal = record.kind === "magical_transition" || stage.dataset.transition === "crossfade";
    stage.replaceChildren(content);
    stage.dataset.transition = record.rendering || "card";
    if (portal && previous && !atlasReduced.matches) {
      previous.classList.add("atlas-leaving");
      previous.inert = true;
      previous.setAttribute("aria-hidden","true");
      stage.prepend(previous);
      previous.addEventListener("animationend", event => { if (event.target === previous) previous.remove(); });
    }
    atlasState.sceneKey = key;
    resetAtlasCamera();
  }
  const header = $("#atlas-stage-title");
  const names = replay ? [] : ancestorsOf(record).map(parent => linked(parent.title,placeHref(parent.id)));
  header.replaceChildren(el("div","eyebrow", replay ? "Journey Replay" : atlasScales[record.level]),el("h2","",record.title));
  if (names.length) {
    const crumbs = el("nav","atlas-crumbs");
    crumbs.setAttribute("aria-label","Livelli superiori");
    crumbs.append(...names);
    header.prepend(crumbs);
  }
  const tokens = (record.heroes || []).map(id => characters.find(hero => hero.id === id));
  if (tokens.length) {
    const rail = el("div","atlas-tokens");
    tokens.forEach(hero => {
      const link = linked("",heroHref(hero.id));
      link.setAttribute("aria-label",hero.name);
      link.append(portrait(hero));
      rail.append(link);
    });
    header.append(rail);
  }
  $("#map-window").dataset.active = String(canZoom);
  $("#map-window").tabIndex = canZoom ? 0 : -1;
  $(".atlas-camera").hidden = !canZoom;
  scheduleAtlasCamera();
}

function ancestorsOf(place) {
  const parents = [];
  for (let id = place.parentId; id && parents.length < atlasByPlace.size;) {
    const parent = atlasByPlace.get(id);
    if (!parent || parents.includes(parent)) break;
    parents.unshift(parent);
    id = parent.parentId;
  }
  return parents;
}

function atlasReplayRoute(index) {
  return "#mappa/replay-" + atlasStory[index].id;
}

function setAtlasStep(index) {
  const next = Math.max(0, Math.min(atlasStory.length-1, index));
  if (next === atlasState.step) return;
  if (atlasState.fog && next > atlasState.seen+1) return;
  location.hash = atlasReplayRoute(next);
}

function stopAtlasReplay() {
  clearTimeout(atlasState.timer);
  atlasState.playing = false;
  $("#atlas-play").textContent = "Riproduci";
}

function queueAtlasReplay() {
  clearTimeout(atlasState.timer);
  if (!atlasState.playing) return;
  if (atlasState.step === atlasStory.length-1 || document.hidden) { stopAtlasReplay(); return; }
  atlasState.timer = setTimeout(() => setAtlasStep(atlasState.step+1), 5200);
}

function atlasTimeline() {
  const list = $("#atlas-timeline");
  const active = document.activeElement?.getAttribute("href");
  const restore = list.contains(document.activeElement);
  list.replaceChildren();
  atlasStory.forEach((event,index) => {
    if (atlasState.fog && index > atlasState.seen) {
      const unknown = el("div","atlas-row atlas-undiscovered");
      unknown.append(atlasMarker("chronicle","undiscovered"),el("span","atlas-row-label","Tappa da scoprire"));
      list.append(unknown);
    } else list.append(atlasRow(event.title,atlasReplayRoute(index),event.icon,index === atlasState.step,"Tappa " + (index+1)));
  });
  if (restore) [...list.children].find(link => link.getAttribute("href") === active)?.focus({preventScroll:true});
  $("#atlas-prev").disabled = atlasState.step === 0;
  $("#atlas-next").disabled = atlasState.step === atlasStory.length-1;
  $("#atlas-progress").textContent = (atlasState.step+1) + " / " + atlasStory.length;
}

function setAtlasTilt(value) {
  $("#map-stage").classList.toggle("atlas-tilted",value);
  $("#atlas-tilt").setAttribute("aria-pressed", String(value));
}

function renderAtlasReference(id) {
  atlasState.sceneKey = "";
  const stage = $("#map-stage");
  const title = atlasReferenceTitles[id];
  const file = atlasReferences.get(id);
  const placeholder = el("div", "atlas-visual atlas-inscription");
  placeholder.append(atlasMarker("chronicle","selected"));
  if (file) {
    const plate = el("div", "atlas-visual atlas-reference-plate");
    const picture = el("img");
    picture.src = file.url;
    picture.alt = title;
    plate.append(picture);
    stage.replaceChildren(plate);
  } else stage.replaceChildren(placeholder);
  stage.dataset.transition = "card";
  $("#map-window").dataset.active = String(Boolean(file));
  $("#map-window").tabIndex = file ? 0 : -1;
  $(".atlas-camera").hidden = !file;
  $("#atlas-tilt").hidden = !file;
  $("#atlas-status").textContent = file ? (file.bundled ? "Tavola della campagna" : "Tavola dal dispositivo") : "Carica una tavola";
  $("#atlas-stage-title").replaceChildren(el("p","eyebrow","Confronto cartografico"),el("h2","",title));
  $("#atlas-info-tabs").hidden = true;
  const note = $("#map-note");
  note.replaceChildren(el("h2","","Tavole indipendenti"),el("p","","Usa la vista generale per orientarti e il dettaglio per leggere i toponimi. La calibrazione fra le due tavole è in attesa di riscontro."));
  if (file) note.append(el("p","source-note",file.name));
  document.querySelector(".atlas-terrain-host")?.remove();
  if (file && id === "tavola-dettaglio" && typeof atlasTerrainEntry === "function") {
    const host = atlasTerrainEntry(file.url);
    host.classList.add("atlas-terrain-host");
    document.querySelector(".atlas-stage-frame").after(host);
    clearAtlasTerrain();
    mountAtlasTerrain(file.url, host);
  }
  $("#atlas-reference-links").querySelectorAll("a").forEach(link => link.setAttribute("aria-current",link.hash.endsWith(id) ? "location" : "false"));
  resetAtlasCamera();
  setAtlasTilt(false);
}

function referenceDatabase() {
  return new Promise((resolve,reject) => {
    const request = indexedDB.open("roll-imagination-local-atlas",1);
    request.onupgradeneeded = () => request.result.createObjectStore("plates");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
async function rememberReference(id,file) {
  const db = await referenceDatabase();
  return new Promise((resolve,reject) => {
    const tx = db.transaction("plates","readwrite");
    tx.objectStore("plates").put(file,id);
    tx.oncomplete = () => { db.close(); resolve(); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}
async function restoreReferences() {
  try {
    const db = await referenceDatabase();
    const tx = db.transaction("plates","readonly");
    for (const id of Object.keys(atlasReferenceTitles)) {
      const request = tx.objectStore("plates").get(id);
      request.onsuccess = () => {
        if (!request.result || !atlasReferences.get(id)?.bundled) return;
        atlasReferences.set(id,{url:URL.createObjectURL(request.result),name:request.result.name});
        if (location.hash === placeHref(id)) renderAtlasReference(id);
      };
    }
    tx.oncomplete = () => db.close();
  } catch { /* Local persistence may be unavailable in private browsing. */ }
}

async function loadAtlasReference(id, input) {
  const file = input.files[0];
  if (!file) return;
  if (!["image/jpeg","image/png","image/webp"].includes(file.type) || file.size > 24*1024*1024) {
    $("#atlas-status").textContent = "Formato richiesto: PNG, JPEG o WebP fino a 24 MB.";
    return;
  }
  const url = URL.createObjectURL(file);
  const picture = new Image();
  picture.src = url;
  try {
    await picture.decode();
    if (picture.naturalWidth*picture.naturalHeight > 30_000_000) throw Error();
  } catch {
    URL.revokeObjectURL(url);
    $("#atlas-status").textContent = "Immagine illeggibile o superiore a 30 megapixel.";
    return;
  }
  const previous = atlasReferences.get(id);
  if (previous && !previous.bundled) URL.revokeObjectURL(previous.url);
  atlasReferences.set(id,{url,name:file.name});
  rememberReference(id,file).catch(() => undefined);
  if (location.hash === placeHref(id)) {
    if (typeof clearAtlasTerrain === "function") clearAtlasTerrain();
    renderAtlasReference(id);
  }
  else location.hash = placeHref(id);
}

function renderMap(id) {
  const replay = id === "replay" || id.startsWith("replay-");
  const reference = Object.hasOwn(atlasReferenceTitles,id);
  atlasState.mode = reference ? "reference" : replay ? "replay" : "explore";
  $("#atlas-explore-index").hidden = replay || reference;
  $("#atlas-reference-index").hidden = !reference;
  $("#atlas-reference-tab").ariaCurrent = reference ? "page" : "false";
  $("#atlas-info-tabs").hidden = reference;
  $("#atlas-replay-index").hidden = $("#atlas-replay-controls").hidden = !replay;
  $("#atlas-explore-tab").ariaCurrent = replay || reference ? "false" : "page";
  $("#atlas-replay-tab").ariaCurrent = replay ? "page" : "false";
  if (reference) { stopAtlasReplay(); renderAtlasReference(id); return; }
  if (replay) {
    const requested = Math.max(0, atlasStory.findIndex(event => event.id === id.slice(7)));
    atlasState.step = atlasState.fog ? Math.min(atlasState.seen + 1, requested) : requested;
    atlasState.seen = Math.max(atlasState.seen,atlasState.step);
    atlasTimeline();
    drawAtlasScene(atlasStory[atlasState.step]);
    queueAtlasReplay();
  } else {
    stopAtlasReplay();
    atlasState.id = atlasByPlace.has(id) ? id : "faerun";
    const place = atlasByPlace.get(atlasState.id);
    if (atlasState.scale !== "all" && atlasState.scale !== place.level) atlasState.scale = "all";
    if ($("#atlas-search").value && !normalizeSearch(place.title).includes(normalizeSearch($("#atlas-search").value.trim()))) $("#atlas-search").value = "";
    atlasPlaceIndex();
    drawAtlasScene(place);
  }
  presentAtlasInfo();
}

const atlasCamera = {
  x:0,y:0,zoom:1, targetX:0,targetY:0,targetZoom:1, w:0,h:0, frame:0, pointers:new Map()
};

function scheduleAtlasCamera() {
  if (atlasCamera.frame) return;
  atlasCamera.frame = requestAnimationFrame(() => {
    const camera = atlasCamera;
    camera.frame = 0;
    const motion = atlasReduced.matches ? 1 : .24;
    let active = false;
    for (const [current,target] of [["x","targetX"],["y","targetY"],["zoom","targetZoom"]]) {
      const delta = camera[target]-camera[current];
      const threshold = current === "zoom" ? .0008 : .09;
      if (Math.abs(delta) > threshold) { camera[current] += delta*motion; active = true; }
      else camera[current] = camera[target];
    }
    $("#map-stage").style.transform = "translate3d("+camera.x.toFixed(2)+"px,"+camera.y.toFixed(2)+"px,0) scale("+camera.zoom.toFixed(4)+")";
    if (active && !atlasReduced.matches && !$("#map").hidden) scheduleAtlasCamera();
  });
}

function updateAtlasCamera(x,y,zoom) {
  const c = atlasCamera;
  const limitX = c.w*(zoom-1)/2;
  const limitY = c.h*(zoom-1)/2;
  c.targetX = Math.max(-limitX,Math.min(limitX,x));
  c.targetY = Math.max(-limitY,Math.min(limitY,y));
  c.targetZoom = zoom;
  const label = Math.round(zoom*100)+"%";
  if ($("#atlas-zoom").value !== label) $("#atlas-zoom").value = label;
  scheduleAtlasCamera();
}

function resetAtlasCamera() {
  atlasCamera.pointers.clear();
  Object.assign(atlasCamera,{x:0,y:0,zoom:1});
  updateAtlasCamera(0,0,1);
}

function atlasZoom(zoom, pointX=0, pointY=0) {
  const c = atlasCamera;
  const next = Math.max(1,Math.min(3.2,zoom));
  const ratio = next/c.targetZoom;
  updateAtlasCamera(pointX+(c.targetX-pointX)*ratio, pointY+(c.targetY-pointY)*ratio,next);
}

function initializeAtlasCamera() {
  const stage = $("#map-window");
  const usable = () => stage.dataset.active === "true";
  const c = atlasCamera;
  new ResizeObserver(([entry]) => {
    c.w = entry.contentRect.width;
    c.h = entry.contentRect.height;
    updateAtlasCamera(c.targetX,c.targetY,c.targetZoom);
  }).observe(stage);
  document.querySelectorAll("[data-zoom]").forEach(button => button.addEventListener("click", () => {
    if (button.dataset.zoom === "reset") resetAtlasCamera();
    else atlasZoom(c.targetZoom * (button.dataset.zoom === "in" ? 1.25 : .8));
  }));
  stage.addEventListener("wheel", event => {
    if (!usable() || (document.activeElement !== stage && !event.ctrlKey)) return;
    event.preventDefault();
    const rect = stage.getBoundingClientRect();
    const delta = event.deltaY * (event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? c.h : 1);
    atlasZoom(c.targetZoom*Math.exp(-delta*.002),event.clientX-rect.left-c.w/2,event.clientY-rect.top-c.h/2);
  }, {passive:false});
  stage.addEventListener("pointerdown", event => {
    if (!usable() || event.target.closest("a") || c.pointers.size >= 2 || event.button !== 0) return;
    c.pointers.set(event.pointerId,[event.clientX,event.clientY]);
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener("pointermove", event => {
    const before = c.pointers.get(event.pointerId);
    if (!before) return;
    const next = [event.clientX,event.clientY];
    const other = [...c.pointers].find(([id]) => id !== event.pointerId)?.[1];
    if (other) {
      const oldDistance = Math.hypot(before[0]-other[0],before[1]-other[1]);
      const distance = Math.hypot(next[0]-other[0],next[1]-other[1]);
      const rect = stage.getBoundingClientRect();
      if (oldDistance > 2) atlasZoom(c.targetZoom*distance/oldDistance,
        (next[0]+other[0])/2-rect.left-c.w/2,(next[1]+other[1])/2-rect.top-c.h/2);
    } else updateAtlasCamera(c.targetX+next[0]-before[0],c.targetY+next[1]-before[1],c.targetZoom);
    c.pointers.set(event.pointerId,next);
  });
  stage.addEventListener("lostpointercapture", event => c.pointers.delete(event.pointerId));
  stage.addEventListener("keydown", event => {
    if (event.target !== stage || !usable()) return;
    const shift = {ArrowLeft:[36,0],ArrowRight:[-36,0],ArrowUp:[0,36],ArrowDown:[0,-36]}[event.key];
    if (shift) updateAtlasCamera(c.targetX+shift[0],c.targetY+shift[1],c.targetZoom);
    else if (event.key === "+" || event.key === "=") atlasZoom(c.targetZoom*1.25);
    else if (event.key === "-") atlasZoom(c.targetZoom*.8);
    else if (event.key === "0") resetAtlasCamera();
    else return;
    event.preventDefault();
  });
}

function initializeAtlas() {
  $("#atlas-search").addEventListener("input",atlasPlaceIndex);
  $("#atlas-tilt").addEventListener("click",event => setAtlasTilt(event.currentTarget.getAttribute("aria-pressed") !== "true"));
  for (const [id,selector] of [["tavola-generale","#atlas-overview-file"],["tavola-dettaglio","#atlas-detail-file"]]) {
    $(selector).addEventListener("change",event => { void loadAtlasReference(id,event.currentTarget); });
  }
  for (const [scale,label] of Object.entries(atlasScales)) {
    const button = control(label,"filter-button",() => { atlasState.scale = scale; atlasPlaceIndex(); });
    button.dataset.scale = scale;
    $("#atlas-scales").append(button);
  }
  for (const [id,label] of Object.entries({overview:"Scheda",chronicle:"Cronache e luoghi",linked:"Codex e missioni",reveal:"Rivelazioni"})) {
    const button = control(label,"filter-button",() => { atlasState.info = id; presentAtlasInfo(); });
    button.dataset.info = id;
    $("#atlas-info-tabs").append(button);
  }
  $("#atlas-prev").addEventListener("click",() => { stopAtlasReplay(); setAtlasStep(atlasState.step-1); });
  $("#atlas-next").addEventListener("click",() => { stopAtlasReplay(); setAtlasStep(atlasState.step+1); });
  $("#atlas-fog").addEventListener("click",event => {
    atlasState.fog = !atlasState.fog;
    atlasState.seen = atlasState.step;
    event.currentTarget.setAttribute("aria-pressed",String(atlasState.fog));
    atlasTimeline();
  });
  $("#atlas-play").addEventListener("click",event => {
    if (atlasState.playing) { stopAtlasReplay(); return; }
    atlasState.playing = true;
    event.currentTarget.textContent = "Pausa";
    if (atlasState.step === atlasStory.length-1) location.hash = atlasReplayRoute(0);
    else queueAtlasReplay();
  });
  document.addEventListener("visibilitychange",() => { if (document.hidden) stopAtlasReplay(); });
  window.addEventListener("hashchange",() => { if (!location.hash.startsWith("#mappa/replay")) stopAtlasReplay(); });
  $(".atlas-legend").addEventListener("toggle", () => {
    if (!$(".atlas-legend").open || $("#atlas-legend").children.length) return;
    const list = el("ul","atlas-legend-list");
    for (const marker of atlasData.markers) {
      const item = el("li");
      item.append(atlasMarker(marker.id),el("span","",marker.label));
      list.append(item);
    }
    const sources = el("ul","atlas-sources");
    for (const entry of atlasData.sources) {
      const link = linked(entry.title + " · " + entry.year,entry.url);
      link.target = "_blank"; link.rel = "noopener noreferrer";
      const item = el("li");
      item.append(link,el("p","source-note",entry.locator));
      sources.append(item);
    }
    $("#atlas-legend").append(list,el("h3","","Riferimenti editoriali"),sources);
  });
  initializeAtlasCamera();
  restoreReferences();
}
