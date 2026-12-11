'use strict';
const groups=[
 {id:'mug',title:'Enamel mug',label:'Drinkware',lead:'Gordon Sinclair Camper II',sub:'18 oz enamel-coated stainless steel with a silver rim. The quoted option uses a one-color mark.',options:[['sm45','Gordon Sinclair SM45',46950,'1-color imprint'],['mg691','Prime Line MG691',57285,'1-color imprint'],['tm23805','SnugZ orange TM23805',66165,'Spectrum digital; run fee included']]},
 {id:'tee',title:'Ringer tee',label:'Apparel',lead:'Tultex 246',sub:'Contrast neckline and sleeves for the vintage camp look. Quoted with two imprint colors; confirm sizes and color stock.',options:[['tultex','Tultex 246',77760,'2-color imprint'],['mv','MV Sport 26425',107400,'2-color imprint'],['augusta','Augusta 710',110650,'2-color imprint']]},
 {id:'hat',title:'Bucket hat & caps',label:'Headwear',lead:'Port Authority PWSH2',sub:'A garment-washed bucket hat with a stitched brim. Compare with the prior Nike cap or the other quoted styles.',options:[['port','Port Authority PWSH2',104325,'Embroidery included'],['adams','Adams VA101',127075,'Embroidery included'],['legacy','Legacy HTA cap',144625,'Confirm embroidery and setup'],['nike','Nike cap from prior order',206375,'Embroidery included']]},
 {id:'tote',title:'Canvas tote',label:'Bags',lead:'Hit 3019',sub:'Natural 10 oz cotton canvas with contrast handles and a 7 × 7 in print area. The estimate uses one imprint color.',options:[['hit','Hit 3019',38040,'1-color imprint'],['qtees','Q-Tees QTBG',45950,'2-color imprint'],['oad106','OAD106 gusseted',51150,'2-color imprint'],['liberty','Liberty 8868',59235,'1-color imprint'],['oad108','OAD108 jumbo',61875,'2-color imprint']]}
];
const previews={
 sm45:['White sample','18 oz enamel-coated stainless steel with a shiny solid exterior and steel rim.','base',0,0,'https://gordonsinclair.com/collections/pad-print-imprint/products/camper-ii-mug'],
 mg691:['Blue sample','16.9 oz Log Cabin mug with an enamel-finished iron body and stainless steel rim.','a',0,0,'https://www.primeline.com/products/mg691-prime-line-16-9-oz-iron-and-stainless-steel-log-cabin-mug'],
 tm23805:['Orange sample','16 oz Sedona enamel mug with a speckled finish. The quote includes the Spectrum digital run fee.','a',1,0,'https://snugzusa.com/product/tm23805'],
 tultex:['Vintage white / navy look','Classic jersey ringer with contrast neck and sleeve trim. Preview both a warm vintage-white look and a bright white look. Confirm the exact colorway before ordering.','base',1,0,'https://tultex.com/mens/tultex-246-mens-ringer-tee'],
 mv:['Vintage white / forest green','Jackie ringer with a warm vintage-white body, contrasting collar and sleeve binding.','a',0,1,'https://www.mvsport.com/jackie-ringer-tee'],
 augusta:['White / royal blue','A bright-white 50/50 ringer with a contrasting collar and cuffs.','a',1,1,'https://static.augustasportswear.com/marketing/Catalogs/2021/Corporate%20Catalog%202021_compressed.pdf#page=49'],
 port:['White sample','Garment-washed cotton bucket hat with a stitched brim.','base',0,1,'https://www.sanmar.com/p/7677_White'],
 adams:['Khaki sample','Vacationer bucket hat in pigment-dyed, garment-washed cotton twill.','a',2,1],
 legacy:['Navy concept','Heritage Twill cap with a curved visor. Confirm the quoted color and embroidery details.','b',1,1,'https://l2brands.com/products/heritage-twill-adjustable-structured-2026-new-two-tone-snapback-closure-hat-hta'],
 nike:['Black cap concept','Prior-order Nike cap is a price comparator. The exact model and color are unverified; this image only shows the general cap shape.','b',2,1],
 hit:['Natural / navy handles','10 oz cotton canvas with contrast handles and a 7 × 7 in print area.','base',1,1,'https://www.hitpromo.net/product/show/3019/natural-10-oz-cotton-canvas-tote-bag'],
 qtees:['Natural / matching handles','QTBG is a lightweight 12 L cotton tote with matching handles. Compare its simpler profile with the heavier Hit canvas.','b',0,0,'https://www.ssactivewear.com/p/q_tees/qtbg'],
 oad106:['Black gusseted tote','A 15 × 16 × 3 in tote with a gusset for extra room.','b',1,0,'https://www.libertybags.net/media/wysiwyg/infortis/downloadable-documents/Liberty-Bags-Catalog-2024.pdf#page=27'],
 liberty:['Natural / red handles','Marianne 10 oz canvas tote with contrast handles and a 3 in gusset.','b',2,0,'https://www.libertybags.net/8868-marianne-cotton-canvas-tote.html'],
 oad108:['Black jumbo tote','A wider 20 × 15 × 5 in canvas tote with a deep gusset.','b',0,1,'https://www.libertybags.net/media/wysiwyg/infortis/downloadable-documents/Liberty-Bags-Catalog-2024.pdf#page=27']
};
const compact={
 sm45:'Gordon Sinclair',mg691:'Prime Line',tm23805:'SnugZ Sedona',
 tultex:'Tultex 246',mv:'MV Sport',augusta:'Augusta',
 port:'Port Authority',adams:'Adams',legacy:'Legacy',nike:'Nike',
 hit:'Hit 3019',qtees:'Q-Tees QTBG',oad106:'OAD106',liberty:'Liberty 8868',oad108:'OAD108'
};
const viewed=Object.fromEntries(groups.map(g=>[g.id,g.options[0][0]]));
let tultexTone='cream';
const packages=[
 {name:'Low',summary:'The essentials, plus a Camp keepsake',extras:['stickers'],pick:{tee:'tultex',tote:'hit'}},
 {name:'Medium',summary:'Add a hat and an enamel pin',extras:['stickers','pin'],pick:{tee:'tultex',tote:'hit',hat:'port'}},
 {name:'High',summary:'The full kit with all active goodies',extras:['keychains','stickers','patches','pin'],pick:{tee:'tultex',tote:'hit',hat:'port',mug:'sm45'}}
];
const sourcing=[
 {name:'Hotel keychains',id:'keychains',options:[
  {name:'Woven patch',kind:'woven',photo:'https://alchemymerch.com/cdn/shop/files/Alchemy_PatchMotelKeychain.Alchemy.Woven.jpg?v=1755815693&width=1000',link:'https://alchemymerch.com/products/patch-motel-keychains?variant=47177847832808',unit:280,spec:'Soft woven fabric · 3.5 × 1.76 in',note:'Supports two-sided artwork.'},
  {name:'Foil embossed',kind:'foil',photo:'https://alchemymerch.com/cdn/shop/files/motel-keychains-stampedembossed-825024.jpg?v=1741415098&width=1000',link:'https://alchemymerch.com/products/motel-keychains-stamped-embossed',unit:265,spec:'Recycled ABS plastic · 3.5 × 1.77 in',note:'Price shown for one side with silver hardware.'},
  {name:'Full-color UV print',kind:'uv',photo:'https://img-va.myshopline.com/image/store/1625046798823/1700207530262-3.jpeg?h=1000&w=1000',link:'https://ninjapromos.com/products/custom-vintage-keychain?sku=18055343889904115540503565',displayed:17200,spec:'ABS plastic and metal ring · 45 × 90 mm',note:'The listing shows this price without a verified pack size or print configuration. Confirm the 100-piece price.'}
 ]},
 {name:'Sticker sheet',id:'stickers',plannedQty:100,stickerVendors:[
  {name:'StickerApp',link:'https://stickerapp.com/stickers/sticker-sheets',photo:'https://stickerapp.com/media/2000x1600/8b14d0290a/3-sheets2-sheet-sweyda-crativepain-oto_le_voyou-social-4-5-2000x1600.png',spec:'Custom sheets with several peel-off designs. Confirm glossy vinyl and exact dimensions.'},
  {name:'Jukebox Print',link:'https://www.jukeboxprint.com/sticker-sheets',photo:'https://storage.jukeboxprint.com/images/9264299-illustrated-custom-sticker-sheets.jpg',spec:'Gloss vinyl is listed. Confirm the exact size and price at 100 sheets.'}
 ]},
 {name:'Enamel pin',id:'pin',vendor:'Wizard Pins',unit:329,qty:100,spec:'1.25 in soft enamel · PVC backing',image:'assets/enamel-pin-concept.png',alt:'Camp NCD 2027 enamel pin concept: a postage-stamp design with mountain peaks and red rock formations.'},
 {name:'Iron-on patch',id:'patches',patchEstimate:26936,pillars:['Gets It Done','Helpful Spirit','Solutions Driven','Relentlessly Positive','Growth Obsessed']}
];
const extraNames=ids=>ids.map(id=>sourcing.find(x=>x.id===id).name);
const pin=sourcing.find(x=>x.id==='pin');
const pinEstimate=p=>p?.extras.includes('pin')?pin.unit*pin.qty:0;
const voteKey='camp-swag-package-vote-v1';
let votes={};
try{const data=JSON.parse(localStorage.getItem(voteKey)||'{}');for(const {name} of packages){const n=data?.[name];if(Number.isInteger(n)&&n>=0&&n<=999)votes[name]=n;}}catch{}
const tierFor=state=>packages.find(p=>groups.every(g=>Boolean(option(g,state[g.id]))===Boolean(p.pick[g.id])));
const el=id=>document.getElementById(id);
const currency=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
const money=n=>currency.format(n/100);
const option=(group,id)=>group.options.find(v=>v[0]===id);
const total=state=>groups.reduce((sum,g)=>sum+(option(g,state[g.id])?.[2]||0),0);
let picks={};let logo='';
try{picks=JSON.parse(localStorage.getItem('camp-swag-picks-v1')||'{}')||{}}catch{}
if(typeof picks!=='object'||Array.isArray(picks))picks={};
for(const g of groups)if(!option(g,picks[g.id]))delete picks[g.id];
el('cards').innerHTML=groups.map(g=>`<article class="card" id="card-${g.id}"><div class="photo ${g.id}"><div class="product" role="img" id="photo-${g.id}"></div><span class="photo-tag">${g.label} · Mockup</span><span class="mark" hidden>ARTWORK<br>PLACEHOLDER</span></div><div class="card-body"><h3>${g.title}</h3><div class="style-label">Choose a style</div><div class="style-switch" role="group" aria-label="${g.title} styles">${g.options.map(v=>`<button type="button" data-view-group="${g.id}" data-view-item="${v[0]}" aria-pressed="false">${compact[v[0]]}</button>`).join('')}</div>${g.id==='tee'?`<div class="tone-switch" id="tone-switch" role="group" aria-label="Tultex body color"><button type="button" data-tone="cream" aria-pressed="true"><span class="swatch cream"></span>Vintage white</button><button type="button" data-tone="white" aria-pressed="false"><span class="swatch white"></span>Bright white</button></div>`:''}<div class="product-details" aria-live="polite" aria-atomic="true"><strong id="model-${g.id}"></strong><span class="sample-color" id="color-${g.id}"></span><p id="brief-${g.id}"></p><div class="price" id="price-${g.id}"></div><div class="price-sub" id="imprint-${g.id}"></div></div><button class="button card-pick" type="button" data-group="${g.id}" data-item="${g.options[0][0]}" aria-pressed="false">Shortlist this style</button><a class="reference" id="reference-${g.id}" target="_blank" rel="noopener noreferrer" hidden>Manufacturer reference</a></div></article>`).join('');
function updatePreview(g){
 const key=viewed[g.id], selected=option(g,key);
 const [color,brief,sheet,col,row,ref]=previews[key];
 const white=key==='tultex'&&tultexTone==='white';
 const shownColor=white?'Bright white / navy':color;
 const image=el('photo-'+g.id);
 image.dataset.sheet=white?'a':sheet;
 image.style.setProperty('--img-x',(white?100:sheet==='base'?col*100:col*50)+'%');
 image.style.setProperty('--img-y',(white?0:row*100)+'%');
 image.setAttribute('aria-label','Illustrative mockup: '+selected[1]+', '+shownColor);
 el('model-'+g.id).textContent=selected[1];
 el('color-'+g.id).textContent=shownColor;
 el('brief-'+g.id).textContent=brief;
 el('price-'+g.id).textContent=money(selected[2]);
 el('imprint-'+g.id).textContent='65 units · '+selected[3]+' · quoted setup';
 const card=el('card-'+g.id);
 card.querySelector('[data-item]').dataset.item=key;
 for(const b of card.querySelectorAll('[data-view-item]'))b.setAttribute('aria-pressed',String(b.dataset.viewItem===key));
 const link=el('reference-'+g.id);
 link.hidden=!ref;
 if(ref)link.href=ref;else link.removeAttribute('href');
 if(g.id==='tee'){
  el('tone-switch').hidden=key!=='tultex';
  for(const b of el('tone-switch').querySelectorAll('[data-tone]'))b.setAttribute('aria-pressed',String(b.dataset.tone===tultexTone));
 }
}
for(const g of groups)updatePreview(g);
const gearNames={tee:'Ringer tee',hat:'Hat',tote:'Canvas tote',mug:'Enamel mug'};
const gearList=(ids,p)=>ids.filter(id=>p.pick[id]).map(id=>`<li>${gearNames[id]}</li>`).join('');
const goodieList=p=>p.extras.map(id=>`<li><a href="#source-${id}">${extraNames([id])[0]}</a></li>`).join('');
const pendingCost=p=>p.name==='High'?'Sticker sheet, keychain and patch costs not included.':'Sticker sheet cost not included.';
const voteControls=name=>`<div class="vote-row package-vote" role="group" aria-label="${name} package tally"><strong>Votes</strong><div><button class="button" type="button" data-vote="${name}" data-delta="-1" aria-label="Remove one vote for ${name}">−</button><output id="votes-${name}" aria-label="Votes for ${name}">0</output><button class="button" type="button" data-vote="${name}" data-delta="1" aria-label="Add one vote for ${name}">+</button></div></div>`;
el('bundles').innerHTML=packages.map((p,i)=>{
 const base=total(p.pick),pinCost=pinEstimate(p),known=base+pinCost;
 return `<article class="bundle"><h3>${p.name}</h3><div class="tier-sub">${p.summary}</div><div class="package-contents"><h4>Wear</h4><ul>${gearList(['tee','hat'],p)}</ul><h4>Accessories</h4><ul>${gearList(['tote','mug'],p)}${goodieList(p)}</ul>${p.name==='High'?'<p class="package-note">Notebook on hold. Five-pillar set is a patch option, not a confirmed cost.</p>':''}</div><div class="package-price"><div class="price">${money(known)}</div><div class="price-sub">Known subtotal</div><p class="cost-detail">65 gear sets: ${money(base)}${pinCost?' · 100 pins: '+money(pinCost):''}. ${pendingCost(p)}</p></div><button class="button package-load" data-bundle="${i}" type="button">Load ${p.name} into shortlist</button>${voteControls(p.name)}</article>`;
}).join('');
function paintVotes(){
 for(const {name} of packages)el('votes-'+name).textContent=votes[name]||0;
 for(const b of document.querySelectorAll('[data-vote]'))if(b.dataset.delta==='-1')b.disabled=!(votes[b.dataset.vote]>0);
 el('copy-votes').disabled=!packages.some(({name})=>votes[name]);
 try{localStorage.setItem(voteKey,JSON.stringify(votes))}catch{}
}
el('bundles').addEventListener('click',e=>{
 const b=e.target.closest('[data-vote]');
 if(b&&packages.some(p=>p.name===b.dataset.vote)){
  const name=b.dataset.vote;
  votes[name]=Math.max(0,Math.min(999,(votes[name]||0)+Number(b.dataset.delta)));
  el('vote-status').textContent=name+' package: '+votes[name]+(votes[name]===1?' vote.':' votes.');
  paintVotes();
  return;
 }
 const load=e.target.closest('[data-bundle]');
 if(!load)return;
 const p=packages[Number(load.dataset.bundle)];
 picks={...p.pick};paint(p.name+' loaded.');el('shortlist').scrollIntoView();el('sel-mug').focus({preventScroll:true});
});
el('copy-votes').addEventListener('click',async()=>{
 const memo=['Camp NCD package vote',...packages.map(({name})=>name+': '+(votes[name]||0))].join('\n');
 try{await navigator.clipboard.writeText(memo);el('vote-status').textContent='Package votes copied.';}catch{const field=document.createElement('textarea');field.value=memo;field.setAttribute('aria-label','Package vote tally text');el('vote-status').replaceChildren('Copy this tally:',field);field.focus();field.select();}
});
paintVotes();
function keychainCard(item){
 const keyArt=o=>`<figure class="key-art ${o.kind}"><div class="key-finish-fallback" role="img" aria-label="Illustrative mockup of the ${o.name} finish"></div><img class="key-vendor-photo" data-key-photo src="${o.photo.replaceAll('&','&amp;')}" loading="eager" decoding="async" referrerpolicy="no-referrer" alt="${o.kind==='uv'?'Ninja Promos':'Alchemy Merch'} product photo for ${o.name}" hidden><figcaption>Illustrative mockup</figcaption></figure>`;
 return `<article class="source-card keychain-card" id="source-${item.id}"><div class="source-body"><h3>${item.name}</h3><p>See the fabric weave, metallic stamp, and flat full-color print. Vendor photos show sample artwork, not Camp NCD proofs.</p><div class="key-compare">${item.options.map(o=>`<div>${keyArt(o)}<h4>${o.name}</h4><p><strong>${o.kind==='uv'?'Ninja Promos':'Alchemy Merch'}</strong></p><p>${o.spec}</p>${o.unit?`<p><strong>${money(o.unit*100)}</strong> / 100<br>${money(o.unit)} each</p>`:`<p><strong>${money(o.displayed)}</strong> displayed<br>100-piece price unverified</p>`}<p class="source-small">${o.note}</p><a class="source-link" href="${o.link}" target="_blank" rel="noopener noreferrer">Vendor photos &amp; details</a></div>`).join('')}</div><p class="source-small key-foot">Alchemy Merch lists U.S. shipping as included. No keychain option or quantity is selected.</p></div></article>`;
}
function stickerCard(item){
 return `<article class="source-card sticker-card" id="source-${item.id}"><div class="source-body"><h3>Sticker sheets</h3><p><strong>${item.plannedQty} sheets planned.</strong> Glossy vinyl preferred. Compare 5 × 7 in and half-letter (5.5 × 8.5 in); pricing pending.</p><div class="sticker-compare">${item.stickerVendors.map(o=>`<div><figure class="key-art sticker-art"><div class="key-finish-fallback sticker-fallback" role="img" aria-label="Sticker sheet layout illustration"><span>✦</span><span>◈</span><span>☀</span><span>●</span></div><img class="key-vendor-photo" data-key-photo src="${o.photo}" loading="eager" decoding="async" referrerpolicy="no-referrer" alt="${o.name} example of custom sticker sheets" hidden><figcaption>Illustrative layout</figcaption></figure><h4>${o.name}</h4><p>${o.spec}</p><a class="source-link" href="${o.link}" target="_blank" rel="noopener noreferrer">Vendor photos &amp; options</a></div>`).join('')}</div><p class="source-small key-foot">Compare both quotes at the same dimensions, material, finish, and sheet count.</p></div></article>`;
}
function sourcingCard(item){
 if(item.options)return keychainCard(item);
 if(item.stickerVendors)return stickerCard(item);
 if(item.patchEstimate)return `<article class="source-card patch-card" id="source-patches"><button class="source-preview patch-quote-preview" type="button" data-preview-patch aria-label="Enlarge the iron-on patch mockup and pricing screenshot"><span>View patch estimate</span></button><div class="source-body"><h3>Iron-on patch</h3><p>Smile mark patch · 2.72 × 1.04 in</p><p><strong>${money(item.patchEstimate)}</strong> for 70 pieces</p><p class="source-small">About $3.85 each. The screenshot says proof and shipping are included.</p><span>Separate estimate</span><p class="source-small key-foot">The next tier shows $2.96 each at 100–199 pieces (~$296 for 100). Quantity not selected.</p><details class="pillar-option" open><summary>High option: five-pillar set</summary><p><strong>65 sets × 5 designs = 325 patches</strong>, with 65 of each design.</p><ul>${item.pillars.map(p=>`<li>${p}</li>`).join('')}</ul><p class="source-small">Rough planning figure: <strong>about $1,251</strong> if all five designs price like the sample at about $3.85 each. Ask for a five-design quote. The calculator refers to discounts per design; don’t assume the combined 325 quantity earns the bulk rate.</p></details></div></article>`;
 const preview=item.image?`<button class="source-preview source-image" type="button" data-preview-pin aria-label="Enlarge the enamel pin design mockup"><img src="${item.image}" width="478" height="500" alt="${item.alt}"><span>View design</span></button>`:'<div class="source-preview" aria-hidden="true">Photo coming soon</div>';
 const vendor=item.vendor?`Preferred vendor: <strong>${item.vendor}</strong>`:'Sourcing in progress';
 const estimate=item.qty?`<p class="pin-spec">${item.spec}</p><p><strong>${money(item.unit*item.qty)}</strong> · ${item.qty} × ${money(item.unit)}</p><span>Separate estimate</span>`:'<span>Quote pending</span>';
 return `<article class="source-card" id="source-${item.id}">${preview}<div class="source-body"><h3>${item.name}</h3><p>${vendor}</p>${estimate}</div></article>`;
}
el('source-items').innerHTML=sourcing.map(sourcingCard).join('');
for(const photo of document.querySelectorAll('[data-key-photo]')){
 const figure=photo.closest('figure');
 const show=()=>{photo.hidden=false;figure.classList.add('vendor-loaded');figure.querySelector('figcaption').textContent='Vendor example';};
 const fallback=()=>{photo.hidden=true;figure.classList.remove('vendor-loaded');figure.querySelector('figcaption').textContent=figure.classList.contains('sticker-art')?'Illustrative layout':'Illustrative mockup';};
 photo.addEventListener('load',show);
 photo.addEventListener('error',fallback);
 if(photo.complete){if(photo.naturalWidth)show();else fallback();}
}
el('source-items').addEventListener('click',e=>{
 if(e.target.closest('[data-preview-pin]'))el('pin-preview').showModal();
 else if(e.target.closest('[data-preview-patch]'))el('patch-preview').showModal();
});
el('close-pin-preview').addEventListener('click',()=>el('pin-preview').close());
el('close-patch-preview').addEventListener('click',()=>el('patch-preview').close());
el('selected').innerHTML=groups.map(g=>`<div><label for="sel-${g.id}">${g.title}</label><select id="sel-${g.id}"><option value="">None</option>${g.options.map(v=>`<option value="${v[0]}">${v[1]} · ${money(v[2])}</option>`).join('')}</select></div>`).join('');
function paint(message){
 const n=groups.filter(g=>option(g,picks[g.id])).length;
 const sum=total(picks);
 el('count').textContent=n;el('total').textContent=money(sum);
 const tier=tierFor(picks), extras=tier?.extras||[], pinCost=pinEstimate(tier);
 el('tierName').textContent=n?(tier?.name||'Custom')+' shortlist':'';
 el('extraSummary').textContent=tier?'Included Camp goodies: '+extraNames(extras).join(', ')+'. Known package subtotal: '+money(sum+pinCost)+'. '+pendingCost(tier):'';
 el('per').textContent=n?`${money(sum/65)} per person at 65 sets`:'Quoted setup included.';
 el('copy').disabled=el('clear').disabled=!n;
 el('copyStatus').textContent='';
 for(const g of groups)el('sel-'+g.id).value=picks[g.id]||'';
 for(const b of document.querySelectorAll('[data-item]')){
  const active=picks[b.dataset.group]===b.dataset.item;
  b.setAttribute('aria-pressed',String(active));b.textContent=active?'Shortlisted · Remove':'Shortlist this style';
 }
 try{localStorage.setItem('camp-swag-picks-v1',JSON.stringify(picks))}catch{}
 if(message)el('announce').textContent=message+' Total '+money(sum)+'.';
}
function choose(group,id){if(id)picks[group]=id;else delete picks[group];paint('Shortlist updated.');}
el('cards').addEventListener('click',e=>{
 const tone=e.target.closest('[data-tone]');
 if(tone){tultexTone=tone.dataset.tone;updatePreview(groups.find(g=>g.id==='tee'));return;}
 const view=e.target.closest('[data-view-item]');
 if(view){
  const g=groups.find(g=>g.id===view.dataset.viewGroup);
  viewed[g.id]=view.dataset.viewItem;
  updatePreview(g);paint();return;
 }
 const b=e.target.closest('[data-item]');
 if(b)choose(b.dataset.group,picks[b.dataset.group]===b.dataset.item?'':b.dataset.item);
});
for(const g of groups)el('sel-'+g.id).addEventListener('change',e=>choose(g.id,e.target.value));
el('clear').addEventListener('click',()=>{picks={};paint('Shortlist cleared.');el('sel-mug').focus();});
el('copy').addEventListener('click',async()=>{
 const lines=groups.map(g=>option(g,picks[g.id])).filter(Boolean).map(v=>v[1]+': '+money(v[2]));
 const tier=tierFor(picks),pinCost=pinEstimate(tier), extras=extraNames(tier?.extras||[]);
 const memo=['Camp NCD '+(tier?.name||'custom')+' shortlist · 65 core sets',...lines,'Core quote subtotal: '+money(total(picks))+'.',...(tier?['Included Camp goodies: '+extras.join(', ')+'.','Known package subtotal: '+money(total(picks)+pinCost)+'. '+pendingCost(tier)]:[]),'Excludes applicable freight, tax and surcharges.'].join('\n');
 try{await navigator.clipboard.writeText(memo);el('copyStatus').textContent='Shortlist copied.';}catch{const field=document.createElement('textarea');field.value=memo;field.setAttribute('aria-label','Shortlist text');el('copyStatus').replaceChildren('Copy this shortlist:',field);field.focus();field.select();}
});
function art(){
 for(const mark of document.querySelectorAll('.mark')){
  mark.hidden=!el('showArt').checked;
  if(logo){const img=document.createElement('img');img.src=logo;img.alt='Your dummy logo';mark.replaceChildren(img);}else{mark.replaceChildren('ARTWORK',document.createElement('br'),'PLACEHOLDER');}
 }
 el('unload').hidden=!logo;
}
el('showArt').addEventListener('change',art);
el('upload').addEventListener('change',e=>{
 const file=e.target.files[0];if(!file)return;
 if(!['image/png','image/jpeg','image/webp','image/svg+xml'].includes(file.type)||file.size>5*1024*1024){el('artStatus').textContent='Choose a PNG, JPG, WebP, or SVG under 5 MB.';e.target.value='';return;}
 if(logo)URL.revokeObjectURL(logo);logo=URL.createObjectURL(file);el('showArt').checked=true;art();el('artStatus').textContent='Dummy logo shown here only. No upload or sharing.';
});
el('unload').addEventListener('click',()=>{if(logo)URL.revokeObjectURL(logo);logo='';el('upload').value='';el('artStatus').textContent='Your logo stays in this browser tab.';art();});
paint();art();

