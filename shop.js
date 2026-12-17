const countries={FR:'France',BE:'Belgique',LU:'Luxembourg'}
let country='FR'
try{if(!localStorage.astraleOptOut&&Object.hasOwn(countries,localStorage.faCountry))country=localStorage.faCountry}catch{}
function deliveryText(){
 return country==='FR'?'Livraison offerte dès 49 € en France métropolitaine.':countries[country]+' · Livraison à confirmer auprès de la boutique.'
}
const products=[
 ['Ambre solaire','Ambre & bois de santal',2490],
 ['Lune de vanille','Vanille & musc blanc',2290],
 ['Rose céleste','Rose & pivoine',2190],
 ['Forêt boréale','Sapin & cèdre',2490],
 ['Rouge de fête','Orange, cannelle & girofle',2790],...extraCandles]
const all=products.map((_,i)=>i), $=s=>document.querySelector(s),dlg=$('dialog')
const homeColors=[0,1,2,3]
variantColors.forEach((palette,i)=>palette.forEach(color=>{
 const [name,scent,price]=products[i]
 products.push([name+' · '+color,scent,price])
 colors.push(color)
 families.push(families[i])
 materials.push(materials[i])
}))
const skus=products.map((_,i)=>i)
let current=0, fav=[], cart={}
try{[fav,cart]=JSON.parse(localStorage.astrale)}catch{}
const euro=n=>(n/100).toFixed(2).replace('.',',')+' €'
const photo=(i,small=false)=>`<span class="photo ${small?'thumb':''}" style="${i>=baseCount?colorPhoto(i):i>=5?catalogPhoto(i):i===4?'background:url(noel.jpg) center/cover':'background-position:'+(i%2*100)+'% '+(i>1?100:0)+'%'}"></span>`
function render(){
 try{if(!localStorage.astraleOptOut)localStorage.astrale=JSON.stringify([fav,cart])}catch{}
 $('#nf').textContent=fav.length||''
 $('#nb').textContent=Object.values(cart).reduce((a,b)=>a+b,0)||''
 $('.grid').innerHTML=homeColors.map(i=>{const [name,scent,price]=products[i];return `<article><button onclick="detail(${i})">${photo(i)}<strong>${name}</strong><p>${scent}</p>${euro(price)}</button><button aria-label="Favori ${name}" aria-pressed="${fav.includes(i)}" class="heart ${fav.includes(i)?'liked':''}" onclick="toggleFav(${i})"><svg><use href="#heart"/></svg></button>${colorStrip(i,'home')}</article>`}).join('')
}
render()
function panel(title,html,confirmation=false){
 dlg.classList.toggle('confirmation',confirmation)
 $('#content').innerHTML='<h2>'+title+'</h2>'+html
 dlg.showModal()
 dlg.scrollTop=0
}
function go(id){dlg.close();if(document.body.classList.contains('shopping')){location.hash=id;return}$('#'+id).scrollIntoView({behavior:'smooth'})}
function toggleFav(i){fav=fav.includes(i)?fav.filter(x=>x!==i):[...fav,i];render()
 document.querySelectorAll(`[data-favorite="${i}"]`).forEach(button=>{
  button.classList.toggle('liked',fav.includes(i))
  button.setAttribute('aria-pressed',fav.includes(i))
 })
}
function previewProduct(i){
 rememberViewed(i)
 const [name,scent,price]=products[i]
 panel(name,photo(i)+'<p>Bougie parfumée · '+scent+'</p>'+euro(price)+`<button class="dark" onclick="addToCart(${i})">Ajouter au panier</button><button class="dark" onclick="toggleFav(${i});previewProduct(${i})">${fav.includes(i)?'Retirer des':'Ajouter aux'} favoris</button><button class="dark" onclick="detail(${i})">Voir la fiche produit →</button>`)
}
function row(i,controls=''){
 const [name,scent,price]=products[i]
 return `<div class="row">${photo(i,true)}<button class="info" onclick="detail(${i})">${name}<br>${scent}<br>${euro(price)}</button>${controls}</div>`
}
const browse='<button class="dark" onclick="go(\'selection\')">Découvrir les bougies</button>'
function list(title,ids,empty='Aucune bougie trouvée.'){panel(title,ids.length?ids.map(i=>row(i)).join(''):empty+browse)}
function favorites(){list('Mes favoris',fav,'Vous n’avez pas encore de favoris.')}
function updateCart(i,n){
 cart[i]=(cart[i]||0)+n
 if(!cart[i])delete cart[i]
 render()
}
function change(i,n){updateCart(i,n);basket()}
function basket(){
 let total=0
 const rows=skus.filter(i=>cart[i]).map(i=>{
 total+=products[i][2]*cart[i]
 return row(i,`<button aria-label="Diminuer" onclick="change(${i},-1)">−</button>${cart[i]}<button aria-label="Augmenter" onclick="change(${i},1)">+</button>`)
 }).join('')
 panel('Mon panier',total?rows+'<hr><p>Sous-total · '+euro(total)+'</p>'+(country!=='FR'?deliveryText():total>=4900?'Livraison offerte':'Encore '+euro(4900-total)+' pour la livraison offerte')+'<p>Les commandes ne sont pas encore ouvertes.</p>'+browse:'Votre panier est vide.'+browse)
}
function account(){panel('Mon espace','<p>Retrouvez votre sélection sur cet appareil.</p><button class="dark" onclick="favorites()">Mes favoris</button><button class="dark" onclick="basket()">Mon panier</button>')}
function shipping(){panel('Livraison','<p>'+deliveryText()+'</p><button class="dark" onclick="help()">Nous contacter</button>')}
function help(){panel('Aide et contact','<p>Une question sur une bougie ou la livraison ?</p><a href="mailto:contact@flammeastrale.fr">contact@flammeastrale.fr</a><button class="dark" onclick="scents()">Choisir un parfum</button>')}
function scents(){panel('Guide des parfums',['Boisés · Santal et cèdre','Gourmands · Vanille et épices','Floraux · Rose et pivoine'].map((s,i)=>`<button class="dark" onclick="list('Parfums ${s.split(' ')[0].toLowerCase()}',[${['0,3','1,4','2'][i]}])">${s}</button>`).join(''))}
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
$('form').onsubmit=e=>{
 e.preventDefault()
 const words=normalize($('input').value).split(/\s+/)
 list('Résultats',all.filter(i=>words.every(w=>normalize('bougie parfumée '+products[i].join(' ')+([3,4,16].includes(i)?' noel':'')).includes(w))))
}
const original=$('.hero .copy').innerHTML
function slide(n){
 current=n
 $('.hero').style.backgroundImage=n?'linear-gradient(#18060099,transparent 45%,#300000bb),url(noel.jpg)':''
 $('.hero .copy').innerHTML=n?$('.winter .copy').innerHTML:original
 document.querySelectorAll('.dots button').forEach((el,i)=>el.classList.toggle('active',i===n))
}
dlg.onclick=e=>{if(e.clientX<dlg.getBoundingClientRect().left&&e.detail)dlg.close()}

