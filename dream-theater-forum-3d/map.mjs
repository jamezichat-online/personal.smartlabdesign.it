const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
export const color={floor:'#a881e8',magenta:'#db64ec',aqua:'#54d7da',yellow:'#f1d076',green:'#b4da76',orange:'#f2a565',off:'#344055'};
// Traced from the overhead ticketing plan. Stage anchor and world scale stay fixed.
const blocks=[
 ["A21","ovest","aqua",[[505.15,391.7],[528.25,391.7],[528.25,408.75],[505.15,408.75]]],
 ["A22","ovest","aqua",[[550.25,391.7],[601.95,391.7],[601.95,408.75],[550.25,408.75]]],
 ["A23","ovest","aqua",[[624.5,391.7],[694.35,391.7],[694.35,408.75],[624.5,408.75]]],
 ["A6","est","aqua",[[433.1,714.0],[484.8,714.0],[484.8,731.05],[433.1,731.05]]],
 ["A5","est","aqua",[[505.15,714.0],[528.25,714.0],[528.25,731.05],[505.15,731.05]]],
 ["A4","est","aqua",[[548.6,714.0],[600.3,714.0],[600.3,731.05],[548.6,731.05]]],
 ["A3","est","aqua",[[625.6,714.0],[695.45,714.0],[695.45,731.05],[625.6,731.05]]],
 ["B19","ovest","yellow",[[337.95,302.05],[407.8,302.05],[407.8,351.55],[337.95,351.55]]],
 ["B20","ovest","yellow",[[432.55,302.05],[484.25,302.05],[484.25,351.55],[432.55,351.55]]],
 ["B21","ovest","yellow",[[504.6,324.05],[527.7,324.05],[527.7,351.0],[504.6,351.0]]],
 ["B22","ovest","yellow",[[548.05,302.05],[599.75,302.05],[599.75,351.55],[548.05,351.55]]],
 ["B23","ovest","green",[[625.05,302.05],[694.9,302.05],[694.9,351.55],[625.05,351.55]]],
 ["B24","ovest","green",[[718.55,302.05],[770.8,302.05],[770.8,351.55],[718.55,351.55]]],
 ["B25","ovest","green",[[791.15,324.05],[814.25,324.05],[814.25,336.15],[791.15,336.15]]],
 ["B7","est","yellow",[[337.95,772.85],[407.8,772.85],[407.8,822.35],[337.95,822.35]]],
 ["B6","est","yellow",[[433.1,772.85],[484.8,772.85],[484.8,822.35],[433.1,822.35]]],
 ["B5","est","yellow",[[504.6,773.4],[527.7,773.4],[527.7,800.35],[504.6,800.35]]],
 ["B4","est","yellow",[[548.05,772.85],[599.75,772.85],[599.75,822.35],[548.05,822.35]]],
 ["B3","est","green",[[625.6,772.85],[694.9,772.85],[694.9,822.35],[625.6,822.35]]],
 ["B2","est","green",[[719.65,772.85],[771.35,772.85],[771.35,822.35],[719.65,822.35]]],
 ["B1","est","green",[[791.7,788.25],[814.8,788.25],[814.8,799.8],[791.7,799.8]]],
 ["B27","nord","orange",[[878.05,407.1],[890.15,407.1],[890.15,423.6],[886.85,429.65],[878.05,429.65]]],
 ["B28","nord","orange",[[870.35,458.8],[919.3,458.8],[919.3,510.5],[870.35,510.5]]],
 ["B29","nord","orange",[[870.35,526.45],[919.3,526.45],[919.3,596.3],[870.35,596.3]]],
 ["B30","nord","orange",[[870.35,618.85],[919.3,618.85],[919.3,670.55],[870.35,670.55]]],
 ["B31","nord","orange",[[878.05,714.55],[878.05,692.0],[886.85,692.0],[890.15,698.05],[890.15,714.55]]],
 ["B26","nord-ovest","green",[[915.45,391.7],[901.7,392.25],[861.55,384.55],[833.5,356.5],[825.25,307.0],[826.9,303.7]]],
 ["B32","nord-est","green",[[828.55,809.15],[836.25,769.0],[864.85,740.4],[905.55,732.7],[917.65,733.8],[829.1,821.25]]],
];
export const floor={id:'P',group:'P',side:'parterre',tone:'floor',points:[[349.5,451.1],[725.7,451.1],[725.7,673.3],[349.5,673.3]]};
export const stage=rect(289,450,54,223);
export const shell=[[171.3,215.7],[862.65,215.7],[1006.2,359.25],[1006.2,762.95],[862.65,906.5],[171.3,906.5],[27.75,762.95],[27.75,359.25]];
export const concourse=[[211.45,285.0],[821.95,285.0],[927.0,390.05],[927.0,733.8],[824.7,836.1],[208.7,836.1],[106.4,733.8],[106.4,390.05]];
export const sectors=[floor,...blocks.map(([id,side,tone,points])=>({id,group:id[0],side,tone,points}))];
export const label=s=>s.id==='P'?'Parterre in piedi':'Settore '+s.id;
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const mix=(a,b,t)=>a+(b-a)*t;
const blend=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
export function position(s, depth=.5, across=.5){
 if(s.side==='nord-ovest'||s.side==='nord-est'||(s.side==='nord'&&s.points.length!==4)){
  const n=s.side==='nord-ovest'?[-1,1]:s.side==='nord-est'?[-1,-1]:[-1,0],axis=([x,z])=>x*n[0]+z*n[1];
  const p=s.points, v=p.map(axis),hi=Math.max(...v),lo=Math.min(...v);
  const cut=mix(hi,lo,clamp(depth,.00001,.99999));
  const hits=p.flatMap((q,i)=>{const j=(i+1)%p.length;return (v[i]<cut)!==(v[j]<cut)?[blend(q,p[j],(cut-v[i])/(v[j]-v[i]))]:[];}).sort((u,v)=>u[1]-v[1]);
  return hits.length>1?blend(hits[0],hits.at(-1),across):p[0];
 }
 const [a,b,c,d]=s.points;
 if(s.group==='P')return blend(blend(a,b,depth),blend(d,c,depth),across);
 if(s.side==='ovest')return blend(blend(d,c,across),blend(a,b,across),depth);
 if(s.side==='est')return blend(blend(a,b,across),blend(d,c,across),depth);
 if(s.side==='nord')return blend(blend(a,d,across),blend(b,c,across),depth);
 return s.points[0];
}
export const world=([x,z],h=0)=>[(x-535)*.104,h,(z-562)*.104];
export const deckHeight=(s,t)=>s.group==='P'?0:s.group==='A'?2+1.25*t:4.7+4.0*t;
export const eyePosition=(s,d,a,stand=false)=>world(position(s,d,a),deckHeight(s,d)+(s.group==='P'||stand?1.66:1.19));
export const target=world([324,561],2.65);
export const angleFor=p=>Math.abs(Math.atan2(p[2]-target[2],p[0]-target[0]))*180/Math.PI;
export const easeTravel=t=>t*t*t*(t*(t*6-15)+10);
