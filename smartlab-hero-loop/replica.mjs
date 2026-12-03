import {mix} from './geometry.mjs?v=desk-2';

// The hero inside Safari is one locked composition: it never reflows with the
// real window. Only while the camera zooms back do its labels travel to where
// the real page has them.
export function makeReplica({stage,lens,fit}){
  const parts=[...lens.querySelectorAll('.frame-nav-copy>*, .hero-copy>*')];
  function measure(){
    // Fractions of the lens width: the stage may resize while the camera moves.
    const base=lens.getBoundingClientRect();
    return parts.map(el=>{const r=el.getBoundingClientRect();return {x:(r.left-base.left)/base.width,y:(r.top-base.top)/base.width,w:r.width/base.width}});
  }
  function reset(){
    stage.style.removeProperty('--match');
    for(const el of parts){el.style.transform='';el.style.opacity=''}
  }
  // Call before the camera moves; returns the blend, 0 locked to 1 live.
  function prepare(){
    reset();
    const locked=measure();
    // The destination is the page as it frames itself at the studio view.
    fit(0);stage.dataset.measure='';
    const live=measure();
    delete stage.dataset.measure;fit(1);
    return k=>{
      stage.style.setProperty('--match',k.toFixed(4));
      parts.forEach((el,i)=>{
        const a=locked[i], b=live[i];
        // A label the real page keeps outside the picture simply fades.
        if(!b.w){el.style.opacity=String(1-k);return}
        el.style.transform='translate('+100*(b.x-a.x)*k+'cqi,'+100*(b.y-a.y)*k+'cqi) scale('+mix(1,b.w/a.w,k)+')';
      });
    };
  }
  return {prepare,reset};
}
