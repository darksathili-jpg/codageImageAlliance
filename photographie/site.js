'use strict';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const paths={
 arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7 7-7-7 7-7',down:'m6 9 6 6 6-6',
 out:'M6 18 18 6M6 6h12v12', close:'M5 5l14 14M5 19 19 5',check:'m4 12 5 5L20 6',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2V.7M12 22v1.3M2 12H.7M22 12h1.3M5 5 4 4m15 15 1 1M5 19l-1 1M19 5l1-1',
 play:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 8l6 4-6 4Z',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 award:'M19 9A7 7 0 1 1 5 9a7 7 0 1 1 14 0M8 15 6 22l6-3 6 3-2-7',
 layers:'M2 7 12 2l10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5'
};
function icon(k){return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`}
$$('i[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
const dialog=$('#dialog'),page=$('#page');
const key='alliance.photo.v1';
let state={theme:'sombre',done:[],notes:[],answers:[]},stored=true;
try{Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{stored=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{stored=false}}
function download(name,data,type='text/plain;charset=utf-8'){
 const link=document.createElement('a'); link.href=URL.createObjectURL(new Blob([data],{type}));link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
function closeMenus(){
 $$('.popup').forEach(p=>{p.hidden=true;p.previousElementSibling.setAttribute('aria-expanded','false')})
}
function mode(theme){
 document.documentElement.dataset.theme=theme;
 $$('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(theme===b.dataset.mode)));
 state.theme=theme;save()
}
mode(state.theme);
document.addEventListener('click',e=>{
 const b=e.target.closest('button[aria-controls]');
 const open=b?.getAttribute('aria-expanded')==='true';
 closeMenus();
 if(b&&!open){b.setAttribute('aria-expanded','true');b.nextElementSibling.hidden=false}
 if(e.target.closest('[data-mode]'))mode(e.target.closest('[data-mode]').dataset.mode)
 if(e.target.closest('a[href^="#"]')&&dialog.open)dialog.close();
 if(e.target.closest('a')?.hash===location.hash && location.hash)route();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const active=$('[aria-expanded=true]');closeMenus();active?.focus()}});
document.addEventListener('focusin',e=>{if(!e.target.closest('.drop'))closeMenus()});
function modal(title,content){
 $('#modalTitle').textContent=title;$('#modalBody').innerHTML=content;
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close()};
const num=i=>String(i+1).padStart(2,'0');
const art=i=>`<div class="art" style="--x:${i%3*50}%;--y:${Math.floor(i/3)*100}%" aria-hidden="true"></div>`;
$('#steps').innerHTML=cours.map((c,i)=>`<a href="#${c.id}"><b>${num(i)}</b>${c.titre}</a>`).join('');
function overview(){
 const n=state.done.filter(Boolean).length;
 $('#progress').textContent=`${n} / 5 ${n>1?'activités terminées':'activité terminée'}`;
 $('#progressBar').innerHTML=cours.map((_,i)=>`<span class="${state.done[i]?'done':''}"></span>`).join('');
 $('#cards').innerHTML=cours.map((c,i)=>`<a class="card" href="#${c.id}"><div class="cardTop">${art(i)}<span class="num">${num(i)}</span></div><div class="cardBody"><h3>${c.titre}</h3><p>${c.desc}</p><div class="end"><span>${state.done[i]?'✓ Terminée':c.duree+' min'}</span>${icon('arrow')}</div></div></a>`).join('');
 let next=cours.find((c,i)=>!state.done[i]);
 $('#start').href=next?'#'+next.id:'#quiz';
 $('#start').innerHTML=(n===0?'Commencer la mission':next?'Continuer la mission':'Passer au quiz final')+icon('arrow')
}
$('#brief').onclick=()=>modal('Briefing de mission',`<img src="assets/horizon.webp" alt="OR-7, droïde photographe, devant un canyon au coucher du soleil."><p>OR-7 vient de repérer deux vaisseaux. Ta mission consiste à expliquer comment son appareil transforme la lumière de cette scène en un fichier que la base pourra lire.</p><h3>Séance 1 · 50 min</h3><p>Règle la prise de vue, compare le capteur et l’image, puis reconstruis un pixel couleur.</p><h3>Séance 2 · 50 min</h3><p>Programme un filtre, vérifie les données EXIF et passe le quiz de dix questions.</p><p>À chaque étape, note ta démarche dans le carnet, puis réponds à la question de validation. À la fin, exporte le carnet au format HTML pour le remettre avec ton script et ton image.</p><a class="btn" href="#prise">Ouvrir la première activité ${icon('arrow')}</a>`);
$('#sources').onclick=()=>modal('Sources et crédits',`<p>Adaptation pédagogique du support « La photographie numérique » du dépôt <a href="https://gitlab.com/darksathiisn/traitement-image/-/blob/master/photo.md">SNT / Traitement image</a>. Cette mission complète <a href="../">Le codage des images</a>.</p><ul>
<li><a href="https://cache.media.education.gouv.fr/file/SP1-MEN-22-1-2019/08/5/spe641_annexe_1063085.pdf">Programme officiel de SNT en seconde</a>, thème « La photographie numérique ».</li>
<li><a href="https://patents.google.com/patent/US3971065A/en">Motif de Bayer</a>, brevet de Bryce Bayer.</li>
<li><a href="https://letmaik.github.io/rawpy/api/rawpy.Params.html">Documentation RawPy</a> et <a href="https://pillow.readthedocs.io/en/stable/reference/Image.html">documentation Pillow</a>.</li>
<li><a href="https://exiftool.org/TagNames/EXIF.html">Dictionnaire des champs EXIF</a>.</li>
<li><a href="https://www.nobelprize.org/prizes/physics/2009/summary/">Prix Nobel de physique 2009</a>, invention du CCD.</li></ul>
<p>Illustrations générées par IA. Les images des cartes sont décoratives. Le JPEG, ses métadonnées et le DNG sont des supports simulés. Les polices <a href="assets/dmsans-LICENSE.txt">DM Sans</a> et <a href="assets/barlowcondensed-LICENSE.txt">Barlow Condensed</a> sont distribuées sous licence OFL.</p>`);
function escapeHTML(s){const p=document.createElement('span');p.textContent=s;return p.innerHTML}
function bindNotes(){
 $$('textarea[data-index]').forEach(t=>{
  const i=t.dataset.index;t.value=state.notes[i]||'';
  t.oninput=()=>{state.notes[i]=t.value;save();$$('textarea[data-index="'+i+'"]').filter(x=>x!==t).forEach(x=>x.value=t.value)}
 })
}
function note(i){return `<label for="field${i}">${cours[i].question}</label><textarea rows="4" id="field${i}" data-index="${i}" placeholder="Écris ta réponse et justifie ton raisonnement…"></textarea>`}
function score(){return quiz.filter((q,i)=>state.answers[i]===q[2]).length}
$('#notes').onclick=()=>{
 modal('Carnet de mission',`<p>${stored?'Tes réponses et ta progression sont enregistrées dans ce navigateur. Si tu partages cet ordinateur, exporte ton carnet puis efface tes données.':'La sauvegarde locale est indisponible. Exporte ton carnet avant de quitter cette page.'}</p>
 <div class="inline"><button class="btn" id="export">Exporter en HTML</button><button id="clear" class="secondary">Effacer mes données</button></div>
 ${cours.map((c,i)=>`<div class="entry"><h3>${num(i)} · ${c.titre} ${state.done[i]?'✓':''}</h3>${note(i).replaceAll('field','dialogField')}</div>`).join('')}`);
 bindNotes();
 $('#export').onclick=()=>{
 const body=cours.map((c,i)=>`<h2>${num(i)} · ${c.titre} ${state.done[i]?'✓':''}</h2><strong>${c.question}</strong><p>${escapeHTML(state.notes[i]||'Sans réponse')}</p>`).join('');
 download('carnet-photo.html',`<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Carnet de mission</title><style>body{max-width:760px;margin:6% auto;padding:20px;font:17px/1.6 system-ui;color:#123440}p{white-space:pre-wrap;overflow-wrap:anywhere}h2{border-top:1px solid #ccc;padding-top:1em}</style><h1>Photographie numérique · SNT</h1>${body}<h2>Quiz final</h2>${state.answers.length===quiz.length?score()+' / 10':'Non terminé'}</html>`,'text/html')
 };
 $('#clear').onclick=()=>{if(confirm('Effacer les cinq réponses, les validations et le quiz sur cet appareil ?')){state.notes=[];state.done=[];state.answers=[];save();dialog.close();route()}}
};
function choice(q){
 return `<h3>${q[0]}</h3><div class="choices">${q[1].map((s,i)=>`<button data-choice="${i}"><strong>${String.fromCharCode(65+i)}</strong>${s}</button>`).join('')}</div><div role="status" id="feedback"></div>`
}
function feedback(q,k,lock){
 const correct=k===q[2];
 $$('[data-choice]').forEach((el,i)=>{
  el.classList.toggle('correct',i===k&&correct || lock&&i===q[2]);el.classList.toggle('incorrect',i===k&&!correct);el.disabled=lock
 });
 $('#feedback').className=correct?'success':'error';
 $('#feedback').textContent=(correct?'Bonne réponse ! ':lock?'À revoir. ':'Essaie encore. ')+q[3];
 return correct
}
function head(k,title,intro=''){
 return `<a class="back" href="#parcours">${icon('back')} Parcours de mission</a><div class="label">${k}</div><h1>${title}</h1>${intro?'<p class="lead">'+intro+'</p>':''}`
}
function lesson(c,i){
 const next=cours[i+1];
 page.innerHTML=`${head('Activité '+num(i)+' / 05 &nbsp; · &nbsp; '+c.duree+' min',c.titre,c.intro)}
 <div class="columns"><article>${c.texte}</article><aside class="panel">${c.labo}</aside></div>
 <article class="more">${c.suite}</article>
 <div class="columns">
 <section class="panel"><div class="label">Carnet de mission</div>${note(i)}<details><summary>Comparer avec la correction</summary><p>${c.corrige}</p></details></section>
 <section class="panel"><div class="label">Validation de l’activité</div>${choice(c.test)}<div class="inline"><a class="btn" id="next" href="#${next?.id||'quiz'}" hidden>${next?'Activité suivante':'Passer au quiz'} ${icon('arrow')}</a></div></section>
 </div>`;
 bindNotes();
 const answer=k=>{if(feedback(c.test,k,k===c.test[2])){state.done[i]=true;save();$('#next').hidden=false}};
 $$('[data-choice]').forEach((b,k)=>b.onclick=()=>answer(k));
 if(state.done[i])answer(c.test[2]);
 labs[i]()
}
function renderQuiz(){
 const n=state.answers.length;
 if(n===quiz.length){
 page.innerHTML=head('Bilan de mission',score()+' / 10',score()===10?'Mission accomplie ! Tu as répondu correctement aux dix questions.':'Consulte les explications et reprends les activités qui te posent problème.')+
 `<div class="inline"><button id="retry" class="btn">Recommencer le quiz</button><button class="secondary" id="review">Ouvrir le carnet</button></div>`+
 quiz.map((q,i)=>`<details><summary>${state.answers[i]===q[2]?'✓':'À revoir'} · ${q[0]}</summary><p>Ta réponse était « ${q[1][state.answers[i]]} ».</p><p><strong>Solution</strong> · ${q[1][q[2]]}. ${q[3]}</p><a href="#${cours[q[4]].id}">Revoir l’activité ${q[4]+1}</a></details>`).join('');
 $('#review').onclick=()=>$('#notes').click();$('#retry').onclick=()=>{state.answers=[];save();renderQuiz()};return
 }
 const q=quiz[n];
 page.innerHTML=head('Question '+num(n)+' / 10','Quiz final')+
 `<div class="panel quiz">${choice(q)}<button class="btn" id="advance" hidden>${n===9?'Afficher le bilan':'Question suivante'} ${icon('arrow')}</button></div>`;
 $$('[data-choice]').forEach((b,i)=>b.onclick=()=>{
 feedback(q,i,true);state.answers.push(i);save();$('#advance').hidden=false;$('#advance').onclick=()=>{renderQuiz();page.focus();window.scrollTo(0,0)}
 })
}
function memo(){
 page.innerHTML=head('Photographie numérique · SNT seconde','Fiche mémo')+`<div class="inline"><button class="btn" onclick="window.print()">Imprimer la fiche</button><a class="secondary" href="fiche.pdf" download>Télécharger le PDF</a><a class="secondary" href="#quiz">Passer au quiz</a></div>
 <article class="more">
 <h3>1 · Former et mesurer une image</h3>
 <p>L’objectif forme une image sur le capteur. La mise au point règle la netteté. À scène identique, ouvrir davantage le diaphragme ou allonger la pose augmente l’exposition. Une pose courte limite le flou de mouvement. Augmenter les ISO ne fait pas entrer plus de lumière.</p>
 <h3>2 · Du capteur au fichier</h3>
 <p>Un photosite fournit une mesure physique numérisée. Un pixel est un élément de l’image. Leur nombre peut différer. Sur un capteur de Bayer, le motif 2 × 2 comprend un filtre rouge, deux verts et un bleu. Le dématriçage estime les deux composantes manquantes à chaque position.</p>
 <p>Un RAW conserve des données proches des mesures. Le développement peut corriger la balance des blancs, réduire le bruit et ajuster le contraste. Le HDR peut fusionner plusieurs expositions pour préserver les tons clairs et foncés.</p>
 <h3>3 · Calculs essentiels</h3>
 <ul><li>Définition de 4 000 × 3 000 pixels → 12 000 000 pixels, soit 12 Mpx.</li><li>Résolution de 200 ppp → largeur imprimée de 4 000 ÷ 200 × 2,54 = 50,8 cm.</li><li>1 octet = 8 bits. Sur n bits, il existe 2<sup>n</sup> codes. Sur 8 bits non signés, les valeurs vont de 0 à 255.</li><li>RVB 24 bits → 3 octets par pixel. Pour 12 Mpx, 36 Mo avant compression, hors métadonnées et en-têtes.</li></ul>
 <h3>4 · Transformer les couleurs</h3>
 <p>Pour chaque pixel (r, v, b), le négatif est (255 − r, 255 − v, 255 − b). Pour un gris simple, calcule g = (r + v + b) ÷ 3, arrondi à l’entier le plus proche, puis utilise (g, g, g).</p>
 <h3>5 · Enregistrer et partager</h3>
 <p>Le JPEG courant compresse avec perte, le PNG sans perte. Les champs EXIF peuvent indiquer le modèle, la date, le flash, la durée de pose et la position. Ils sont modifiables. Vérifie les droits de diffusion, les indices visibles et les métadonnées avant de partager une copie.</p>
<h3>Vérifie tes acquis</h3><p>Une photo de 2 400 × 1 800 pixels est imprimée à 300 ppp. Quelle est sa largeur en centimètres ? Combien d’octets occupent ses pixels en RVB 24 bits ? Quel est le négatif du pixel (10, 30, 200) ?</p>
<details><summary>Vérifier mes calculs</summary><p>2 400 ÷ 300 × 2,54 = 20,32 cm. Les 4 320 000 pixels occupent 12 960 000 octets avant compression. Le négatif est (245, 225, 55).</p></details></article>`
}
function route(){
 const id=location.hash.slice(1)||'accueil',i=cours.findIndex(c=>c.id===id);
 const home=i<0&&!['quiz','memo'].includes(id);
 $('#home').hidden=!home;page.hidden=home;
 $$('nav [aria-current]').forEach(a=>a.removeAttribute('aria-current'));
 (home?$('nav a'):i>=0?$('nav .drop'):$('nav a[href="#'+id+'"]')).setAttribute('aria-current','page');
 if(dialog.open)dialog.close();
 if(home){page.innerHTML='';overview()}else if(i>=0)lesson(cours[i],i);else if(id==='quiz')renderQuiz();else memo();
 document.title=(home?'La photographie numérique':i>=0?cours[i].titre:id==='memo'?'Fiche mémo':'Quiz final')+' · Archives de l’Alliance · SNT';
 if(id==='parcours')$('#parcours').scrollIntoView();else window.scrollTo(0,0);
 if(location.hash)$('#contenu').focus({preventScroll:true})
}

