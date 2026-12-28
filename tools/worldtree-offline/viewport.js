// Older Android WebViews can run the engine but discard entire title sizes
// with dvh and whole groups of touch rules that contain :has(). Modern
// engines keep their native layout, without an observer.
(()=>{
 const fixed=!CSS.supports('height','100dvh');
 const parents=!CSS.supports('selector(body:has(main))');
 if(!fixed&&!parents)return;
 const rules=new Map(),watch=new Set();
 function parentRule(_,query){
  if(!rules.has(query)){
   const attrs=[...query.matchAll(/\[([\w-]+)/g)].map(m=>m[1]);
   if(query.includes('.'))attrs.push('class');
   if(query.includes('#'))attrs.push('id');
   for(const attr of attrs)watch.add(attr);
   if(query.includes(':empty'))attrs.push(':empty');
   rules.set(query,{key:'data-g-parent-'+rules.size,attrs,active:new Set()});
  }
  // The impossible branch keeps the original selector's specificity.
  return ':is(:where(['+rules.get(query).key+']),:not(*) :is('+query+'))';
 }
 for(const style of document.querySelectorAll('style')){
  let css=style.textContent;
  if(fixed)css=css.replace(/(\d)dvh\b/g,'$1vh');
  // G uses descendant conditions with at most one level of :not() or :is().
  if(parents)css=css.replace(/:has\(((?:[^()]|\([^()]*\))*)\)/g,parentRule);
  if(css!==style.textContent)style.textContent=css;
 }
 if(!rules.size)return;
 function update(changed){
  for(const [query,rule]of rules){
   if(changed&&!rule.attrs.some(name=>changed.has(name)))continue;
   const next=new Set();
   for(const match of document.querySelectorAll(query)){
    for(let el=match.parentElement;el&&!next.has(el);el=el.parentElement)next.add(el);
   }
   for(const el of rule.active)if(!next.has(el))el.removeAttribute(rule.key);
   for(const el of next)if(!rule.active.has(el))el.setAttribute(rule.key,'');
   rule.active=next;
  }
 }
 update();
 new MutationObserver(changes=>{
  const changed=new Set();
  for(const change of changes){
   if(change.type==='attributes')changed.add(change.attributeName);
   else if(change.type==='childList'&&[...change.addedNodes,...change.removedNodes].some(n=>n.nodeType===1)){
    update();return;
   }else changed.add(':empty');
  }
  update(changed);
 }).observe(document.body,{subtree:true,childList:true,characterData:true,attributeFilter:[...watch]});
})();
