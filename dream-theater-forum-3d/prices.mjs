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
export function priceGroups(){
 const groups=new Map();
 for(const [id,p] of Object.entries(prices)){const ids=groups.get(p.cents)??[];ids.push(id);groups.set(p.cents,ids);}
 return [...groups].sort(([a],[b])=>a-b).map(([v,ids])=>[centsLabel(v),ids]);
}
