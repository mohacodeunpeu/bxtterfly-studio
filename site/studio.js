'use strict'
const $=s=>document.querySelector(s)
const modal=$('dialog'), article=$('article')
const calendar='https://calendar.app.google/rQnkhYVZDmnwZeJ4A'
const codeur='https://www.codeur.com/-mohamedasnhv'
let en=new URLSearchParams(location.search).get('lang')==='en'
const t=(fr,english)=>en?english:fr
const labels={
 left:['← Nuancier','← Colours'], middle:['Écran','Screen'], right:['Photo →','Camera →'],
 projects:['Projets','Work'],cta:['Parlons de votre projet','Let’s talk'],pitch:['Sites web, applications et outils IA','Websites, apps and AI tools'],
 enter:['Explorer les projets','Explore the work'],lab:['Créer un brief','Build a brief'],atelier:['Atelier indépendant · Paris','Independent studio · Paris'],
 lamp:['Changer la lumière','Switch lighting'],pins:['Afficher les repères','Show labels'],color:['Changer la couleur','Change colour'],
 back:['← Atelier','← Workshop'],close:['Fermer','Close'],intro:['Je suis Amine Ben Mansour. Explorez mes projets ou préparez votre brief.','I’m Amine Ben Mansour. Explore my work or prepare your brief.']
}
const tr=k=>t(...labels[k])
function translate(){
 document.documentElement.lang=en?'en':'fr'
 document.title='BXTTERFLY Studio — '+tr('pitch')+' · Paris'
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=tr(e.dataset.t))
 document.querySelectorAll('[data-t-a]').forEach(e=>e.setAttribute('aria-label',tr(e.dataset.tA)))
 $('#lang').textContent=en?'FR':'EN'
 $('#lang').setAttribute('aria-label',en?'Français':'English')
}
const out=(url,title)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${title}</a>`
const call=()=>`<a class="solid" href="#contact">${tr('cta')}</a>`
function art(i){
 const parts=[
 '<rect x="44" y="46" width="232" height="174" rx="22" fill="currentColor"/><rect x="62" y="61" width="196" height="127" rx="13" fill="#ece7ff"/><path d="M92 256h136l-13 -21H105Z" fill="currentColor"/><text x="160" y="141" text-anchor="middle" fill="currentColor" font-family="Georgia" font-style="italic" font-size="46">Moha.</text><circle cx="238" cy="205" r="6" fill="#ea8051"/>',
 '<path d="m20 180 140-75 140 75-140 76Z" fill="#68b5a2" stroke="currentColor"/>'+[[82,160],[153,121],[219,164],[146,197]].map(([x,y])=>`<g transform="translate(${x} ${y})" stroke="currentColor" stroke-width="2"><path d="M-25 0v-38l28-28 25 25V0L0 14Z" fill="#fff5c9"/><path d="M-25-38 0-23 28-41 3-66Z" fill="#fe9657"/><path d="M0-23V14m12-21v-12l7-4v12" fill="none"/></g>`).join(''),
 '<g fill="none" stroke="currentColor">'+Array.from({length:21},(_,n)=>`<ellipse cx="160" cy="150" rx="${32+n*3.5}" ry="${88-n*2}" transform="rotate(${n*8} 160 150)"/>`).join('')+'</g><circle cx="160" cy="150" r="10" fill="#ffb38b"/>']
 return `<div class="poster p${i}"><svg aria-hidden="true" viewBox="0 0 320 300">${parts[i]}</svg></div>`
}
function work(i){
 const cases=[
 ['MohaOS','https://moha-os.netlify.app/',t('Portfolio interactif','Interactive portfolio'),t('Comment faire découvrir un parcours sans imposer une lecture linéaire ?','How can a visitor explore a career in any order?'),t('J’ai associé les rubriques aux objets d’une chambre. La souris ouvre le bureau numérique.','I mapped sections to objects in a room. The mouse opens the digital desktop.'),t('Un portfolio à explorer. Essayez d’ouvrir le PC, puis de retrouver le CV.','An explorable portfolio. Open the computer and look for the résumé.')],
 [t('Ville Papillon','Papillon City'),'https://guides-bxtterfly.netlify.app/',t('Expérience 3D et guide','3D experience and guide'),t('Rendre le rôle d’un agent IA concret pour un débutant.','Make the role of an AI agent tangible for beginners.'),t('Chaque quartier héberge un agent. Choisissez un profil et observez comment les missions changent.','Each district hosts an agent. Pick a profile to see how assignments change.'),t('Une ville interactive et un guide payant en neuf étapes. Les exemples sont fictifs.','An interactive city and a paid nine-step guide. The examples are fictional.')],
 ['PAPILLON','https://papillon-kappa.vercel.app/',t('Application en anglais','Web app in English'),t('Passer d’une intention floue à une première action vérifiable.','Turn a vague intention into one verifiable first step.'),t('Un texte, une voix ou une photo sert de point de départ. L’utilisateur valide la proposition avant de poursuivre.','Start with text, voice or a photo. The user approves a proposal before proceeding.'),t('Une action préparée et un reçu de vérification. Aucun accès aux comptes de l’utilisateur.','A prepared action and a verification receipt. No access to user accounts.')]]
 const [name,url,kind,...lines]=cases[i]
 return `<div class="tabs">${cases.map(([n],j)=>`<a href="#projets/${j+1}" ${j===i?'aria-current="page"':''}>${n}</a>`).join('')}</div>
 <div class="case">${art(i)}<div><span class="eyebrow">0${i+1} / 03 · ${kind}</span><h3>${name}</h3>
 <dl>${lines.map((l,j)=>`<dt>${t(['Besoin','Méthode','Livrable'][j],['Challenge','Approach','Deliverable'][j])}</dt><dd>${l}</dd>`).join('')}</dl>
 <a class="solid" target="_blank" rel="noopener noreferrer" href="${url}">${t('Ouvrir','Open')} ${name}</a></div></div>
 <div class="grid">${out(codeur,t('Références Codeur','Codeur portfolio'))}${out('https://github.com/mohacodeunpeu/papillon',t('Code de PAPILLON','PAPILLON source'))}</div>${call()}`
}
const services=()=>[
 [t('Site vitrine ou e-commerce','Showcase or e-commerce site'),t('Je dessine le parcours entre une page d’arrivée et une action précise, puis je teste le site sur téléphone.','I design a path from the landing page to one clear action, then test the site on mobile.')],
 [t('Application métier','Business app'),t('À partir de votre processus actuel, je prototype une interface pour suivre une commande, un dossier ou une demande.','Using your current process, I prototype a workspace to track an order, case or request.')],
 [t('IA et automatisation','AI and automation'),t('Je teste sur des exemples anonymisés ce qui peut être classé ou prérempli. Vous gardez la validation finale.','I use anonymised examples to test classification and prefilling. You keep final approval.')]]
let draft='',kind=0
function lab(){
 return `<p>${t('Simulation de cadrage sans appel IA. Choisissez votre besoin et décrivez un objectif sans donnée confidentielle. Tout reste dans cet onglet.','Rule-based simulation without an AI call. Select a service and describe a goal without confidential details. Everything stays in this tab.')}</p>
 <form><label for="type">Service</label><select id="type">${services().map(([n],i)=>`<option value="${i}">${n}</option>`).join('')}</select>
 <label for="goal">${t('Votre objectif','Your goal')}</label><textarea id="goal" maxlength="400" required placeholder="${t('Ex. Réduire les erreurs de saisie des commandes','E.g. Reduce order entry errors')}"></textarea>
 <button class="solid">${tr('lab')}</button></form>
 <div id="output" hidden><div id="result" tabindex="-1"></div><a id="download" class="solid" download="brief-bxtterfly.txt">${t('Télécharger le brief','Download the brief')}</a>${call()}</div>`
}
let objectURL
function bindForm(){
 const goal=$('#goal'),type=$('#type'),result=$('#result')
 goal.value=draft;type.value=String(kind)
 $('form').oninput=()=>{draft=goal.value;kind=Number(type.value);$('#output').hidden=true;goal.setCustomValidity('')}
 $('form').onsubmit=e=>{
  e.preventDefault()
  if(!draft.trim()){goal.setCustomValidity(t('Précisez votre objectif','Please describe your goal'));goal.reportValidity();return}
  const steps=t([
   ['Qui doit agir et sur quelle page ?','Maquette mobile avec un appel à l’action.','Faire réaliser le parcours à un nouveau visiteur et compter les hésitations.'],
   ['Qui reçoit la demande et qui la valide ?','Prototype avec ajout, attribution et changement de statut.','Suivre trois demandes fictives du début à la fin, dont une annulée.'],
   ['Quelles données sont autorisées et qui tranche en cas de doute ?','Essai sur dix entrées anonymisées, avec une file de validation humaine.','Comparer les réponses aux décisions de référence et examiner chaque écart.']
  ],[
   ['Who should act, and on which page?','Mobile mock-up with a clear call to action.','Ask a first-time visitor to complete the flow and count hesitations.'],
   ['Who receives and who approves a request?','Prototype for entry, assignment and status changes.','Track three fictional requests end to end, including a cancellation.'],
   ['What data can be used, and who resolves uncertainty?','Pilot with ten anonymised examples and a human review queue.','Compare responses to reference decisions and inspect each mismatch.']
  ])[kind]
  result.textContent=[services()[kind][0],draft.trim(),steps[0],t('Premier livrable — ','First delivery — ')+steps[1],t('Test — ','Test — ')+steps[2]].join('\n\n')
  $('#output').hidden=false
  if(objectURL)URL.revokeObjectURL(objectURL)
  objectURL=URL.createObjectURL(new Blob([result.textContent],{type:'text/plain;charset=utf-8'}))
  $('#download').href=objectURL;result.focus();result.scrollIntoView({block:'center'})
 }
}
function route(){
 const [id,n]=location.hash.slice(1).split('/')
 if(objectURL){URL.revokeObjectURL(objectURL);objectURL=null}
 const options={
  projets:[tr('projects'),()=>work(['1','2','3'].includes(n)?Number(n)-1:0)],
  services:['Services',()=>services().map(([a,b])=>`<section class="service"><h3>${a}</h3><p>${b}</p></section>`).join('')+`<div class="grid"><a href="#lab">${tr('lab')}</a><a href="#projets">${tr('projects')}</a></div>${call()}`],
  lab:[tr('lab'),lab],
  studio:['Amine Ben Mansour',()=>`<p>${t('Je travaille à Paris sous le nom BXTTERFLY Studio. Mon point de départ est une tâche concrète. Pour PAPILLON, c’était de transformer une idée en une action que l’on peut vérifier.','I work in Paris as BXTTERFLY Studio. I start with a concrete task. For PAPILLON, it was turning an idea into an action you can verify.')}</p><h3>${t('Réalisations sur Codeur','Work on Codeur')}</h3><p>${t('Mon profil présente notamment une plateforme de mise en relation pour parents et assistantes maternelles, et un outil de suivi des commandes et de la production.','My profile features a platform for parents and childminders, and an order and production tracking tool.')}</p><div class="grid">${out(codeur,'Codeur.com')}${out('https://bxtterfly.com/','moha.code')}</div>${call()}`],
  contact:[tr('cta'),()=>`<p>${t('30 minutes en visioconférence avec Amine Ben Mansour. Apportez un exemple de votre besoin. Ensemble, nous choisirons un premier livrable et une façon de le tester.','30 minutes on Google Meet with Amine Ben Mansour. Bring one example of your need. Together we’ll choose a first deliverable and a test.')}</p><a class="solid" target="_blank" rel="noopener noreferrer" href="${calendar}">${t('Choisir un créneau','Choose a time')}</a><p>${t('Le calendrier Google s’ouvre sous le titre « Rendez-vous avec Codeur ». Vous confirmez le créneau sur Google.','Google Calendar opens under “Rendez-vous avec Codeur”. Confirm the time on Google.')}</p><div class="grid"><a href="#lab">${tr('lab')}</a>${out(codeur,'Codeur.com')}</div>`],
  express:['BXTTERFLY Studio',()=>`<h3>${tr('pitch')}</h3><p>${tr('intro')}</p><div class="grid"><a href="#projets/1">MohaOS</a><a href="#projets/2">${t('Ville Papillon','Papillon City')}</a><a href="#projets/3">PAPILLON</a>${out(codeur,'Codeur')}<a href="#services">Services</a><a href="#lab">${tr('lab')}</a></div>${call()}`]
 }
 if(!Object.hasOwn(options,id)){modal.close();article.replaceChildren();return}
 const [heading,body]=options[id]
 article.innerHTML=`<span class="eyebrow">BXTTERFLY / ${id==='lab'?'LAB':'STUDIO'}</span><h2 tabindex="-1" id="heading">${heading}</h2>${body()}`
 if(id==='lab')bindForm()
 if(!modal.open)modal.showModal()
 modal.scrollTop=0;$('#heading').focus({preventScroll:true})
}
window.addEventListener('hashchange',route)
$('#lang').onclick=()=>{en=!en;const u=new URL(location);u.searchParams.set('lang',en?'en':'fr');history.replaceState(null,'',u);translate();route()}
$('#close').onclick=()=>{location.hash='atelier'}
modal.oncancel=e=>{e.preventDefault();$('#close').click()}
modal.onclick=e=>{if(e.target===modal)$('#close').click()}
let tone=0
$('#specimen').onclick=$('.chips').onclick=()=>{tone=(tone+1)%3;$('.crt').className='crt tone'+tone}
$('.lamp').onclick=e=>e.currentTarget.setAttribute('aria-pressed',document.body.classList.toggle('low'))
$('#pins').onclick=e=>e.currentTarget.setAttribute('aria-pressed',document.body.classList.toggle('labels'))
translate();route()
const scene=$('.scene'),sides=[...document.querySelectorAll('[data-side]')]
function move(side,smooth){
 const distance=scene.scrollWidth-scene.clientWidth
 scene.scrollTo({left:side*distance/2,behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'})
}
function selected(){
 const nearest=Math.round(2*scene.scrollLeft/Math.max(1,scene.scrollWidth-scene.clientWidth))
 sides.forEach((s,i)=>s.setAttribute('aria-pressed',i===nearest))
}
sides.forEach((s,i)=>s.onclick=()=>move(i,true))
scene.onscroll=selected
window.addEventListener('resize',()=>move(1,false))
move(1,false);selected()
