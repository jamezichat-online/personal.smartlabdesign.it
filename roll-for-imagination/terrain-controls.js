"use strict";

const terrainUi={active:null};

function mountAtlasTerrain(url,output) {
  const panel=el("section","terrain-panel");
  panel.setAttribute("aria-label","Confronto cartografico");
  const toolbar=el("div","terrain-tools");
  const canvas=el("canvas","terrain-canvas");
  canvas.tabIndex=0;
  canvas.setAttribute("aria-label","Terreno. Trascina per orbitare, tieni Maiusc per spostarti; usa i tasti freccia e più o meno.");
  const status=el("p","source-note","Preparazione del terreno…");
  status.setAttribute("role","status");
  const camera={x:0,y:0,zoom:1,tilt:0,heading:0};
  const label=el("label","terrain-divider","Confronta originale e diorama ");
  const amount=el("input");
  amount.type="range";amount.min="0";amount.max="100";amount.value="50";
  label.append(amount);
  const modes=[["atlas","Original Atlas"],["terrain","Living Diorama"],["overlay","Geographic Overlay"]];
  let mode="terrain",renderer,raf=0,grab,observer,closed=false;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const buttons=modes.map(([id,text])=>control(text,"secondary",()=>chooseMode(id)));
  const zenith=control("Zenitale","secondary",()=>{camera.tilt=0;camera.heading=0;paint();});
  const zoomIn=control("+","secondary",()=>zoom(1.25));zoomIn.setAttribute("aria-label","Ingrandisci terreno");
  const zoomOut=control("−","secondary",()=>zoom(.8));zoomOut.setAttribute("aria-label","Riduci terreno");
  toolbar.append(...buttons,zenith,zoomOut,zoomIn);
  const close=control("Chiudi confronto","secondary",()=>{
    if(terrainUi.active?.panel===panel) terrainUi.active=null;
    dispose();
    document.querySelector(".atlas-main")?.classList.remove("atlas-3d-open");
    panel.remove();
    output.querySelector("button")?.focus();
  });
  const scene=el("div","terrain-surface");
  scene.append(canvas,label);
  panel.append(close,toolbar,scene,status);
  output.append(panel);
  document.querySelector(".atlas-main")?.classList.add("atlas-3d-open");
  function paint() {
    if(!raf) raf=requestAnimationFrame(draw);
  }
  function draw(time) {
    raf=0;
    if(closed||!renderer||!canvas.isConnected||document.hidden||$("#map").hidden) return;
    const blend=mode==="atlas"?1:mode==="terrain"?0:Number(amount.value)/100;
    renderer.draw(camera,blend,reduced.matches?0:time/1000,mode==="overlay"?Number(amount.value)/100:-1);
    if(mode==="terrain"&&!reduced.matches&&camera.tilt>0) paint();
  }
  function chooseMode(id) {
    mode=id;
    camera.heading=0;
    camera.tilt=id==="terrain"?.58:0;
    label.hidden=id!=="overlay";
    modes.forEach(([key],i)=>buttons[i].setAttribute("aria-pressed",String(key===id)));
    paint();
  }
  function zoom(multiplier) {
    camera.zoom=Math.max(.75,Math.min(4,camera.zoom*multiplier));
    paint();
  }
  function pan(dx,dy) {
    camera.x=Math.max(-2,Math.min(2,camera.x+dx));
    camera.y=Math.max(-2,Math.min(2,camera.y+dy));
    paint();
  }
  function orbit(dx,dy) {
    camera.heading+=dx;
    camera.tilt=Math.max(0,Math.min(1.15,camera.tilt+dy));
    paint();
  }
  canvas.addEventListener("pointerdown",e=>{
    if(e.button!==0) return;
    grab={x:e.clientX,y:e.clientY,id:e.pointerId};
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove",e=>{
    if(grab?.id!==e.pointerId) return;
    const dx=e.clientX-grab.x,dy=e.clientY-grab.y;
    if(e.shiftKey||mode!=="terrain") pan(2*dx/canvas.clientWidth,-2*dy/canvas.clientHeight);
    else orbit(dx*.008,dy*.007);
    grab.x=e.clientX;grab.y=e.clientY;
  });
  canvas.addEventListener("lostpointercapture",()=>{grab=undefined;});
  canvas.addEventListener("wheel",e=>{
    if(document.activeElement!==canvas) return;
    e.preventDefault();zoom(Math.exp(-e.deltaY*.002));
  },{passive:false});
  canvas.addEventListener("keydown",e=>{
    const shifts={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]};
    if(shifts[e.key]){
      if(mode==="terrain"&&!e.shiftKey) orbit(...shifts[e.key]);
      else pan(...shifts[e.key]);
    } else if(e.key==="+"||e.key==="=") zoom(1.25);
    else if(e.key==="-") zoom(.8);
    else if(e.key==="0") {Object.assign(camera,{x:0,y:0,tilt:0,heading:0,zoom:1});paint();}
    else return;
    e.preventDefault();
  });
  canvas.addEventListener("webglcontextlost",event=>{
    event.preventDefault();
    cancelAnimationFrame(raf);raf=0;
    status.textContent="Contesto grafico interrotto. Riapri il confronto per riprenderlo.";
  });
  const resume=()=>paint();
  document.addEventListener("visibilitychange",resume);
  amount.addEventListener("input",()=>{label.style.setProperty("--divider",amount.value+"%");paint();});
  label.style.setProperty("--divider","50%");
  function dispose() {
    if(closed) return;
    closed=true;
    cancelAnimationFrame(raf);
    observer?.disconnect();
    document.removeEventListener("visibilitychange",resume);
    renderer?.dispose();
  }
  terrainUi.active={panel,dispose};
  chooseMode(mode);
  const image=new Image();image.src=url;
  image.decode().then(()=>{
    if(closed) return;
    const raster=terrainRaster(image);
    renderer=makeTerrainRenderer(canvas,image,raster);
    observer=new ResizeObserver(([entry])=>{
      const {width,height}=entry.contentRect;
      const dpr=Math.min(1.6,window.devicePixelRatio || 1,1600/Math.max(1,width));
      canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));
      paint();
    });
    observer.observe(canvas);
    status.textContent="Mesh generata dalla tavola di dettaglio · "+renderer.count.toLocaleString("it-IT")+" triangoli · Maschere preliminari da revisionare.";
    canvas.dataset.ready="true";
    paint();
  }).catch(()=>{
    if(closed) return;
    status.textContent="Il confronto 3D richiede WebGL. La tavola originale è disponibile nel visualizzatore.";
    canvas.hidden=true;
    toolbar.hidden=true;
  });
}

function atlasTerrainEntry(url) {
  const output=el("div","terrain-entry");
  const button=control("Apri confronto cartografico","secondary",()=>{
    if(terrainUi.active) return;
    mountAtlasTerrain(url,output);
    output.querySelector(".terrain-panel > button").focus({preventScroll:true});
  });
  output.append(button);
  return output;
}
function clearAtlasTerrain() {
  terrainUi.active?.dispose();
  document.querySelector(".atlas-main")?.classList.remove("atlas-3d-open");
  terrainUi.active=null;
}
window.addEventListener("hashchange",clearAtlasTerrain);