const tree={
  "Parfums": [
    "bougie parfumée",
    "bougie citronnelle",
    "bougie vanille",
    "bougie ambre",
    "bougie monoi",
    "bougie gourmande",
    "bougie anti moustique",
    "bougie anti tabac"
  ],
  "Matière & fabrication": [
    "bougie artisanale",
    "bougie naturelle",
    "bougie cire d'abeille",
    "bougie cire de soja",
    "bougie cire végétale",
    "bougie en paraffine",
    "bougie meche en bois"
  ],
  "Formats & décoration": [
    "bougie decoration",
    "bougie led",
    "bougie led flamme vacillante",
    "bougie chauffe plat",
    "bougie chauffe plat led",
    "bougie flottante",
    "grosse bougie",
    "petites bougies",
    "longue bougie",
    "bougie fleur",
    "poudre bougie",
    "bougie originale",
    "bougie de massage",
    "bougie qui crépite"
  ],
  "Couleurs": [
    "bougie blanche",
    "bougie rouge",
    "bougie noire",
    "bougie rose",
    "bougie verte",
    "bougie orange",
    "couleur bougie"
  ],
  "Cadeaux & occasions": [
    "bougie personnalisée",
    "bougie anniversaire",
    "bougie bijoux",
    "coffret bougie",
    "coffret bougie parfumée",
    "bougie cadeau",
    "bougie luxe",
    "bougie noel",
    "calendrier de l'avent bougie",
    "bougie de l avent",
    "bougie mariage",
    "bougie bapteme",
    "bougie deuil",
    "bougie neuvaine",
    "bougie automne",
    "bougie halloween",
    "bougie sapin",
    "bougie fontaine"
  ],
  "Accessoires": [
    "photophore bougie",
    "porte bougie",
    "chandelier bougie",
    "lampe chauffe bougie",
    "bruleur bougie",
    "lanterne bougie",
    "éteignoir bougie"
  ],
  "DIY & fabrication": [
    "kit bougie",
    "cire pour bougie",
    "cire de soja pour bougie",
    "cire bougie vegetale",
    "paraffine bougie",
    "meche bougie",
    "moule bougie",
    "moule pour bougie en silicone",
    "parfum pour bougie",
    "contenant pour bougie",
    "colorant bougie",
    "fondant bougie"
  ],
  "Guides": [
    "fabriquer des bougies",
    "bougie dessin",
    "bougie image",
    "bougie et chandelle",
    "bougie allumée",
    "bougie noire signification",
    "bougie en anglais",
    "bougie en espagnol"
  ]
}
const mega=$('#mega'), groups=Object.keys(tree), nav=$('nav')
const routes=new Map()
const links=groups.map(group=>tree[group].map(title=>{
 const path='#'+(group==='Guides'?'guides':'collections')+'/'+normalize(title).replace(/[^a-z0-9]+/g,'-')
 routes.set(path,title)
 return `<a href="${path}">${title}</a>`
}).join(''))
nav.innerHTML=groups.map((name,i)=>`<button aria-controls="mega" aria-expanded="false" onclick="showGroup(${i})">${name}</button>`).join('')
function closeMenu(){
 mega.hidden=true
 for(const button of nav.children)button.setAttribute('aria-expanded','false')
}
function categoryCards(i){
 if(i!==0)return '<div class="categories words">'+links[i]+'</div>'
 let n=0
 return '<div class="categories tiles">'+links[i].replace(/<a ([^>]+)>/g,(_,href)=>{
  const j=n++
  return `<a class="categoriesItem" ${href}><span class="tilePic" style="--x:${j%4*100/3}%;--y:${j<4?6:79}%"></span>`
 })+'</div>'
}
function showGroup(i,fromNav=true){
 const active=nav.children[i].getAttribute('aria-expanded')==='true'
 if(active&&!fromNav)return
 closeMenu()
 if(active)return
 nav.children[i].setAttribute('aria-expanded','true')
 const tab=i===7?2:i>=5?1:0
 mega.innerHTML=`
 <div class="shelf">Explorer
 <div class="tabs">${['Bougies','Accessoires & DIY','Guides'].map((t,j)=>`<button aria-pressed="${tab===j}" onclick="showGroup(${[0,5,7][j]},false)">${t}</button>`).join('')}</div>
 <button class="pick" onclick="closeMenu();go('selection')">Nos coups de cœur</button>
 <button class="dismiss" aria-label="Fermer le menu" onclick="closeMenu()">×</button></div>
 <div class="explore">
 <div class="rail"><small>Choisir une rubrique</small>
 ${groups.map((g,j)=>`<button data-no="0${j+1}" aria-pressed="${j===i}" onclick="showGroup(${j},false)">${g}</button>`).join('')}</div>
 <div><div class="shelfTitle"><h3>${groups[i]}</h3><button onclick="closeMenu();openCatalog()">Toutes les bougies →</button></div>
 ${categoryCards(i)}</div>
 <div><button class="feature" onclick="closeMenu();go('parfums')"><img src="salon.jpg" alt=""><div><small>Le guide</small><strong>Quel parfum choisir ?</strong><span class="read">Lire le guide</span></div></button>
 <button class="inspire" onclick="closeMenu();go('forest')"><strong>Inspiration</strong>Une soirée au chalet →</button></div></div>`
 mega.hidden=false
 mega.scrollTop=0
}
function mobileMenu(){
 panel('Menu','<div class="categories drawer">'+groups.map((g,i)=>`<details name="family"><summary data-no="0${i+1}">${g}</summary>${categoryCards(i)}</details>`).join('')+'<button class="inspire" onclick="go(\'parfums\')"><strong>Quel parfum choisir ?</strong>Lire le guide →</button></div>')
}
const matches={'bougie parfumée':all,'bougie ambre':[0],'bougie vanille':[1],'bougie gourmande':[1,4],'bougie decoration':all,'bougie blanche':[1],'bougie rouge':[4],'bougie rose':[2],'bougie verte':[3],'couleur bougie':all,'bougie cadeau':all,'bougie noel':[4,3],'bougie sapin':[3]}
const guides=[
 'Pour préparer votre première bougie, choisissez d’abord le contenant. Sélectionnez ensuite une cire adaptée aux bougies en pot et une mèche compatible avec la cire et le diamètre du pot.',
 'Tracez une ellipse pour le haut de la bougie, puis deux traits verticaux pour les côtés. Ajoutez une courbe à la base, une mèche et une flamme en forme de goutte.',
 'Une bougie ambrée diffuse une lumière dorée. Sur cette photo, les rainures du verre dessinent des reflets sur le bois.',
 'Le mot « bougie » désigne aussi bien une bougie en pot qu’un modèle sur pied. En décoration, « chandelle » évoque souvent un modèle long et fin posé dans un chandelier.',
 'Le verre teinté donne sa couleur à la lumière qui traverse le pot. Le verre rouge crée un halo rubis, tandis que le verre transparent laisse apparaître la cire éclairée.',
 'Selon les traditions, une bougie noire peut symboliser le deuil ou la protection. En décoration, elle crée un contraste marqué avec les matières claires.',
 'Bougie se traduit par « candle ». Pour une bougie parfumée, on dit « scented candle ».',
 'Bougie se traduit par « vela ». Une bougie parfumée se dit « vela aromática ».'
]
Object.assign(matches,{'bougie citronnelle':[5],'bougie monoi':[12],'bougie gourmande':[1,4,11,15],'bougie blanche':[1,6,12,15],'bougie verte':[3,10],'bougie noire':[8],'bougie rouge':[4,16],'bougie orange':[7,14],'bougie noel':[4,3,16]})
for(const title of ['bougie blanche','bougie rouge','bougie rose','bougie verte','bougie orange','bougie noire']){
 const color=colors[matches[title][0]]
 matches[title]=skus.filter(i=>colors[i]===color)
}
function route(){
 closeMenu()
 const social=$('#social')
 if($('#catalog').contains(social))$('#homeSocial').after(social)
 const productIndex=skus.find(i=>productPath(i)===location.hash)
 if(productIndex!==undefined){showProduct(productIndex);return}
 $('#catalog').classList.remove('productPage')
 const title=routes.get(location.hash)
 if(matches[title]){showCatalog(title);return}
 if(document.body.classList.contains('shopping'))leaveCatalog()
 if(!title){if(dlg.open)dlg.close();return}
 const i=tree.Guides.indexOf(title)
 if(i<0)list(title,matches[title]||[],'Aucun article disponible dans cette rubrique pour le moment.')
 else panel(title,(i===2?'<img width="100%" src="salon.jpg" alt="Trois bougies allumées sur une table en bois">':'')+'<p>'+guides[i]+'</p>'+browse)
}
window.addEventListener('hashchange',route)
dlg.addEventListener('close',()=>{if(routes.has(location.hash)&&!matches[routes.get(location.hash)])history.replaceState(null,'',location.href.split('#')[0])})
document.addEventListener('click',e=>{
 if(!e.composedPath().includes(mega)&&!nav.contains(e.target))closeMenu()
 if(e.target.closest('.categories a')?.hash===location.hash)route()
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!mega.hidden){nav.querySelector('[aria-expanded=true]').focus();closeMenu()}
})
if(routes.has(location.hash)||location.hash.startsWith('#produit/'))route()

