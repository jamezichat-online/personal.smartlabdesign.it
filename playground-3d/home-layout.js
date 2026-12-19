export const HOME={x0:-3.24,x1:1.17,z0:-1.84,z1:8.8,recessX:-4.02,recess0:.72,recess1:2.86,
 gap0:-.34,gap1:.86,pathEnd:3.85,boardYaw:-.37,postZ:-.86,boardWidth:1.43,boardBottom:2.91,boardTop:3.85};
export const HOME_STATIONS=[[-2.25,2.1],[-1.85,3.8],[-1.15,5.25],[.03,4.0],[-.72,8.35]];
export const HOME_START=[-1.10,5.25];
const clip=(n,a,b)=>Math.max(a,Math.min(b,n));
export const homeFacadeX=(z,margin=0)=>z>HOME.recess0+margin&&z<HOME.recess1-margin?HOME.recessX:HOME.x0;
export const homeGap=(z,margin=0)=>z>HOME.gap0+margin&&z<HOME.gap1-margin;
export const homePost={x:Math.sin(HOME.boardYaw)*HOME.postZ,z:Math.cos(HOME.boardYaw)*HOME.postZ};
export function homeMove(x,z,dx,dz){
 const nz=clip(z+dz,HOME.z0+.29,HOME.z1-.31);
 const maxX=b=>homeGap(b,.29)?HOME.pathEnd-.27:HOME.x1-.27;
 const minX=b=>homeFacadeX(b,.29)+.30;
 const nx=clip(x+dx,minX(nz),maxX(nz));
 const clear=(a,b)=>a>=minX(b)&&a<=maxX(b)&&Math.hypot(a-homePost.x,b-homePost.z)>.33&&!(a<-2.30&&b<-.95);
 if(clear(nx,nz)&&x>=minX(nz)-.01&&x<=maxX(nz)+.01)return {x:nx,z:nz};
 const ax=clip(x+dx,minX(z),maxX(z));
 if(clear(ax,z))return {x:ax,z};if(clear(x,nz))return {x,z:nz};return {x,z};
}
