const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
export const color={floor:'#a881e8',magenta:'#db64ec',aqua:'#54d7da',yellow:'#f1d076',green:'#b4da76',orange:'#f2a565',off:'#344055'};
const list=[];
function row(group,side,entries){
 for (const [id,x,y,w,h,tone] of entries) list.push({id,group,side,tone,points:rect(x,y,w,h)});
}
row('A','ovest',[['A20',428,390,58,18,'magenta'],['A21',502,390,29,18,'aqua'],['A22',548,390,58,18,'aqua'],['A23',622,390,77,18,'aqua']]);
row('A','est',[['A6',430,712,58,18,'aqua'],['A5',503,713,29,18,'aqua'],['A4',547,713,59,18,'aqua'],['A3',622,714,76,18,'aqua']]);
row('B','ovest',[['B19',334,299,75,51,'yellow'],['B20',431,299,57,51,'yellow'],['B21',501,323,29,27,'yellow'],['B22',546,299,58,51,'yellow'],['B23',626,299,74,51,'green'],['B24',720,299,58,51,'green'],['B25',794,320,29,15,'green']]);
row('B','est',[['B7',338,772,74,49,'yellow'],['B6',433,772,57,49,'yellow'],['B5',503,771,28,30,'yellow'],['B4',546,772,58,49,'yellow'],['B3',623,773,75,49,'green'],['B2',717,774,57,49,'green'],['B1',787,789,30,15,'green']]);
row('B','nord',[['B27',883,402,17,30,'orange'],['B28',874,456,54,57,'orange'],['B29',873,525,54,75,'orange'],['B30',871,618,54,56,'orange'],['B31',878,691,18,30,'orange']]);
list.push({id:'B26',group:'B',side:'nord-ovest',tone:'green',points:[[832,299],[923,390],[881,386],[838,349]]},{id:'B32',group:'B',side:'nord-est',tone:'green',points:[[828,822],[832,775],[861,744],[919,735]]});
export const floor={id:'P',group:'P',side:'parterre',tone:'floor',points:rect(349,452,378,222)};
export const stage=rect(289,450,54,223);
export const shell=[[165,209],[873,208],[1022,358],[1014,762],[870,907],[176,901],[29,753],[24,358]];
export const sectors=[floor,...list];
export const muted=[...Array.from({length:9},(_,i)=>rect(183+i*77,222,55+(i%3)*7,i===4?19:34)),...Array.from({length:9},(_,i)=>rect(190+i*75,858,53+(i%3)*7,i===4?19:34)),...Array.from({length:4},(_,i)=>rect(44,385+i*93,33,i===3?55:76)),...Array.from({length:4},(_,i)=>rect(964,380+i*96,37,i===3?55:76)),
[[43,355],[167,225],[155,305],[112,344]],[[870,224],[1000,356],[915,341],[882,299]],[[49,755],[115,767],[159,814],[179,883]],[[855,893],[876,818],[931,775],[992,757]],rect(255,298,58,52),rect(263,772,55,49),rect(808,456,22,57),rect(808,525,22,73),rect(806,617,23,56),rect(120,459,44,55),rect(121,533,43,69),rect(122,614,41,57),rect(199,524,29,69),rect(200,616,28,57)];
export const label=s=>s.id==='P'?'Parterre in piedi':'Settore '+s.id;
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const mix=(a,b,t)=>a+(b-a)*t;
const blend=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
export function position(s, depth=.5, across=.5){
 const [a,b,c,d]=s.points;
 if(s.group==='P')return blend(blend(a,b,depth),blend(d,c,depth),across);
 if(s.side==='ovest')return blend(blend(d,c,across),blend(a,b,across),depth);
 if(s.side==='est')return blend(blend(a,b,across),blend(d,c,across),depth);
 if(s.side==='nord')return blend(blend(a,d,across),blend(b,c,across),depth);
 if(s.side==='nord-ovest')return blend(blend(d,c,across),blend(a,b,across),depth);
 return blend(blend(b,c,across),blend(a,d,across),depth);
}
export const world=([x,z],h=0)=>[(x-535)*.104,h,(z-562)*.104];
export const deckHeight=(s,t)=>s.group==='P'?0:s.group==='A'?2+1.25*t:4.7+4.0*t;
export const eyePosition=(s,d,a,stand=false)=>world(position(s,d,a),deckHeight(s,d)+(s.group==='P'||stand?1.66:1.19));
export const target=world([324,561],2.65);
export const angleFor=p=>Math.abs(Math.atan2(p[2]-target[2],p[0]-target[0]))*180/Math.PI;
export const easeTravel=t=>t*t*t*(t*(t*6-15)+10);