function clubInfo(){
 const subject=encodeURIComponent('Invitation au Cercle Astral')
 const body=encodeURIComponent('Bonjour, je souhaite être prévenu(e) de l’ouverture du Cercle Astral. Merci !')
 panel('Le Cercle Astral',`<p>Le programme de fidélité ouvrira prochainement.</p><p>Pour demander une invitation, envoyez le message préparé dans votre messagerie à contact@flammeastrale.fr.</p><a class="dark" style="display:block;text-align:center;text-decoration:none" href="mailto:contact@flammeastrale.fr?subject=${subject}&body=${body}">Préparer mon e-mail →</a>`)
}
function paymentInfo(){
 panel('Paiement','<p>La boutique prépare son ouverture. Les moyens de paiement présentés sont à confirmer. Aucune commande ne peut être réglée pour le moment.</p>')
}
async function copyShop(){
 const link='https://flammeastrale.fr/'
 try{await navigator.clipboard.writeText(link);panel('Lien copié',link)}
 catch{panel('Lien à copier','<input readonly aria-label="Lien de la boutique" value="'+link+'">');$('#content input').select()}
}
function guideLinks(){return links[groups.indexOf('Guides')]}

const moments=['Noël au coin du feu','Velours rouge','Reflets de sapin','Un coin de lecture','Un cadeau à déballer','Café du matin','Dîner aux chandelles','Fenêtre sur les Alpes','Baies d’hiver']
function scene(i){
 return `<span class="memory" style="--x:${[.1,50,99.9][i%3]}%;--y:${[0,49.8,99.7][Math.floor(i/3)]}%"></span>`
}
$('.mosaic').innerHTML=moments.map((name,i)=>`<button aria-label="${name}" onclick="showMoment(${i})">${scene(i)}</button>`).join('')
function showMoment(i){
 panel(moments[i],scene(i)+`<div class="row"><button aria-label="Photo précédente" onclick="showMoment(${(i+8)%9})">←</button><span>${i+1} / 9</span><button aria-label="Photo suivante" onclick="showMoment(${(i+1)%9})">→</button></div><button class="dark" onclick="detail(${[4,4,3,1,2,0,4,3,1][i]})">Découvrir une bougie assortie</button>`)
}

