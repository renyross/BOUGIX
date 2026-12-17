const extraCandles=[
 ['Zeste de soleil','Citronnelle & citron',1890],['Jasmin de minuit','Jasmin & thé blanc',2690],
 ['Figue dorée','Figue & bois blond',2390],['Nuit profonde','Oud & vétiver',2990],
 ['Brume lilas','Lavande & iris',1990],['Jardin sauvage','Eucalyptus & sauge',2290],
 ['Éclat de cannelle','Cannelle & caramel',2190],['Lagon','Monoï & noix de coco',2590],
 ['Écume','Sel marin & lin',2490],['Aube orangée','Fleur d’oranger & néroli',2390],
 ['Café crème','Café & fève tonka',2090],['Baies polaires','Framboise & groseille',2790]]
const catalogPhoto=i=>'background:url(catalogue.jpg) '+((i-5)%4*100/3)+'% '+(Math.floor((i-5)/4)*50)+'% / 402% auto'
const colors=['Ambre','Blanc','Rose','Vert','Rouge','Jaune','Blanc','Orange','Noir','Violet','Vert','Ambre','Blanc','Bleu','Orange','Blanc','Rouge']
const families=['Boisé','Gourmand','Floral','Boisé','Gourmand','Frais','Floral','Fruité','Boisé','Floral','Frais','Gourmand','Floral','Frais','Floral','Gourmand','Fruité']
const materials=colors.map((_,i)=>i===12?'Noix de coco':[1,6,7,8,10,13,15].includes(i)?'Céramique':'Verre')
const baseCount=colors.length
const variantColors=[
 ['Noir','Vert','Rose','Bleu'],['Rose','Orange','Vert','Noir'],
 ['Blanc','Rouge','Ambre','Vert'],['Noir','Ambre','Rouge','Bleu']
]
const modelOf=i=>i<baseCount?i:Math.floor((i-baseCount)/4)
function optionsFor(i){
 const base=modelOf(i)
 return [base,...(variantColors[base]||[]).map((_,k)=>baseCount+base*4+k)]
}
function colorPhoto(i){
 const cell=i-baseCount
 return 'background:url(coloris.jpg) '+(cell%4*100/3)+'% '+(modelOf(i)*100/3)+'% / 402% auto'
}
function colorStrip(i,mode='card'){
 const choices=optionsFor(i)
 if(choices.length===1)return ''
 return `<div class="colorStrip" role="group" aria-label="Coloris">${choices.map(j=>`<button title="${colors[j]}" aria-label="${colors[j]}" aria-pressed="${i===j}" onclick="pickColor(this,${j},'${mode}')">${photo(j,true)}</button>`).join('')}</div>`
}
function pickColor(btn,j,mode){
 if(mode==='sheet'){detail(j);return}
 if(mode==='home'){homeColors[modelOf(j)]=j;render();return}
 const card=btn.closest('article')
 const replacement=document.createElement('template')
 replacement.innerHTML=mode==='pair'?pairCard(j):productCard(j)
 const next=replacement.content.firstElementChild
 card.replaceWith(next)
 next.querySelector('.colorStrip [aria-pressed=true]').focus({preventScroll:true})
}
const facets={'Parfum':families,'Couleur':colors,'Contenant':materials}
const categories=[['Toutes les bougies','parfumee',0],['Vanille','vanille',1],['Ambre','ambre',0],['Gourmandes','gourmande',11],['Monoï','monoi',12],['Citronnelle','citronnelle',5],['Noël','noel',4]]
const homeTitle=document.title
let ids=[],filters={},limit=12
function openCatalog(){
 dlg.close()
 if(location.hash==='#collections/bougie-parfumee')route()
 else location.hash='collections/bougie-parfumee'
}
function leaveCatalog(){
 document.body.classList.remove('shopping')
 $('#catalog').hidden=true
 $('#home').hidden=false
 document.title=homeTitle
 const target=document.getElementById(location.hash.slice(1))
 if(target)target.scrollIntoView()
}
function showCatalog(title){
 dlg.close()
 ids=matches[title]
 filters={}
 limit=12
 const name=title==='bougie parfumée'?'Bougies parfumées':title[0].toUpperCase()+title.slice(1)
 document.title=name+' | Flamme Astrale'
 document.body.classList.add('shopping')
 $('#home').hidden=true
 const page=$('#catalog')
 page.hidden=false
 page.innerHTML=`
 <div class="crumb"><a href="./index.html">Accueil</a> / <a href="#collections/bougie-parfumee">Bougies</a> / ${name}</div>
 <h1>${name}</h1>
 <div class="pills">${categories.map(([label,slug,i])=>{
 const href='#collections/bougie-'+slug
 return `<a href="${href}" ${href===location.hash?'aria-current="page"':''}>${photo(i,true)}${label}</a>`
 }).join('')}</div>
 <div class="tools"></div>
 <div class="sorting"><button id="under" onclick="quickBudget()">Moins de 25 €</button><span id="amount" aria-live="polite"></span>
 <label>Trier par <select id="sortProducts" onchange="drawItems()"><option value="0">Notre sélection</option><option value="1">Prix croissant</option><option value="-1">Prix décroissant</option></select></label></div>
 <div id="results"></div><div id="more"></div>
 <div id="collectionEnd">
 <section class="recent" aria-labelledby="recentTitle">
 <div class="recentHead"><h2 id="recentTitle"></h2><button onclick="clearViewed()">Effacer mon historique</button></div>
 <div id="recentCards"></div></section>
 <section class="discover">
 <p>Pour choisir une <strong>bougie parfumée</strong>, pensez à un lieu dont vous aimez l’odeur. Un sentier bordé de pins, une cuisine où dore une brioche ou un jardin après la pluie donnent de bons indices sur les senteurs à explorer.</p>
 <h2>Comment choisir sa bougie parfumée ?</h2>
 <p>Pour retrouver l’odeur d’une promenade en forêt, explorez les notes de <a href="#collections/bougie-sapin">sapin et de cèdre</a>. Si vous préférez les parfums qui rappellent la pâtisserie, essayez la vanille, la cannelle ou la fève tonka.</p>
 <p>Le contenant joue aussi sur la lumière. Un verre ambré réchauffe les reflets de la flamme, tandis qu’une céramique opaque éclaire surtout par le haut. Sur une table en bois clair, un verre strié dessine de fins rayons autour de la bougie.</p>
 <p>Vous cherchez une <a href="#collections/bougie-cadeau">bougie à offrir</a> ? Pour quelqu’un qui aime les bouquets, découvrez nos <a href="#collections/bougie-rose">bougies roses</a> aux notes de pivoine. Si vous hésitez entre plusieurs senteurs, le <a href="#coach">Coach cadeaux</a> vous aide à choisir selon ses goûts et votre budget.</p>
 </section></div>`
 updateViewed()
 drawItems()
 const active=page.querySelector('[aria-current]')
 if(active)active.parentElement.scrollLeft=Math.max(0,active.offsetLeft-page.clientWidth/2)
 window.scrollTo(0,0)
}
function quickBudget(){
 filters.Prix=filters.Prix===2500?0:2500
 drawItems()
}
function editFilters(key){
 const keys=key?[key]:[...Object.keys(facets),'Prix']
 panel(key||'Tous les filtres',keys.map(k=>{
 const options=k==='Prix'?[2000,2500,3000]:[...new Set(ids.flatMap(optionsFor).map(i=>facets[k][i]))]
 return `<fieldset class="choices"><legend>${k}</legend>${['',...options].map(v=>`<label><input type="radio" name="${k}" value="${v}" ${(filters[k]||'')===v?'checked':''}>${!v?'Sans préférence':k==='Prix'?'Moins de '+v/100+' €':v}</label>`).join('')}</fieldset>`
 }).join('')+'<button class="dark" onclick="applyChoices()">Afficher les résultats</button><button class="clearFilters" onclick="resetChoices()">Réinitialiser les filtres</button>')
}
function applyChoices(){
 for(const el of dlg.querySelectorAll('.choices input:checked'))filters[el.name]=el.name==='Prix'?Number(el.value):el.value
 dlg.close()
 drawItems()
}
function resetChoices(){dlg.close();filters={};drawItems()}
function productCard(i){
 const [name,scent,price]=products[i]
 return `<article><button class="inspect" onclick="detail(${i})">${photo(i)}<small>Flamme Astrale</small><strong>${name}</strong><span>${scent}</span><em>${euro(price)}</em></button>
 <button aria-label="Favori ${name}" aria-pressed="${fav.includes(i)}" class="heart ${fav.includes(i)?'liked':''}" data-favorite="${i}" onclick="toggleFav(${i})"><svg><use href="#heart"/></svg></button>
 <button class="peek" aria-label="Aperçu de ${name}" onclick="previewProduct(${i})"><svg viewBox="0 0 24 24"><path d="M2 12Q12 -2 22 12Q12 26 2 12Z"/><circle cx="12" cy="12" r="3"/></svg></button>
 ${colorStrip(i)}<button class="buy" onclick="addToCart(${i})">Ajouter au panier</button></article>`
}
function drawItems(extend=false){
 if(!extend)limit=12
 const keys=Object.keys(facets)
 const order=Number($('#sortProducts').value)
 const found=ids.map(i=>filters.Couleur?optionsFor(i).find(j=>colors[j]===filters.Couleur):i).filter(i=>i!==undefined&&keys.every(k=>!filters[k]||facets[k][i]===filters[k])&&(!filters.Prix||products[i][2]<filters.Prix))
 if(order)found.sort((a,b)=>order*(products[a][2]-products[b][2]))
 $('.tools').innerHTML=[...keys,'Prix'].map(k=>`<button onclick="editFilters('${k}')" aria-pressed="${!!filters[k]}">${filters[k]?(k==='Prix'?'&lt; '+filters[k]/100+' €':filters[k]):k}　⌄</button>`).join('')+`<button onclick="editFilters()">Tous les filtres　<svg viewBox="0 0 24 24"><path d="M3 7h6m4 0h8M3 17h10m4 0h4"/><circle cx="11" cy="7" r="2"/><circle cx="15" cy="17" r="2"/></svg></button>`+(Object.values(filters).some(Boolean)?'<button onclick="resetChoices()">Effacer ×</button>':'')
 $('#under').setAttribute('aria-pressed',filters.Prix===2500)
 $('#amount').textContent=found.length+' article'+(found.length>1?'s':'')
 $('#results').innerHTML=found.slice(0,limit).map(productCard).join('')||'<button class="empty" onclick="resetChoices()">Aucun résultat. Effacer les filtres →</button>'
 $('#more').innerHTML=found.length>limit?`<p>${limit} articles affichés sur ${found.length}</p><progress value="${limit}" max="${found.length}"></progress><button class="dark" onclick="limit+=12;drawItems(true)">Plus de produits</button>`:''
}

let viewed=[]
try{
 if(!localStorage.astraleOptOut)viewed=JSON.parse(sessionStorage.astraleViewed||'[]').filter(i=>Number.isInteger(i)&&i>=0&&i<baseCount+variantColors.length*4)
}catch{}
function saveViewed(){
 try{
  if(!viewed.length)sessionStorage.removeItem('astraleViewed')
  else if(!localStorage.astraleOptOut)sessionStorage.astraleViewed=JSON.stringify(viewed)
 }catch{}
}
function rememberViewed(i){
 viewed=[i,...viewed.filter(id=>id!==i)].slice(0,8)
 saveViewed()
 updateViewed()
}
function clearViewed(){
 viewed=[]
 saveViewed()
 updateViewed()
}
function updateViewed(){
 const rail=$('#recentCards')
 if(!rail)return
 const hasHistory=viewed.length>0
 $('#recentTitle').textContent=hasHistory?'Derniers articles vus':'Découvrez aussi'
 $('.recentHead button').hidden=!hasHistory
 const suggestions=[...all.filter(i=>!ids.includes(i)),...ids.slice(12),...ids].slice(0,4)
 rail.innerHTML=(hasHistory?viewed:suggestions).map(productCard).join('')
 rail.scrollLeft=0
}
