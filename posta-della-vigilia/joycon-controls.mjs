export const pressed=b=>Boolean(b?.pressed || (b?.value??0)>.55);
export function stick(x=0,y=0,dead=.19){
 const mag=Math.hypot(x,y);
 if(!Number.isFinite(mag)||mag<=dead)return [0,0];
 const k=((Math.min(1,mag)-dead)/(1-dead))**1.45/mag;
 return [x*k,y*k];
}
export function buttonEdges(previous,next){
 const down=[],up=[];
 for(let i=0;i<Math.max(previous.length,next.length);i++){
  if(pressed(next[i])&&!pressed(previous[i]))down.push(i);
  if(!pressed(next[i])&&pressed(previous[i]))up.push(i);
 }
 return {down,up};
}
export function directional(entries,point,dx,dy){
 let result=null,score=Infinity;
 for(const el of entries){
  const x=el.x-point.x,y=el.y-point.y;
  const forward=x*dx+y*dy,across=Math.abs(x*dy-y*dx);
  if(forward<4)continue;
  const s=forward+across*2.9;
  if(s<score){result=el;score=s;}
 }
 return result;
}
export const isMini = p => Boolean(p?.axes?.length>=2 && p?.buttons?.length>=2 &&
  (p.axes.length<4 || p.buttons.length<16 || /joy[ -]?con.*\([lr]\)/i.test(p.id??'')));
export const needsCalibration = p => p?.mapping!=='standard' && isMini(p);
export function choosePad(pads,index){
 const devices=pads.filter(p=>p?.connected&&(p.mapping==='standard'||(p.buttons.length>=16&&p.axes.length>=4)||isMini(p)));
 return devices.find(p=>p.index===index)??devices.find(p=>p.mapping==='standard')??devices[0]??null;
}
export function singleButtons(p,edges,setup){
 if(setup?.back!=null)return setup;
 const n=edges.find(i=>Number.isInteger(i)&&i>=0&&i<p.buttons.length&&i!==setup?.confirm);
 if(n==null)return setup;
 return setup?{confirm:setup.confirm,back:n}:{confirm:n,back:null};
}
export function singleStick(axes,buttons=[]){
 const first=stick(axes[0],axes[1]), second=stick(axes[2],axes[3]);
 if(Math.hypot(...second)>Math.hypot(...first))return second;
 if(first[0]||first[1])return first;
 const x=Number(pressed(buttons[15]))-Number(pressed(buttons[14]));
 const y=Number(pressed(buttons[13]))-Number(pressed(buttons[12]));
 const mag=Math.hypot(x,y)||1;return [x/mag,y/mag];
}
export function cameraDelta(pad,dt,scene){
 if(!scene||!(dt>0))return null;
 const [x,y]=singleStick(pad.axes,pad.buttons);
 return x||y?{yaw:x*1.52*Math.min(.042,dt),pitch:-y*1.06*Math.min(.042,dt)}:null;
}
export function buttonAction(edges,m){
 for(const k of ['back','confirm','next'])if(Number.isInteger(m?.[k])&&edges.includes(m[k]))return k;
 return null;
}
export const zoneState=()=>({active:null,candidate:null,since:0,blocked:null});
export function advanceZone(s,key,now,back=false){
 if(back)return {...zoneState(),blocked:s.active||s.candidate||key||s.blocked};
 if(s.active)return s;
 if(s.blocked&&key===s.blocked)return s;
 if(!key)return zoneState();
 if(key!==s.candidate)return {...zoneState(),candidate:key,since:now};
 return now-s.since>=120?{...s,active:key}:s;
}
const zoomButton=(buttons,i,action)=>{
 if(!Number.isInteger(i)||i===action?.confirm||i===action?.back)return 0;
 const b=buttons[i];
 const v=Number.isFinite(b?.value)?Math.min(1,Math.max(0,b.value)):0;
 return v>.12?v:b?.pressed?1:0;
};
export function zoomWheel(buttons,dt,action,custom){
 if(!Number.isFinite(dt)||dt<=0)return 0;
 const delta=(a,b)=>zoomButton(buttons,a,action)-zoomButton(buttons,b,action);
 const v=custom?.out!=null&&custom?.in!=null?delta(custom.out,custom.in):
   zoomButton(buttons,6,action)||zoomButton(buttons,7,action)?delta(6,7):delta(4,5);
 return v*Math.min(dt,.042)*820;
}
export function zoomAssign(buttons,edges,action,current){
 if(current?.in!=null)return current;
 const i=edges.find(i=>Number.isInteger(i)&&i>=0&&i<buttons.length&&(i<12||i>15)&&
  i!==action?.confirm&&i!==action?.back&&i!==current?.out);
 if(i==null)return current;
 return current?{out:current.out,in:i}:{out:i,in:null};
}