const news=[...document.querySelectorAll('.newsgrid article')]
function browseNews(){
 panel('Le journal',news.map((item,i)=>`<button class="newsitem" onclick="readNews(${i})">${item.querySelector('.cover').outerHTML}${item.querySelector('strong').textContent}</button>`).join(''))
}
function readNews(i){
 const item=news[i]
 panel(item.querySelector('strong').textContent,item.querySelector('.cover').outerHTML+'<div class="reading">'+item.querySelector('template').innerHTML+'<button onclick="browseNews()">← Tous les articles</button></div>')
}

function giftQuiz(limit){
 if(!limit){
  panel('Le Coach cadeaux','<p>1 / 2 · Quel est votre budget par bougie ?</p>'+[23,25,30].map(n=>`<button class="dark" onclick="giftQuiz(${n*100})">Jusqu’à ${n} €</button>`).join(''))
  return
 }
 const families=[['Florales · rose et pivoine',[2]],['Gourmandes · vanille et épices',[1,4]],['Boisées · ambre et sapin',[0,3]],['Je ne connais pas ses goûts',all]]
 const options=families.map(([label,ids])=>{
  const choices=ids.filter(i=>products[i][2]<=limit)
  if(!choices.length)return ''
  return `<button class="dark" onclick="giftResults([${choices}])">${label}</button>`
 }).join('')
 panel('Le Coach cadeaux',`<p>2 / 2 · Quelles notes lui plaisent ?</p><p>Bougies jusqu’à ${euro(limit)}</p>${options}<br><br><button onclick="giftQuiz()">← Modifier le budget</button>`)
}
function giftResults(ids){
 panel('Votre sélection',ids.map(i=>row(i)).join('')+'<button class="dark" onclick="giftQuiz()">Recommencer</button>')
}

