export function el(tag,attrs={},...children) {
  const node=document.createElement(tag);
  for(const [key,value] of Object.entries(attrs)){
    if(value===null || value===undefined || value===false)continue;
    if(key.startsWith('on') && typeof value==='function') node.addEventListener(key.slice(2),value);
    else node.setAttribute(key,value===true?'':String(value));
  }
  node.append(...children.filter(v=>v!==null && v!==undefined));
  return node;
}
export function choose(options,current,onchange,attrs={}){
  const select=el('select',{...attrs,onchange:e=>onchange(e.target.value)});
  for(const [value,title] of options)select.append(el('option',{value,selected: current===value},title));
  return select;
}
export function field(title,control){return el('label',{class:'field'},title,control);}
export function sourceInfo(f) {
  const unit=f.gasBasis==='CO2'?'CO₂':'CO₂e';
  const details=el('div',{class:'factor'},el('strong',{},f.label),el('p',{},f.verified ? String(f.value).replace('.',',')+' kg '+unit+'/'+f.unit : 'Faktor belum terverifikasi'),
  el('p',{class:'source-note'},[f.geography,f.year,f.scope,...(f.assumptions||[])].filter(Boolean).join(' · ')));
  if(f.sourceUrl)details.append(el('a',{href:f.sourceUrl,target:'_blank',rel:'noopener'},[f.sourceTitle,f.page].filter(Boolean).join(' · ')));
  return details;
}
export const gasLabel=k=>k==='CO2'?'CO₂':'CO₂e';