// The two audiences keep separate votes and content, so Camp decisions never count as representative choices.
const showroomTabs={camp:el('tab-camp'),reps:el('tab-reps')};
const showroomPanels={camp:el('camp-panel'),reps:el('reps-panel')};
function showShowroom(which,focus=false){
 for(const key of ['camp','reps']){
  const active=key===which;
  showroomTabs[key].setAttribute('aria-selected',String(active));
  showroomTabs[key].tabIndex=active?0:-1;
  showroomPanels[key].hidden=!active;
 }
 el('header-shortlist').hidden=which!=='camp';
 if(focus)showroomTabs[which].focus();
}
for(const key of ['camp','reps'])showroomTabs[key].addEventListener('click',()=>showShowroom(key));
el('showroom-tabs').addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 e.preventDefault();
 const current=showroomTabs.reps.getAttribute('aria-selected')==='true'?'reps':'camp';
 const next=e.key==='Home'?'camp':e.key==='End'?'reps':current==='camp'?'reps':'camp';
 showShowroom(next,true);
});
const repsPackages=[
 {name:'Everyday',items:['YETI tumbler','Personal note from CEO'],why:'A useful daily companion with a direct message of appreciation.',cost:'Not quoted',costNote:'Tumbler, decoration, and delivery still need quotes.'},
 {name:'Comfort',items:['NCD team jersey','Personal note from CEO'],why:'A distinct team piece they can enjoy on shift or off.',cost:'Not quoted',costNote:'Jersey, decoration, and delivery still need quotes.'},
 {name:'Full appreciation',items:['NCD team jersey','YETI tumbler','NCD enamel pin','Food gift: SnackMagic or $50 meal gift card','Personal note from CEO'],why:'The box concept, with the food gift to be priced into the final budget.',cost:'$3,000 gift cards',costNote:'60 × $50 cards only. The jersey, tumbler, enamel pin, box, packing, and fulfillment are additional.'}
];
const repsVoteKey='representatives-swag-package-vote-v2';
let repsVotes={};
try{
 const saved=localStorage.getItem(repsVoteKey);
 const data=JSON.parse(saved??localStorage.getItem('representatives-swag-package-vote-v1')??'{}');
 for(const {name} of repsPackages){
  if(saved===null&&name==='Full appreciation')continue;
  if(Number.isInteger(data?.[name])&&data[name]>=0&&data[name]<=999)repsVotes[name]=data[name];
 }
}catch{}
el('reps-bundles').innerHTML=repsPackages.map(p=>`<article class="reps-tier"><span class="reps-tier-label">Representatives kit concept</span><h3>${p.name}</h3><p>${p.why}</p><ul>${p.items.map(item=>`<li>${item}</li>`).join('')}</ul><div class="reps-target"><strong>${p.cost}</strong><span>${p.costNote}</span></div><p class="reps-quote">Full per-person and 60-person kit totals are pending vendor quotes.</p><div class="vote-row package-vote" role="group" aria-label="${p.name} representatives package tally"><strong>Votes</strong><div><button class="button" type="button" data-reps-vote="${p.name}" data-delta="-1" aria-label="Remove one vote for ${p.name}">−</button><output id="reps-votes-${p.name.replaceAll(' ','-')}" aria-label="Votes for ${p.name}">0</output><button class="button" type="button" data-reps-vote="${p.name}" data-delta="1" aria-label="Add one vote for ${p.name}">+</button></div></div></article>`).join('');
function paintRepsVotes(){
 for(const {name} of repsPackages)el('reps-votes-'+name.replaceAll(' ','-')).textContent=repsVotes[name]||0;
 for(const b of document.querySelectorAll('[data-reps-vote]'))if(b.dataset.delta==='-1')b.disabled=!(repsVotes[b.dataset.repsVote]>0);
 el('copy-reps-votes').disabled=!repsPackages.some(({name})=>repsVotes[name]);
 try{localStorage.setItem(repsVoteKey,JSON.stringify(repsVotes))}catch{}
}
el('reps-bundles').addEventListener('click',e=>{
 const b=e.target.closest('[data-reps-vote]');if(!b)return;
 const name=b.dataset.repsVote;if(!repsPackages.some(p=>p.name===name))return;
 repsVotes[name]=Math.max(0,Math.min(999,(repsVotes[name]||0)+Number(b.dataset.delta)));
 el('reps-vote-status').textContent=name+': '+repsVotes[name]+(repsVotes[name]===1?' vote.':' votes.');
 paintRepsVotes();
});
el('copy-reps-votes').addEventListener('click',async()=>{
 const memo=['Representatives Swag package vote',...repsPackages.map(({name})=>name+': '+(repsVotes[name]||0)),'Concepts only; representatives pricing pending.'].join('\n');
 try{await navigator.clipboard.writeText(memo);el('reps-vote-status').textContent='Representatives votes copied.';}catch{const field=document.createElement('textarea');field.value=memo;field.setAttribute('aria-label','Representatives package vote tally');el('reps-vote-status').replaceChildren('Copy this tally:',field);field.focus();field.select();}
});
paintRepsVotes();
if(location.hash.startsWith('#reps-'))showShowroom('reps');
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#reps-'))showShowroom('reps');else if(['#catalog','#packages','#shortlist','#source-items'].includes(location.hash))showShowroom('camp')});