const footerTopics={
 'Crédits et mentions légales':'Flamme Astrale · Maquette de boutique. Les visuels sont générés avec ImageGen. Police Poppins sous licence SIL Open Font License. Les coordonnées de l’éditeur et de l’hébergeur restent à compléter avant ouverture.',
 'CGV Flamme Astrale':'Les commandes sont fermées. Les conditions générales de vente seront disponibles avant l’ouverture.',
 'CGV Business':'Aucune vente professionnelle n’est actuellement proposée.',
 'Politique cookies':'Cette version utilise le stockage local du navigateur pour le panier et les favoris. Elle ne dépose pas de cookies publicitaires. Les réseaux sociaux s’ouvrent sur leurs propres sites.',
 'Classement et référencement des offres':'Les coups de cœur suivent une sélection éditoriale. Le Coach cadeaux filtre les bougies selon votre budget et les senteurs choisies.',
 'CGU Marketplace':'La boutique ne propose pas de place de marché ni de vente par des tiers.',
 'CGU Marketplace Business':'Aucun espace vendeur professionnel n’est ouvert.',
 'Accessibilité':'Le niveau de conformité n’a pas été évalué. Vous pouvez signaler une difficulté à contact@flammeastrale.fr.',
 'Sécurité des produits':'Pour toute question sur un produit, indiquez son nom et votre demande à contact@flammeastrale.fr.'
}
for(const [title,body] of Object.entries(footerTopics)){
 const button=document.createElement('button')
 button.textContent=title
 button.onclick=()=>panel(title,'<p>'+body+'</p>')
 $('.policies').insertBefore(button,$('.policies button[onclick*="copyShop"]'))
}
const settings=document.createElement('button')
settings.textContent='Paramètres cookies'
settings.onclick=()=>panel('Paramètres cookies','<p>Le pays, le panier et les favoris utilisent le stockage local. Les articles consultés sont mémorisés dans cet onglet pour la session. Aucun traceur publicitaire n’est activé.</p><button class="dark" onclick="storageChoice(true)">Conserver ma sélection sur cet appareil</button><button class="dark" onclick="storageChoice(false)">Effacer la sauvegarde et garder ma sélection pour cette visite</button>')
$('.policies').append(settings)
function storageChoice(keep){
 try{
  if(keep){
   localStorage.astrale=JSON.stringify([fav,cart])
   localStorage.removeItem('astraleOptOut')
   localStorage.faCountry=country
   saveViewed()
  }else{
   localStorage.astraleOptOut='1'
   localStorage.removeItem('faCountry')
   sessionStorage.removeItem('astraleViewed')
   localStorage.removeItem('astrale')
  }
  panel('Paramètres cookies',keep?'Sauvegarde activée.':'Sauvegarde supprimée. Le panier et les favoris seront oubliés au rechargement.')
 }catch{panel('Paramètres cookies','Le navigateur bloque le stockage local.')}
}

