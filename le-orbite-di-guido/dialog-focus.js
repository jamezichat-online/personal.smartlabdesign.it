(()=>{
'use strict';
// Route the dialog's initial focus to its title, never to the close icon.
// Native modal dismissal still restores its opener; keyboard focus styles stay intact.
function focusHeading(dialog){
 if(!dialog.open)return;
 const title=dialog.querySelector('[data-dialog-heading]')||dialog.querySelector('h2');
 if(!title||document.activeElement===title)return;
 if(!title.hasAttribute('tabindex'))title.setAttribute('tabindex','-1');
 try{title.focus({preventScroll:true})}catch{title.focus()}
}
const observer=new MutationObserver(records=>{
 for(const {target} of records)focusHeading(target);
});
for(const dialog of document.querySelectorAll('dialog')){
 observer.observe(dialog,{attributeFilter:['open']});
 focusHeading(dialog);
}
})();