const fmt=x=>x.toLocaleString('fr-FR',{maximumFractionDigits:2});
const labs=[
 function prise(){
 const s=$('#speed');
 s.oninput=()=>{
  const idx=+s.value,ratio=2**(2-idx);
  $('#time').textContent='1/'+fmt(500/ratio)+' s';
  $('#exposure').style.filter='brightness('+Math.sqrt(ratio)+')';
  $('#speedInfo').textContent=['Quatre fois plus de lumière, risque de flou élevé.','Deux fois plus de lumière, risque de flou accru.','Référence de la mission.','Deux fois moins de lumière, mouvement mieux figé.','Quatre fois moins de lumière, mouvement mieux figé.'][idx]
 };s.oninput()
 },
 function capteur(){
 const draw=()=>{
  const w=+$('#size').value,h=w*.75,n=h*w/1e6,p=+$('#ppi').value;
  $('#density').textContent=p+' ppp';
  $('#sizes').innerHTML=`Capteur · 12 millions de photosites<br>Image · ${fmt(n)} Mpx<br>Données RVB · ${fmt(n*3)} Mo<br>Impression · ${fmt(w*2.54/p)} × ${fmt(h*2.54/p)} cm`
 };$('#ppi').oninput=$('#size').onchange=draw;draw()
 },
 function bayer(){
 const init=[40,100,60,120,200,140,80,120,60];
 $('#grid').innerHTML=init.map((v,i)=>`<label class="${i===4?'red':i%2?'green':'blue'}">${i===4?'R':i%2?'V':'B'}<input type="number" min="0" max="255" value="${v}" aria-label="${i===4?'Rouge':i%2?'Vert':'Bleu'} ligne ${Math.floor(i/3)+1} colonne ${i%3+1}" ${i===4?'readonly':''}></label>`).join('');
 const cells=$$('#grid input');
 const calc=()=>{
  if(cells.some(c=>!c.value||!c.checkValidity())){$('#pixel').textContent='Saisis des nombres entiers de 0 à 255.';return}
  const a=cells.map(c=>+c.value),v=a.filter((_,i)=>i%2),b=[a[0],a[2],a[6],a[8]];
  const mean=l=>Math.round(l.reduce((x,y)=>x+y)/4);
  const color=[a[4],mean(v),mean(b)].join(', ');
  $('#pixel').innerHTML=`V ≈ (${v.join(' + ')}) ÷ 4 → ${mean(v)}<br>B ≈ (${b.join(' + ')}) ÷ 4 → ${mean(b)}<br><span class="swatch" style="background:rgb(${color})"></span> RVB (${color})`
 };cells.forEach(c=>c.oninput=calc);$('#restore').onclick=()=>{cells.forEach((c,i)=>c.value=init[i]);calc()};calc()
 },
 function traitement(){
 const canvas=$('#photo'),ctx=canvas.getContext('2d',{willReadFrequently:true}),img=new Image();
 const lum=$('#light'),sat=$('#sat'),wb=$('#wb'),filter=$('#mode'),sliders=$('#sliders');
 let pixels;$('#savePic').disabled=true;
 function paint(){
  if(!pixels||!canvas.isConnected)return;
  const buffer=ctx.createImageData(canvas.width,canvas.height),d=buffer.data;
  const level=lum.value/100,s=sat.value/100,w=wb.value/100,mode=filter.value;
  sliders.hidden=mode!=='normal';
  $('#lum').textContent=lum.value+' %';$('#vivid').textContent=sat.value+' %';$('#temp').textContent=w===0?'Neutre':w>0?'Chaud +'+wb.value:'Froid '+wb.value;
  for(let i=0;i<d.length;i+=4){
   let r=pixels[i],v=pixels[i+1],b=pixels[i+2];
   if(mode==='negative'){d[i]=255-r;d[i+1]=255-v;d[i+2]=255-b}
   else if(mode==='gray'){d[i]=d[i+1]=d[i+2]=Math.round((r+v+b)/3)}
   else{
    r*=1+w;b*=1-w;const g=(r+v+b)/3;
    d[i]=Math.round((g+(r-g)*s)*level);d[i+1]=Math.round((g+(v-g)*s)*level);d[i+2]=Math.round((g+(b-g)*s)*level)
   }d[i+3]=255
  }ctx.putImageData(buffer,0,0)
 }
 img.onload=()=>{
  if(!canvas.isConnected)return;
  ctx.drawImage(img,0,0,canvas.width,canvas.height);
  pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  $('#savePic').disabled=false;paint()
 };img.src='assets/mission.jpg';
 [lum,sat,wb,filter].forEach(el=>el.oninput=paint);
 $('#resetPic').onclick=()=>{lum.value=sat.value=100;wb.value=0;filter.value='normal';paint()};
 $('#savePic').onclick=()=>canvas.toBlob(blob=>download('retouche.png',blob,'image/png'));
 $('#program').innerHTML='sortie = ('+['r','v','b'].map((l,i)=>`<select aria-label="Expression pour ${['rouge','vert','bleu'][i]}"><option>${l}</option><option>255 - ${l}</option><option>255</option></select>`).join(', ')+')';
 function compute(){
  const output=$$('#program select').map((sel,i)=>{const a=[200,120,60][i];return [a,255-a,255][sel.selectedIndex]});
  $('#programResult').textContent='Résultat · ('+output.join(', ')+') '+(output.join()==='55,135,195'?'✓ Négatif correct.':'→ Objectif (55, 135, 195).')
 }$$('#program select').forEach(el=>el.onchange=compute);compute()
 },
 async function exif(){
 const target=$('#meta'),btn=$('#noExif');
 const row=(k,v)=>`<dt>${k}</dt><dd>${v}</dd>`;
 target.textContent='Lecture du JPEG…';btn.disabled=true;
 try{
  const res=await fetch('assets/mission.jpg');
  const bytes=await res.arrayBuffer(),ex=readMissionExif(bytes);
  if(!target.isConnected)return;
  target.innerHTML='<dl>'+row('Appareil',escapeHTML(ex[271]+' '+ex[272]))+row('Prise de vue',escapeHTML(ex[36867].replace(/^(\d+):(\d+):(\d+)/,'$3/$2/$1')))+row('Définition',fmt(ex[40962])+' × '+fmt(ex[40963])+' px')+row('Pose','1/'+(1/ex[33434])+' s')+row('Ouverture','f/'+ex[33437])+row('ISO',ex[34855])+row('Focale',ex[37386]+' mm')+row('Flash',ex[37385]&1?'Déclenché':'Non déclenché')+row('GPS',ex[34853]?'Présent':'Absent')+'</dl>';
  btn.disabled=false;
  btn.onclick=()=>{
   const clean=bytes.slice(0,ex.start);
   download('mission-sans-exif.jpg',new Blob([clean,bytes.slice(ex.end)]),'image/jpeg');
   $('#metaHint').textContent='Le bloc EXIF de mission.jpg a été retiré sans recompresser les pixels. Vérifie la copie dans les propriétés du fichier.'
  }
 }catch{target.textContent='Lecture automatique indisponible. Télécharge le JPEG et consulte ses propriétés dans ton explorateur de fichiers.'}
 }
];
// Parse only the TIFF field types and two directories used in the supplied JPEG.
function readMissionExif(buffer){
 const d=new DataView(buffer);let pos=2;
 while(d.getUint16(pos)!==0xffe1)pos+=2+d.getUint16(pos+2);
 const data={start:pos,end:pos+2+d.getUint16(pos+2)};
 const base=pos+10,le=d.getUint16(base)===0x4949;
 const u16=i=>d.getUint16(base+i,le),u32=i=>d.getUint32(base+i,le);
 function directory(at){
  const n=u16(at);
  for(let i=0;i<n;i++){
   const j=at+2+12*i,t=u16(j),kind=u16(j+2),len=u32(j+4),v=u32(j+8);
   if(kind===2)data[t]=new TextDecoder().decode(new Uint8Array(buffer,base+(len>4?v:j+8),len-1));
   else if(kind===3)data[t]=u16(j+8);
   else if(kind===4)data[t]=v;
   else if(kind===5)data[t]=u32(v)/u32(v+4)
  }
 }
 directory(u32(4));directory(data[34665]);return data
}
window.addEventListener('hashchange',route);
route();
