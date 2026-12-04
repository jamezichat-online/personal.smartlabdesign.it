import {sectors} from './map.mjs?v=assago-ortho-1';
// Minimum listed price visible in the user's Vivaticket recording, not live data.
// The two split sectors use the precise sub-block shown in the hover label.
export const prices=Object.freeze({
 P:{cents:8250,at:23.2},A20:{cents:12850,at:4.4},A21:{cents:11125,at:5.6},
 B21:{cents:9975,at:8.8,videoLabel:'B21 2'},B22:{cents:9975,at:10.2},
 B23:{cents:9400,at:11.0},B24:{cents:9400,at:13.0},B25:{cents:9400,at:14.6,videoLabel:'B25 2'},
 B26:{cents:9400,at:15.6},B27:{cents:11125,at:17.4},B28:{cents:11125,at:19.0},B32:{cents:9400,at:28.4}
});
const centsLabel=n=>'€ '+(n/100).toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
export const displayPrice=id=>Object.hasOwn(prices,id)?centsLabel(prices[id].cents):null;
// Colours follow the seat plan. Cyan and orange remain distinct visual groups
// even though they have the same starting price.
const centsByTone=Object.freeze({floor:8250,green:9400,yellow:9975,aqua:11125,orange:11125,magenta:12850});
const toneName={floor:'Viola',green:'Verde',yellow:'Giallo',aqua:'Turchese',orange:'Arancione',magenta:'Fucsia'};
export const sectorFare=s=>s&&Object.hasOwn(centsByTone,s.tone)?centsLabel(centsByTone[s.tone]):null;
export function priceBands(){
 return Object.entries(centsByTone).map(([tone,cents])=>({
  tone,name:toneName[tone],fare:centsLabel(cents),sectors:sectors.filter(s=>s.tone===tone)
 })).filter(b=>b.sectors.length);
}
