function productPath(i){
 return '#produit/'+normalize(products[i][0]).replace(/[^a-z0-9]+/g,'-')
}
function detail(i){
 dlg.close()
 if(location.hash===productPath(i))window.scrollTo(0,0)
 else location.hash=productPath(i)
}
function productPictures(i){
 const pictures=[photo(i),photo(i),photo(i)]
 if(i===0)pictures.push('<img src="ambre-salon.jpg" alt="Ambre solaire sur une table de salon">')
 if(i===4)pictures.push('<img src="coach.jpg" alt="Rouge de fête sur un coffret">')
 return pictures
}
function zoomProduct(i,n){
 const pictures=productPictures(i)
 const next=(n+1)%pictures.length,previous=(n+pictures.length-1)%pictures.length
 panel(products[i][0],`<div class="shot view${n}">${pictures[n]}</div><div class="row"><button aria-label="Précédente" onclick="zoomProduct(${i},${previous})">←</button>${n+1} / ${pictures.length}<button aria-label="Suivante" onclick="zoomProduct(${i},${next})">→</button></div>`)
}
function jumpProduct(id){
 const target=document.getElementById(id)
 if(target.tagName==='DETAILS')target.open=true
 target.scrollIntoView({behavior:'smooth'})
}
function showProduct(i){
 dlg.close()
 const [name,scent,price]=products[i]
 const page=$('#catalog')
 document.body.classList.add('shopping')
 $('#home').hidden=true
 page.hidden=false
 page.classList.add('productPage')
 document.title=name+' – Bougie parfumée | Flamme Astrale'
 const related=all.filter(j=>j!==modelOf(i)).sort((a,b)=>Number(families[b]===families[i])-Number(families[a]===families[i]))
 const palette=[i,...related.slice(0,5)]
 const mood={Boisé:'Une promenade sous les arbres, entre écorce sèche et résine chaude.',Floral:'Un bouquet fraîchement coupé, avec des pétales doux et des notes légères.',Gourmand:'Un souvenir de pâtisserie, à la fois doux et enveloppant.',Fruité:'Des fruits mûrs et une pointe de fraîcheur acidulée.',Frais:'Une impression de grand air aux accents lumineux.'}[families[i]]
 page.innerHTML=`
 <div class="productTop">
 <section class="shots" aria-label="Photos de ${name}">
 ${productPictures(i).map((pic,n)=>`<button class="shot view${n}" onclick="zoomProduct(${i},${n})" aria-label="Agrandir la photo ${n+1} de ${name}">${pic}</button>`).join('')}
 <button class="similar" onclick="jumpProduct('related')">Produits similaires</button></section>
 <div class="purchase">
 <div class="crumb"><a href="./index.html">Accueil</a> / <a href="#collections/bougie-parfumee">Bougies parfumées</a> / ${name}</div>
 <button class="saveProduct ${fav.includes(i)?'liked':''}" aria-label="Favori ${name}" data-favorite="${i}" aria-pressed="${fav.includes(i)}" onclick="toggleFav(${i})"><svg><use href="#heart"/></svg></button>
 <h1>${name}</h1><h2>Bougie parfumée · ${scent}</h2><p>${mood}</p>
 <strong>Flamme Astrale</strong>
 <div class="jump"><button onclick="jumpProduct('description')">Description</button><button onclick="jumpProduct('specs')">Caractéristiques</button><button onclick="jumpProduct('questions')">Questions</button><button onclick="jumpProduct('reviews')">Avis</button></div>
 <div class="unitPrice">${euro(price)}</div>
 <p>Parfum sélectionné · <strong>${scent}</strong></p>
 <div class="swatches">${palette.map(j=>`<a href="${productPath(j)}" aria-label="${products[j][0]}" title="${products[j][1]}" ${j===i?'aria-current="page"':''}>${photo(j,true)}</a>`).join('')}</div>
 ${optionsFor(i).length>1?`<p>Coloris · <strong>${colors[i]}</strong></p>${colorStrip(i,'sheet')}`:''}
 <p class="delivery">${deliveryText()}</p>
 <button class="shipLink" onclick="shipping()">Voir les conditions de livraison</button>
 <div class="order"><select aria-label="Quantité" id="quantity">${Array.from({length:10},(_,k)=>`<option value="${k+1}">Qté · ${k+1}</option>`).join('')}</select>
 <button class="dark" onclick="addToCart(${i},Number(document.getElementById('quantity').value))">Ajouter au panier</button></div>
 <button class="compareScent" onclick="scents()">Comparer les familles de parfums</button>
 <section id="questions"><h2>Une question sur cette bougie ?</h2>
 <details><summary>Quelles notes vais-je retrouver ?</summary>Les notes de cette bougie sont ${scent.toLowerCase()}. Elle appartient à la famille « ${families[i]} ».</details>
 <details><summary>Quelle est la couleur du contenant ?</summary>${colors[i]} · ${materials[i]}.</details>
 <details><summary>Comment choisir une bougie à offrir ?</summary><button class="shipLink" onclick="giftQuiz()">Consulter le Coach cadeaux →</button></details>
 <details><summary>Comment contacter la boutique ?</summary><button class="shipLink" onclick="help()">Aide et contact →</button></details>
 </section></div></div>
 <section id="description"><div><h2>Description</h2><small>Réf. FA-${String(i+1).padStart(3,'0')}</small>
 <p>${name} associe les notes de ${scent.toLowerCase().replace(' & ',' et de ')}. ${mood}</p>
 <p>${materials[i]==='Verre'?'Le verre teinté laisse passer la lumière et colore les reflets autour de la bougie.':'Le contenant opaque dirige la lumière vers le haut et souligne le mouvement de la flamme.'}</p></div>
 <div><details id="specs"><summary>Caractéristiques</summary>Contenant · ${materials[i]}<br>Couleur · ${colors[i]}<br>Famille olfactive · ${families[i]}</details>
 <details><summary>Dimensions et durée de combustion</summary>Ces données restent à confirmer par le fournisseur.</details>
 <details><summary>Livraison</summary><span class="deliveryDetails">${deliveryText()}</span></details></div></section>
 <h2>Complétez votre ambiance</h2><div class="pairings">${related.slice(0,5).map(pairCard).join('')}</div>
 <section class="reviewNote" id="reviews" aria-label="Avis clients"></section>
 <h2>Découvrez aussi</h2><div class="pills relatedPills"><a href="#collections/bougie-parfumee">Toutes les bougies</a><a href="#collections/bougie-vanille">Vanille</a><a href="#collections/bougie-ambre">Ambre</a><a href="#collections/bougie-cadeau">Idées cadeaux</a></div>
 <h2 id="related">Vous aimerez aussi</h2><div id="results">${related.slice(5).map(productCard).join('')}</div>
 <div class="giftPanel"><div><h2>Une bougie à offrir ?</h2><button class="dark" onclick="giftQuiz()">Découvrir le Coach cadeaux →</button></div></div>
 <section class="recent"><div class="recentHead"><h2 id="recentTitle"></h2><button onclick="clearViewed()">Effacer mon historique</button></div><div id="recentCards"></div></section>`
 renderReviews(i)
 $('#reviews').after($('#social'))
 rememberViewed(i)
 window.scrollTo(0,0)
}