function toggleAds(){
 const paused=$('.announcements').classList.toggle('paused')
 $('.pauseAds').setAttribute('aria-label',paused?'Reprendre les annonces':'Mettre les annonces en pause')
}

const picker=$('.countryPicker'), localeButton=$('.locale'), choices=$('#countries')
function expandCountries(open){
 choices.hidden=!open
 localeButton.setAttribute('aria-expanded',String(open))
 if(open)choices.querySelector('[aria-pressed=true]').focus({preventScroll:true})
}
function refreshCountry(){
 $('.locale span').textContent=countries[country].toUpperCase()
 $('.locale i').dataset.code=country
 for(const option of choices.querySelectorAll('button'))option.setAttribute('aria-pressed',String(option.dataset.code===country))
 $('.messages span').textContent=country==='FR'?'Livraison offerte dès 49 € d’achat':countries[country]+' · Livraison à confirmer'
 $('.services button span').innerHTML=country==='FR'?'<strong>Livraison offerte</strong>Dès 49 € d’achat':'<strong>Livraison · '+countries[country]+'</strong>À confirmer'
 document.querySelectorAll('.delivery,.deliveryDetails').forEach(el=>el.textContent=deliveryText())
}
for(const [code,name] of Object.entries(countries)){
 const option=document.createElement('button')
 option.dataset.code=code
 option.innerHTML=`<i data-code="${code}"></i>${name}`
 option.onclick=()=>{
  country=code
  try{if(!localStorage.astraleOptOut)localStorage.faCountry=code}catch{}
  refreshCountry()
  expandCountries(false)
  localeButton.focus({preventScroll:true})
 }
 choices.append(option)
}
refreshCountry()
localeButton.onclick=()=>expandCountries(choices.hidden)
document.addEventListener('click',e=>{if(!picker.contains(e.target))expandCountries(false)})
picker.addEventListener('focusout',e=>{if(!picker.contains(e.relatedTarget))expandCountries(false)})
picker.addEventListener('keydown',e=>{
 if(e.key==='Escape'){expandCountries(false);localeButton.focus()}
})
$('.up').onclick=()=>{
 expandCountries(false)
 $('header .logo').focus({preventScroll:true})
 window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}