const slogans=[
 'The heart of NCD. The voice behind the smile.',
 'The voices of NCD.',
 'The voices behind NCD’s five-star service.',
 'The heart on the other end of the line.'
];
const sloganVoteKey='representatives-slogan-vote-v3';
let sloganVotes={};
try{
 const saved=localStorage.getItem(sloganVoteKey);
 const previous=localStorage.getItem('representatives-slogan-vote-v2');
 const data=JSON.parse(saved??previous??localStorage.getItem('representatives-slogan-vote-v1')??'{}');
 for(let i=0;i<slogans.length;i++){
  if(saved===null&&(i===2||(previous===null&&i===1)))continue;
  const n=data?.[i];if(Number.isInteger(n)&&n>=0&&n<=999)sloganVotes[i]=n;
 }
}catch{}
el('slogan-options').innerHTML=slogans.map((line,i)=>`<article class="slogan-card"><span class="slogan-label">Option ${i+1}</span><h3>${line}</h3><div class="vote-row" role="group" aria-label="Vote tally for option ${i+1}"><strong>Votes</strong><div><button class="button" type="button" data-slogan-vote="${i}" data-delta="-1" aria-label="Remove one vote for option ${i+1}">−</button><output id="slogan-votes-${i}" aria-label="Votes for option ${i+1}">0</output><button class="button" type="button" data-slogan-vote="${i}" data-delta="1" aria-label="Add one vote for option ${i+1}">+</button></div></div></article>`).join('');
function paintSloganVotes(){
 for(let i=0;i<slogans.length;i++)el('slogan-votes-'+i).textContent=sloganVotes[i]||0;
 for(const b of document.querySelectorAll('[data-slogan-vote]'))if(b.dataset.delta==='-1')b.disabled=!(sloganVotes[b.dataset.sloganVote]>0);
 el('copy-slogan-votes').disabled=!slogans.some((_,i)=>sloganVotes[i]);
 try{localStorage.setItem(sloganVoteKey,JSON.stringify(sloganVotes))}catch{}
}
el('slogan-options').addEventListener('click',e=>{
 const b=e.target.closest('[data-slogan-vote]');if(!b)return;
 const i=Number(b.dataset.sloganVote);if(!Number.isInteger(i)||i<0||i>=slogans.length)return;
 sloganVotes[i]=Math.max(0,Math.min(999,(sloganVotes[i]||0)+Number(b.dataset.delta)));
 el('slogan-vote-status').textContent='Option '+(i+1)+': '+sloganVotes[i]+(sloganVotes[i]===1?' vote.':' votes.');
 paintSloganVotes();
});
el('copy-slogan-votes').addEventListener('click',async()=>{
 const memo=['Representatives slogan vote',...slogans.map((line,i)=>`${i+1}. ${line} — ${sloganVotes[i]||0} vote${sloganVotes[i]===1?'':'s'}`)].join('\n');
 try{await navigator.clipboard.writeText(memo);el('slogan-vote-status').textContent='Slogan votes copied.';}catch{const field=document.createElement('textarea');field.value=memo;field.setAttribute('aria-label','Slogan vote tally');el('slogan-vote-status').replaceChildren('Copy this tally:',field);field.focus();field.select();}
});
paintSloganVotes();