const demoVotes=new Map()
function renderReviews(i){
 const root=$('#reviews')
 const [name,scent]=products[i]
 const examples=location.protocol==='file:'||new URLSearchParams(location.search).get('demo')==='1'
 if(!examples){
  root.innerHTML='<div class="reviewEmpty"><h2>Avis clients</h2><p>Aucun avis publié pour cette bougie.</p></div>'
  return
 }
 const reviews=[
  ['Camille D.',5,'Une belle lumière le soir','Sur la console du salon, la flamme se reflète dans le miroir. J’aime beaucoup cette lumière au moment de lire.','Salon',12,0,true],
  ['Sophie L.',4,'Un joli cadeau','J’ai offert cette bougie à ma sœur. Elle a adoré le parfum. J’aurais aimé pouvoir ajouter un petit mot au colis.','Cadeau',5,0],
  ['Élodie R.',5,'Le parfum que je cherchais', 'J’hésitais entre plusieurs senteurs. Les notes de '+scent.toLowerCase().replace(' & ',' et de ')+' vont très bien ensemble.','Bureau',8,1],
  ['Alex M.',5,'Un détail qui change la pièce','La couleur du pot ressort très bien sur mon buffet en bois clair.','Salon',3,0,true],
  ['Inès B.',5,'Une attention pour les fêtes','Je l’ai choisie pour un échange de cadeaux. La personne qui l’a reçue m’a demandé où la retrouver.','Cadeau',2,0],
  ['Lou G.',5,'Une senteur douce','Je retrouve bien les notes annoncées dans la description de la bougie.','Entrée',1,0]
 ]
 const total=reviews.length
 const avg=reviews.reduce((sum,r)=>sum+r[1],0)/total
 const stars=n=>`<span class="ratingStars" role="img" aria-label="${n.toFixed(1)} sur 5" style="--score:${n*20}%">★★★★★</span>`
 root.innerHTML=`<div class="reviewIntro">
 <div class="scoreSummary">
 <h2>Note globale</h2>
 <div class="score"><span>${avg.toFixed(1).replace('.',',')}<small> / 5</small></span>
 <div>${stars(avg)}<p>Sur ${total} avis fictifs</p></div></div>
 <div class="demoNote"><span>Démonstration</span> Aucun avis client publié</div>
 </div>
 <div class="breakdown"><h3>Répartition des notes</h3>
 ${[5,4,3,2,1].map(n=>{
 const count=reviews.filter(r=>r[1]===n).length
 const percent=count*100/total
 return `<div class="scale" aria-label="${count} avis à ${n} étoile${n>1?'s':''}"><span>${n} <span aria-hidden="true">★</span></span><div><i style="width:${percent}%"></i></div><span>${Math.round(percent)} %</span></div>`
 }).join('')}</div>
 </div>
 <div class="reviewHeading"><h3>L’avis de nos clients</h3>
 <button class="readAll" aria-expanded="false" aria-controls="reviewTools reviewCards">Lire tous les avis</button></div>
 <div id="reviewTools" hidden>
 <div class="reviewSort">${['Les plus récents','Les mieux notés','Avec photos'].map((t,j)=>`<button aria-pressed="${!j}">${t}</button>`).join('')}</div>
 <label class="reviewSearch"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" placeholder="Rechercher dans les avis" aria-label="Rechercher dans les avis"></label>
 </div><div class="reviewList" id="reviewCards" aria-live="polite"></div>`
 const sorts=root.querySelectorAll('.reviewSort button'), search=root.querySelector('input'), readAll=root.querySelector('.readAll'),tools=root.querySelector('#reviewTools')
 let order=0
 const expanded=new Set()
 const thumb='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10h4v11H3zM7 10l5-8q3 0 2 4l-1 3h7q2 0 1 4l-2 7H7"/></svg>'
 function draw(){
  const q=normalize(search.value.trim())
  const rows=reviews.map((r,j)=>j).filter(j=>(order!==2||reviews[j][7])&&normalize(reviews[j].slice(0,5).join(' ')).includes(q))
  if(order===1)rows.sort((a,b)=>reviews[b][1]-reviews[a][1])
  root.querySelector('.reviewList').innerHTML=rows.slice(0,tools.hidden?4:total).map(j=>{
   const [author,n,title,text,room,yes,no,pic]=reviews[j],vote=demoVotes.get(i+'-'+j)
   const open=expanded.has(j)
   return `<article class="reviewEntry">
   <div class="cardScore">${stars(n)} ${n}</div>
   <div id="reviewText${j}"><h4 ${open?'':'hidden'}>${title}</h4><p>${text}</p></div>
   <button class="readOne" data-entry="${j}" aria-controls="reviewText${j}" aria-expanded="${open}">${open?'Réduire':'Lire l’avis'}</button>
   <div ${open?'':'hidden'}>
   ${pic?`<button class="reviewPhoto" aria-label="Agrandir la photo de démonstration" onclick="zoomProduct(${i},${j?1:0})">${photo(i,true)}</button>`:''}
   <div class="vote">Cet avis vous a-t-il été utile ? ${[yes,no].map((v,k)=>`<button data-review="${j}" data-vote="${k}" aria-label="${k?'Non':'Oui'}" aria-pressed="${vote===k}">${thumb} ${v+Number(vote===k)}</button>`).join('')}</div></div>
   <div class="reviewSignature"><span>${author}</span><span>Il y a ${j?j+' mois':'2 semaines'}</span></div></article>`
  }).join('')||'<p>Aucun avis ne correspond à votre recherche.</p>'

 }
 root.querySelector('.reviewList').onclick=e=>{
  const entry=e.target.closest('[data-entry]')
  if(entry){
   const id=Number(entry.dataset.entry)
   if(expanded.has(id))expanded.delete(id)
   else expanded.add(id)
   draw()
   root.querySelector(`[data-entry="${id}"]`).focus({preventScroll:true})
   return
  }
  const btn=e.target.closest('[data-review]')
  if(!btn)return
  const key=i+'-'+btn.dataset.review, value=Number(btn.dataset.vote)
  if(demoVotes.get(key)===value)demoVotes.delete(key)
  else demoVotes.set(key,value)
  draw()
  root.querySelector(`[data-review="${btn.dataset.review}"][data-vote="${value}"]`).focus({preventScroll:true})
 }
 sorts.forEach((button,j)=>button.onclick=()=>{
  order=j
  sorts.forEach((el,k)=>el.setAttribute('aria-pressed',j===k))
  draw()
 })
 search.oninput=draw
 readAll.onclick=()=>{
  tools.hidden=!tools.hidden
  readAll.setAttribute('aria-expanded',String(!tools.hidden))
  readAll.textContent=tools.hidden?'Lire tous les avis':'Afficher moins d’avis'
  expanded.clear()
  search.value=''
  sorts[0].click()
 }
 draw()
}

function pairCard(j){
 return `<article><a href="${productPath(j)}">${photo(j)}<strong>${products[j][0]}</strong><br>${euro(products[j][2])}</a>${colorStrip(j,'pair')}</article>`
}
