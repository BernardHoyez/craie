const vue=document.getElementById('vue');
const toutes=MENU.flatMap(([,l])=>l);

// Récupère une page du site et ne garde que son contenu (le SW la conserve hors-ligne)
async function charge(chemin){
 const local=await fetch('contenu/'+chemin.replace(/\/$/,'').replaceAll('/','_')+'.html').catch(()=>null);
 if(local?.ok)return new DOMParser().parseFromString(await local.text(),'text/html').body;
 const url=new URL(chemin,S), r=await fetch(url);
 if(!r.ok)throw Error(r.status);
 const d=new DOMParser().parseFromString(await r.text(),'text/html');
 const c=d.querySelector('.entry-content')||d.querySelector('#content')||d.querySelector('main')||d.body;
 c.querySelectorAll('script,style,form,object,embed,link,meta,base,nav,.entry-meta,.sharedaddy').forEach(e=>e.remove());
 c.querySelectorAll('iframe').forEach(f=>{const a=d.createElement('a');a.href=f.getAttribute('src')||url;a.textContent='Voir la vidéo ou le document intégré';f.replaceWith(a)});
 c.querySelectorAll('*').forEach(e=>{
  [...e.attributes].forEach(a=>{if(/^on|^(style|width|height|srcset|sizes|id)$/i.test(a.name))e.removeAttribute(a.name)});
  for(const k of ['href','src','poster'])if(e.hasAttribute(k)){
   let u; try{u=new URL(e.getAttribute(k),url)}catch{e.removeAttribute(k);continue}
   if(!/^(https?|mailto):$/.test(u.protocol))e.removeAttribute(k);else e.setAttribute(k,u.href);
  }});
 c.querySelectorAll('img').forEach(i=>{if(i.src.startsWith(S))i.crossOrigin='anonymous';i.loading='lazy'});
 c.querySelectorAll('a[href]').forEach(a=>{
  const u=new URL(a.href);
  if(u.href.startsWith(S)&&!u.pathname.startsWith('/wp-content'))a.href='#p/'+u.pathname.slice(1);
  else{a.target='_blank';a.rel='noopener'}});
 return c;
}
const retour=(h,t)=>`<p><a href="${h}">‹ ${t}</a></p>`;

const DESC=['Craie, silex, marnes, dolomie','Comment les bancs se sont formés','Étages, cycles, chimie','Volcans, séismes, courants','Des ammonites aux coccolithes','Fractures, plis, stylolithes','Falaises, karst, éboulements','Du Havre à Ault','Tourisme, carrières, eau'];
function accueil(){
 vue.innerHTML=`<header class="une"><h1>Falaises de craie</h1><p>Promenades géologiques en Normandie</p></header>
 <p>La craie, ses silex, ses fossiles et ses paysages, du Havre à Ault. Choisissez un thème.</p>
 <div class="cartes">${MENU.map(([t],i)=>`<a href="#t/${i}"><b>${t}</b><span>${DESC[i]}</span></a>`).join('')}</div>
 <p><a href="https://carnetsgeol.net/cg/BOOKS/CG2020_B01/CG2020_B01.pdf" target="_blank" rel="noopener">Le Cénomanien de Normandie (ouvrage, PDF)</a></p>
 <p><a href="https://carnetsgeol.net/cg/BOOKS/CG2026_B01/CG2026_B01.pdf" target="_blank" rel="noopener">Le Turonien de Normandie (ouvrage, PDF)</a></p>
 <p><a href="https://bernardhoyez.github.io/PWA/ceno_util" target="_blank" rel="noopener">Application ceno_util (Cénomanien)</a></p>`;
 const cartes=vue.querySelectorAll('.cartes a');
 fetch('contenu/vignettes.json').then(r=>r.json()).then(v=>v.forEach((u,i)=>{if(i===4)u='faune.jpg';if(u&&cartes[i])cartes[i].style.backgroundImage=`linear-gradient(transparent 25%,#000d),url("${encodeURI(u)}")`})).catch(()=>{});
}
function theme(i){
 const [t,l]=MENU[i];
 vue.innerHTML=retour('#','Accueil')+`<h2>${t}</h2>`+l.map(([n,c])=>`<a class="ligne" href="#p/${c}">${n}</a>`).join('')+
 (t==='Circuits'?`<p><a href="https://maree.shom.fr/" target="_blank" rel="noopener">Marées du SHOM</a> à consulter avant de partir.</p>`:'');
}
async function page(chemin){
 const i=MENU.findIndex(([,l])=>l.some(x=>x[1]===chemin));
 const nom=toutes.find(x=>x[1]===chemin)?.[0]||'';
 const tete=(i<0?'<p><a href="javascript:history.back()">‹ Retour</a> · <a href="#">Accueil</a></p>':retour('#t/'+i,MENU[i][0]))+`<h2 id="titre"></h2>`;
 const pose=()=>{vue.innerHTML=tete;document.getElementById('titre').textContent=nom};
 pose();vue.insertAdjacentHTML('beforeend','<p>Chargement…</p>');
 const demande=location.hash;
 try{const c=await charge(chemin);
  if(location.hash!==demande)return;
  pose();vue.append(...c.childNodes);
 }catch{
  if(location.hash!==demande)return;
  pose();const p=document.createElement('p');
  p.innerHTML='Page indisponible. Vérifiez la connexion, ou ';
  const a=document.createElement('a');a.href=new URL(chemin,S);a.target='_blank';a.rel='noopener';a.textContent='ouvrez-la sur le site';
  p.append(a,'.');vue.append(p);
 }
}
function affiche(){
 const h=location.hash.slice(1);scrollTo(0,0);
 if(h.startsWith('p/'))page(h.slice(2));
 else if(h.startsWith('t/')&&MENU[h.slice(2)])theme(h.slice(2));
 else accueil();
}
addEventListener('hashchange',affiche);affiche();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});
