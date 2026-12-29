(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],en=()=>document.documentElement.lang==='en';
const nav=$('header nav'),toggle=$('#navToggle,#menu-toggle'),mobile=matchMedia('(max-width:980px)'),drop=$('.dropdown'),head=$('header');
let trigger;
if(drop){
 const a=drop.querySelector('a');
 trigger=document.createElement('button');trigger.type='button';trigger.setAttribute('aria-controls','chapters');trigger.setAttribute('aria-expanded','false');
 trigger.append(...a.childNodes);a.replaceWith(trigger);
 trigger.onclick=()=>sub(!drop.classList.contains('open'));
}
function sub(open){drop?.classList.toggle('open',open);trigger?.setAttribute('aria-expanded',String(open))}
function labels(){
 const expanded=nav.classList.contains('expanded');
 toggle.setAttribute('aria-label',en()?(expanded?'Close menu':'Open menu'):(expanded?'მენიუს დახურვა':'მენიუს გახსნა'));
 $('.skip').textContent=en()?'Skip to content':'შინაარსზე გადასვლა';
 const cols=all('thead th');
 all('tbody tr').forEach(row=>row.querySelectorAll('td').forEach(td=>td.dataset.head=cols[td.cellIndex].textContent));
 all('.zoom').forEach(btn=>btn.setAttribute('aria-label',(en()?'Enlarge image · ':'გადიდება · ')+btn.querySelector('img').alt));
 all('.index .card a').forEach(a=>a.setAttribute('aria-label',a.textContent+' · '+a.closest('.card').querySelector('.card_title').textContent));
 all('a[target="_blank"]').forEach(a=>a.rel='noopener noreferrer')
}
function menu(open,focus=false){
 nav.classList.toggle('expanded',open);toggle.setAttribute('aria-expanded',String(open));
 if(!open)sub(false);
 labels();
 if(focus)(open?nav.querySelector('a'):toggle)?.focus();
}
toggle.onclick=()=>menu(!nav.classList.contains('expanded'),true);
mobile.addEventListener('change',()=>menu(false));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
 if(drop?.classList.contains('open')){sub(false);trigger.focus()}
 else if(nav.classList.contains('expanded'))menu(false,true)
 }
});
for(const event of ['pointerdown','focusin'])document.addEventListener(event,e=>{
 if(!head.contains(e.target)){if(nav.classList.contains('expanded')||drop?.classList.contains('open'))menu(false);}
 else if(!drop?.contains(e.target))sub(false)
});
nav.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
window.addEventListener('pageshow',()=>menu(false));
function slug(path){return path.split('/').pop().replace(/\.html$/,'')||'index'}
all('header nav a').forEach(a=>{if(slug(a.pathname)===slug(location.pathname))a.setAttribute('aria-current','page')});
document.documentElement.classList.add('js');
document.addEventListener('sitelangchange',labels);
const viewer=document.createElement('dialog');viewer.className='viewer';viewer.innerHTML='<button type="button">×</button><img alt=""><p></p><a target="_blank" rel="noopener noreferrer"></a>';
document.body.append(viewer);
viewer.addEventListener('close',()=>viewer.querySelector('img').removeAttribute('src'));
viewer.querySelector('button').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
all('[data-full]').forEach(img=>{
 if(img.dataset.credit==='მხატვრული ინტერპრეტაცია'){
 const note=document.createElement('small');note.className='artlabel';note.textContent=img.dataset.credit;img.after(note);
 }
 const btn=document.createElement('button');btn.type='button';btn.className='zoom';img.replaceWith(btn);btn.append(img);
 btn.onclick=()=>{
 const big=viewer.querySelector('img'),link=viewer.querySelector('a');
 big.src=img.dataset.full;big.alt=img.alt;
 viewer.querySelector('p').textContent=img.alt;
 viewer.setAttribute('aria-label',img.alt);viewer.querySelector('button').setAttribute('aria-label',en()?'Close':'დახურვა');
 link.hidden=!img.dataset.source;
 if(!link.hidden){link.href=img.dataset.source;link.textContent=img.dataset.credit+' ↗'}
 viewer.showModal()
 }
});
labels();
const progress=()=>{const max=document.documentElement.scrollHeight-innerHeight;head.style.setProperty('--progress',String(max>0?Math.min(1,Math.max(0,scrollY/max)):0))};
addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress();
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('arrive');io.unobserve(e.target)}});
 all('main .reveal,main .card,main figure').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight)io.observe(el)});
}
})();