function addToCart(i,quantity=1){
 updateCart(i,quantity)
 const [name,scent,price]=products[i]
 const count=Object.values(cart).reduce((sum,n)=>sum+n,0)
 const suggestions=all.filter(j=>!optionsFor(j).some(k=>cart[k])).sort((a,b)=>
  Number(families[b]===families[i])-Number(families[a]===families[i])
 ).slice(0,5)
 const extras=suggestions.map(j=>{
  const [label,notes,cost]=products[j]
  return `<div class="extra">
   <button class="extraInfo" onclick="detail(${j})">${photo(j)}
    <span><strong>${label}</strong>${notes}<strong>${euro(cost)}</strong></span>
   </button>
   <button class="bagPlus" aria-label="Ajouter ${label} au panier" onclick="addToCart(${j})">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21H3L5 7H19L20 13M9 10V6a3 3 0 0 1 6 0v4M15 18h7m-3.5-3.5v7"/></svg>
   </button>
  </div>`
 }).join('')
 panel('Ajout au panier',`
 <div class="addedBody">
  <div class="addedNotice" role="status"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-11"/></svg>
  ${quantity===1?'Votre article a été ajouté au panier':quantity+' articles ont été ajoutés au panier'}</div>
  <button class="addedItem" onclick="detail(${i})">${photo(i)}
   <span><strong>Flamme Astrale</strong>${name} – ${scent}<strong>${euro(price*quantity)}</strong>Quantité · ${quantity}</span>
  </button>
  ${extras?'<h3>Pour compléter votre sélection</h3>'+extras:''}
 </div>
 <div class="addedActions"><button onclick="dlg.close()">Continuer mes achats</button><button onclick="basket()">Voir mon panier (${count})</button></div>`,true)
 dlg.querySelector('.close').focus({preventScroll:true})
}
