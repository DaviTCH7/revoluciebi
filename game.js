(()=>{
const form=document.querySelector('#quizForm'),qs=[...form.querySelectorAll('.question')],scoreBar=document.querySelector('#scoreBar'),result=document.querySelector('#result'),submit=document.querySelector('#submitBtn'),again=document.createElement('button');
let attempted=false,graded=false;
again.type='button';again.id='again';submit.after(again);
const en=()=>document.documentElement.lang==='en';
function resetMarks(){
 form.querySelectorAll('[data-state]').forEach(label=>label.removeAttribute('data-state'));
 result.textContent='';scoreBar.style.width='0%';graded=false
}
function refresh(focus=false){
 const lang=en()?'en':'ka',t=window.SITE_TRANSLATIONS.game;
 again.textContent=en()?'Try again':'თავიდან';again.hidden=!form.querySelector(':checked');
 const missing=qs.filter(q=>!q.querySelector(':checked'));
 for(const q of qs)q.classList.toggle('missing',attempted&&missing.includes(q));
 if(!attempted)return;
 if(missing.length){
 result.textContent=t.needAllAnswers[lang];missing[0].querySelector('input').setAttribute('aria-describedby','result');
 if(focus)missing[0].querySelector('input').focus();return
 }
 if(!graded&&!focus){result.textContent='';return}
 let score=0;graded=true;
 for(const q of qs){
 const selected=q.querySelector(':checked'),right=q.querySelector('[value="1"]');
 if(selected===right)score++;else selected.parentElement.dataset.state='no';
 right.parentElement.dataset.state='ok'
 }
 const msg=score===qs.length?t.resultPerfect:score>=3?t.resultGood:t.resultLow;
 result.textContent=t.scorePrefix[lang]+': '+score+'/'+qs.length+'\n'+msg[lang];
 scoreBar.style.width=score/qs.length*100+'%';if(focus)result.focus()
}
function clear(){resetMarks();form.querySelectorAll('[aria-describedby]').forEach(el=>el.removeAttribute('aria-describedby'));refresh()}
again.onclick=()=>{attempted=false;form.reset();clear();qs[0].querySelector('input').focus()};
submit.onclick=()=>{attempted=true;refresh(true)};
form.addEventListener('change',clear);
form.onsubmit=e=>{e.preventDefault();submit.click()};
document.addEventListener('sitelangchange',()=>refresh());
refresh()
})();
