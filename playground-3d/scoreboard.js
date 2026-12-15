// Arena scoreboard: 7-segment LED readouts driven by the existing #score, #time and #rack elements.
// Those stay in the DOM (visually hidden, still announced); this file only mirrors their text as lit segments.
const SEG={0:'abcdef',1:'bc',2:'abdeg',3:'abcdg',4:'bcfg',5:'acdfg',6:'acdefg',7:'abc',8:'abcdefg',9:'abcdfg','-':'g','—':'g'};
const ALL='abcdefg'.split('');
const digit=on=>'<i>'+ALL.map(s=>'<b class="'+s+(on.includes(s)?' on':'')+'"></b>').join('')+'</i>';

function render(led,raw){
 const text=String(raw).replace(/\s+/g,'');
 if(/[A-Za-z]/.test(text)){led.innerHTML='<span class="lt">'+text+'</span>';return;}
 const pad=Number(led.dataset.pad)||0;
 let out='';
 for(let i=text.length;i<pad;i++)out+=digit('');
 for(const ch of text){
  if(ch===':')out+='<i class="colon"><u></u><u></u></i>';
  else if(ch==='/')out+='<i class="slash"></i>';
  else out+=digit(SEG[ch]||'');
 }
 led.innerHTML=out;
}

let tickerTimer=0,idle='PLAYGROUND ARENA  ·  TIRA E SEGNA  ·  OLTRE METÀ CAMPO = BONUS SPETTACOLO  ·  ';

export function initScoreboard(){
 for(const led of document.querySelectorAll('.led[data-for]')){
  const src=document.getElementById(led.dataset.for);
  if(!src)continue;
  const paint=()=>render(led,src.textContent);
  new MutationObserver(paint).observe(src,{childList:true,characterData:true,subtree:true});
  paint();
 }
 const text=document.getElementById('tickerText');
 if(text)text.textContent=idle;
}

// Flashing call-out on the marquee; falls back to the idle line after ms.
export function ticker(message,ms=2600){
 const box=document.getElementById('ticker'),text=document.getElementById('tickerText');
 if(!box||!text)return;
 text.textContent=message+'   ★   '+message+'   ★   ';
 box.classList.remove('alert');void box.offsetWidth;box.classList.add('alert');
 clearTimeout(tickerTimer);
 tickerTimer=setTimeout(()=>{box.classList.remove('alert');text.textContent=idle;},ms);
}
