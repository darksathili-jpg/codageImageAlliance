'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const key='alliance.questionnaire.photo.1',dialog=$('#files');
const pad=i=>String(i).padStart(2,'0');
const keys=q=>q.rows?q.rows.flatMap((row,r)=>q.cols.slice(1).map((_,j)=>`q${q.n}_${r}_${j+1}`)):['q'+q.n];
const questions=sections.flatMap(s=>s.qs);
const fields=['student','group',...questions.flatMap(keys)];
let answers={},saved=true,current=0;
function load(data){
 const clean={};
 if(!data||typeof data!=='object')throw Error();
 for(const k of fields)if(typeof data[k]==='string')clean[k]=data[k].slice(0,3500);
 return clean
}
try{answers=load(JSON.parse(localStorage.getItem(key)||'{}'))}catch{saved=false}
function complete(q){return keys(q).every(k=>answers[k]?.trim())}
function update(){
 const total=questions.filter(complete).length;
 $('#progressAll').value=total;
 $('#count').textContent=total+' / 30';
 sections.forEach((s,i)=>$('#step'+i+' small').textContent=s.qs.filter(complete).length+'/5');
 $('#status').textContent=saved?'Réponses enregistrées sur ce navigateur. Utilise « Mes réponses » pour les télécharger.':'Sauvegarde locale indisponible. Télécharge tes réponses avant de partir.';
}
function save(){
 try{localStorage.setItem(key,JSON.stringify(answers));saved=true}catch{saved=false}
 update()
}
function sync(e){
 const input=e.target;
 if(!fields.includes(input.id))return;
 answers[input.id]=input.value;save()
}
document.addEventListener('input',sync);
$('#questions').onsubmit=e=>e.preventDefault();
$('#menu').innerHTML=sections.map((s,i)=>`<a href="#${s.slug}" id="step${i}"><span class="art" style="--x:${i%3*50}%;--y:${Math.floor(i/3)*100}%" aria-hidden="true"></span>${s.title}<small></small></a>`).join('');
function makeQuestion(q){
 const id='q'+q.n;
 const label=`<span class="index">${pad(q.n)}</span>${q.prompt}`;
 if(!q.rows)return `<div class="question" id="block${q.n}"><label for="${id}">${label}</label><textarea id="${id}" rows="${q.lines}" maxlength="3000"></textarea></div>`;
 const title=q.cols.map(col=>`<span class="col">${col}</span>`).join('');
 const rows=q.rows.map((row,r)=>`<span>${row}</span>`+q.cols.slice(1).map((col,j)=>`<label><b>${col}</b><input type="text" aria-label="${row} · ${col}" id="${id}_${r}_${j+1}" maxlength="200"></label>`).join('')).join('');
 return `<div class="question" id="block${q.n}"><p id="prompt${q.n}">${label}</p><div role="group" aria-labelledby="prompt${q.n}" class="grid ${q.cols.length===2?'multi':''}" style="--n:${q.cols.length}">${title}${rows}</div></div>`
}
function show(scroll=true){
 current=Math.max(0,sections.findIndex(s=>s.slug===location.hash.slice(1)));
 const s=sections[current];
 $$('#menu a').forEach((el,i)=>i===current?el.setAttribute('aria-current','step'):el.removeAttribute('aria-current'));
 $('#stage').textContent='Partie '+(current+1)+' / 6 · 5 pts';
 $('#heading').textContent=s.title;
 $('#goal').textContent=s.goal;
 $('#help').textContent=((current===0?'Clique sur « Ouvrir l’activité ». Garde le cours ouvert dans le nouvel onglet et reviens ici pour répondre. ':'')+s.tip).replaceAll('1/500 s','1/500\u00a0s');
 $('#lesson').href='../#'+s.slug;
 $('#lesson').textContent=current===5?'Ouvrir le quiz ↗':'Ouvrir l’activité ↗';
 $('#questions').innerHTML=s.qs.map(makeQuestion).join('');
 for(const k of [...s.qs.flatMap(keys),'student','group'])$('#'+k).value=answers[k]||'';
 $('#back').hidden=current===0;$('#back').href='#'+sections[Math.max(0,current-1)].slug;
 $('#next').hidden=current===5;$('#next').href='#'+sections[Math.min(5,current+1)].slug;
 $('#finish').hidden=current!==5;
 update();
 if(scroll){$('#partie').scrollIntoView();$('#partie').focus({preventScroll:true})}
}
window.addEventListener('hashchange',()=>show());
$('#menu').onclick=e=>{if(e.target.closest('a')?.hash==='#'+sections[current].slug)$('#partie').scrollIntoView()};
function summary(){
 const left=questions.filter(q=>!complete(q));
 $('#summary').textContent=left.length?`${30-left.length} questions sur 30 sont remplies. Sélectionne un numéro pour compléter ta réponse.`:'Les 30 questions sont remplies. Relis tes réponses avant de les remettre.';
 $('#missing').innerHTML=left.map(q=>`<a href="#${sections[Math.floor((q.n-1)/5)].slug}" data-n="${q.n}">${pad(q.n)}</a>`).join('');
}
$('#missing').onclick=e=>{
 const a=e.target.closest('a');if(!a)return;
 e.preventDefault();dialog.close();
 history.pushState(null,'',a.hash);show(false);
 const q=questions[+a.dataset.n-1];
 const el=$('#'+keys(q).find(k=>!answers[k]?.trim()));
 el.focus({preventScroll:true});el.scrollIntoView({block:'center'})
};
$('#finish').onclick=$('#file').onclick=()=>{
 summary();$('#info').textContent='';dialog.showModal();dialog.scrollTop=0
};
$('#close').onclick=()=>dialog.close();
function text(s){const p=document.createElement('span');p.textContent=s;return p.innerHTML}
function report(){
 const cell=k=>text(answers[k]?.trim()||'—');
 let out=`<h1>Photographie numérique</h1><p>${cell('student')} &nbsp; · &nbsp; ${cell('group')} &nbsp; · &nbsp; SNT seconde &nbsp; · &nbsp; ${questions.filter(complete).length} / 30 questions remplies</p><p>1 point par question · Demi-points possibles · Total ______ / 30 · Note ______ / 20 (total × 2/3)</p>`;
 for(const s of sections){
  out+=`<article><h2>${s.title} <span style="float:right;font-size:12pt">_____ / 5</span></h2>`;
  for(const q of s.qs){
   out+=`<section><h3>${pad(q.n)} · ${q.prompt}</h3>`;
   if(q.rows){
    out+='<table><tr>'+q.cols.map(col=>`<th>${col}</th>`).join('')+'</tr>';
    q.rows.forEach((r,i)=>out+=`<tr><th>${r}</th>${q.cols.slice(1).map((_,j)=>`<td>${cell('q'+q.n+'_'+i+'_'+(j+1))}</td>`).join('')}</tr>`);
    out+='</table>'
   }else out+=`<p>${cell('q'+q.n)}</p>`;
   out+='</section>'
  }out+='</article>'
 }
 return out
}
const printStyles=`body{font:11pt/1.4 Arial,sans-serif;color:#092b35;margin:0}h1{font-size:20pt;margin:0}h2{font-size:17pt;border-bottom:1pt solid #23687b;padding-bottom:5pt}h3{font-size:11pt;margin:12pt 0 4pt}section{break-inside:avoid}article+article{break-before:page}td,th{border:1px solid #9db1b4;padding:5pt;text-align:left}table{width:100%;border-collapse:collapse;font-size:10pt}p,td{margin:4pt 0;white-space:pre-wrap;overflow-wrap:anywhere;color:#225365}`;
const style=document.createElement('style');style.textContent='@media print{ @page{size:A4;margin:16mm} body>*:not(#paper){display:none!important} #paper{display:block!important}'+printStyles+'}';document.head.append(style);
window.addEventListener('beforeprint',()=>$('#paper').innerHTML=report());
$('#print').onclick=()=>{dialog.close();window.print()};
$('#export').onclick=()=>{
 const data=encodeURIComponent(JSON.stringify(answers));
 const html=`<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Réponses · Photographie numérique</title><style>${printStyles}@media screen{body{max-width:820px;margin:5% auto;padding:18px}}</style></head><body>${report()}<!--photo-snt-v1:${data}--></body></html>`;
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));
 a.download='SNT-photo-'+(answers.student||'reponses').replace(/[^a-zA-Z0-9À-ÿ_-]/g,'-')+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 $('#info').textContent='Ouvre le fichier téléchargé pour vérifier tes réponses avant de quitter le site.'
};
$('#import').onclick=()=>$('#upload').click();
$('#upload').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{
  if(file.size>3000000)throw Error();
  const match=(await file.text()).match(/<!--photo-snt-v1:([^<>]+)-->/);
  if(!match)throw Error();
  const data=load(JSON.parse(decodeURIComponent(match[1])));
  if(Object.values(answers).some(v=>v.trim())&&!confirm('Remplacer tes réponses actuelles par celles du fichier ?'))return;
  answers=data;save();show(false);summary();$('#info').textContent='Réponses importées.'
 }catch{$('#info').textContent='Choisis le fichier HTML téléchargé depuis ce questionnaire.'}
 finally{e.target.value=''}
};
$('#clear').onclick=()=>{
 if(!confirm('Effacer toutes tes réponses, ton nom et ta classe de ce questionnaire sur cet appareil ?'))return;
 answers={};save();dialog.close();history.replaceState(null,'','#prise');show();
 $('#paper').replaceChildren()
};
$('#mode').onclick=()=>{
 const light=document.documentElement.dataset.theme==='clair';
 document.documentElement.dataset.theme=light?'sombre':'clair';
 $('#mode').textContent=light?'Mode clair':'Mode sombre'
};
show(false);
