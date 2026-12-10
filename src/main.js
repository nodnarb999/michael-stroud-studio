const artworks = [
  { id:'chromatic-rhythm', title:'Chromatic Rhythm', year:'2026', category:'abstract', categoryLabel:'Abstract expression', price:85, image:'./art/chromatic-rhythm.jpg', ratio:'portrait', edition:'Edition of 50', description:'A joyful collision of saturated color and instinctive movement. Layers of turquoise, vermilion, and golden yellow capture the energy of a city coming alive.', story:'This piece began with no plan—just color, music, and the freedom to see where both would take me.' },
  { id:'velvet-horizon', title:'Velvet Horizon', year:'2025', category:'abstract', categoryLabel:'Abstract expression', price:95, image:'./art/velvet-horizon.jpg', ratio:'tall', edition:'Edition of 35', description:'Deep magenta folds into cool silver and soft mint. An exploration of contrast, fluidity, and the beautiful tension between chaos and calm.', story:'Inspired by the last light of day, when familiar things become something else entirely.' },
  { id:'soft-geometry', title:'Soft Geometry', year:'2026', category:'color-study', categoryLabel:'Color study', price:75, image:'./art/soft-geometry.jpg', ratio:'landscape', edition:'Open edition', description:'An atmospheric study in color without boundaries. Warm ochres meet clear sky blues in a soft, dreamlike landscape that shifts with every look.', story:'A memory of summer, reduced to its simplest elements: warmth, light, and endless blue.' },
  { id:'night-garden', title:'Night Garden', year:'2025', category:'botanical', categoryLabel:'Modern botanical', price:110, image:'./art/golden-hour.jpg', ratio:'portrait', edition:'Edition of 25', description:'A modern meditation on the classic still life. Vivid blooms emerge from inky darkness, celebrating the wild, unruly beauty of nature.', story:'For the flowers that thrive after dark, and the people who do too.' },
  { id:'blue-reverie', title:'Blue Reverie', year:'2024', category:'color-study', categoryLabel:'Color study', price:85, image:'./art/blue-reverie.jpg', ratio:'landscape', edition:'Edition of 50', description:'Loose gestures and luminous pigments drift across the surface in this uplifting study of spontaneity, optimism, and creative freedom.', story:'Made on one of those rare studio days when every color seemed to say yes.' },
  { id:'quiet-forms', title:'Quiet Forms', year:'2025', category:'abstract', categoryLabel:'Abstract expression', price:95, image:'./art/quiet-forms.jpg', ratio:'portrait', edition:'Edition of 35', description:'Sculptural ribbons of color move through deep, contemplative space. A bold yet balanced statement piece for modern interiors.', story:'An exercise in doing less, but meaning more. Every line has room to breathe.' },
];
const sizes = [
  { name:'A4', dimensions:'21 × 29.7 cm', multiplier:1 },
  { name:'A3', dimensions:'29.7 × 42 cm', multiplier:1.65 },
  { name:'A2', dimensions:'42 × 59.4 cm', multiplier:2.35 },
  { name:'A1', dimensions:'59.4 × 84.1 cm', multiplier:3.3 },
];
const state = { filter:'all', sort:'featured', cart:[], activeProduct:null, activeSize:0, frame:false, lastFocus:null };
try { state.cart = JSON.parse(localStorage.getItem('ms-studio-cart')) || []; } catch { state.cart = []; }
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const money = value => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(value);
const priceFor = (art,sizeIndex=0) => Math.round(art.price*sizes[sizeIndex].multiplier/5)*5;
const icon = name => ({
  arrow:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  close:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>',
  plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>',
  minus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>',
}[name]);
function artworkCard(art,index) {
  return `<article class="art-card reveal" data-id="${art.id}" data-category="${art.category}" style="--delay:${(index%2)*90}ms"><div class="art-image-shell ${art.ratio}">
    <button class="art-main-button" data-view="${art.id}" aria-label="View details for ${art.title}"><img src="${art.image}" alt="${art.title}, ${art.categoryLabel.toLowerCase()} by Michael Stroud" loading="lazy" /></button>
    <span class="art-number">0${artworks.indexOf(art)+1}</span><span class="art-edition">${art.edition}</span>
    <div class="art-hover-panel"><div class="hover-panel-top"><span>${art.categoryLabel} · ${art.year}</span><span>MS / 0${artworks.indexOf(art)+1}</span></div><p>${art.description}</p><div class="hover-panel-bottom"><span>From ${money(art.price)}</span><button data-view="${art.id}">Discover the piece ${icon('arrow')}</button></div></div>
    <button class="quick-add" data-add="${art.id}" aria-label="Quick add ${art.title}, A4 print, to bag">${icon('plus')}<span>Quick add</span></button></div>
    <button class="art-meta" data-view="${art.id}"><span><strong>${art.title}</strong><small>${art.categoryLabel}, ${art.year}</small></span><span class="art-price">From ${money(art.price)}</span></button></article>`;
}
function renderArtworks() {
  const visible=state.filter==='all'?[...artworks]:artworks.filter(art=>art.category===state.filter);
  if(state.sort==='low') visible.sort((a,b)=>a.price-b.price);
  if(state.sort==='high') visible.sort((a,b)=>b.price-a.price);
  if(state.sort==='title') visible.sort((a,b)=>a.title.localeCompare(b.title));
  $('#art-grid').innerHTML=visible.length?visible.map(artworkCard).join(''):'<p class="empty-grid">No pieces found in this collection.</p>';
  requestAnimationFrame(()=>$$('.art-card.reveal').forEach(el=>el.classList.add('visible')));
}
function persistCart() { localStorage.setItem('ms-studio-cart',JSON.stringify(state.cart)); }
function addToCart(id,sizeIndex=0,open=true) {
  const existing=state.cart.find(item=>item.id===id&&item.size===sizeIndex);
  if(existing) existing.quantity+=1; else state.cart.push({id,size:sizeIndex,quantity:1});
  persistCart(); renderCart(); $('.cart-count').classList.add('bump'); setTimeout(()=>$('.cart-count').classList.remove('bump'),300);
  if(open) openDrawer('cart'); else showToast(`${artworks.find(a=>a.id===id).title} added to your bag`);
}
function cartTotals() {
  return state.cart.reduce((totals,item)=>{const art=artworks.find(a=>a.id===item.id); return {count:totals.count+item.quantity,sum:totals.sum+priceFor(art,item.size)*item.quantity};},{count:0,sum:0});
}
function renderCart() {
  const {count,sum}=cartTotals();
  $$('.cart-count').forEach(el=>el.textContent=count); $('.drawer-count').textContent=`(${count})`;
  $('.cart-trigger').setAttribute('aria-label',`Open shopping bag, ${count} item${count===1?'':'s'}`);
  if(!state.cart.length) {
    $('#cart-body').innerHTML=`<div class="empty-cart"><span>✳</span><h3>Your bag is feeling empty.</h3><p>Let’s find something that speaks to you.</p><button class="button button-dark empty-shop">Explore the collection ${icon('arrow')}</button></div>`;
    $('#cart-footer').innerHTML=''; return;
  }
  $('#cart-body').innerHTML=state.cart.map((item,index)=>{const art=artworks.find(a=>a.id===item.id);return `<div class="cart-item"><img src="${art.image}" alt="${art.title}" /><div class="cart-item-info"><div><h3>${art.title}</h3><button class="remove-item" data-remove="${index}" aria-label="Remove ${art.title}">Remove</button></div><p>${sizes[item.size].name} · ${sizes[item.size].dimensions}<br />Unframed archival print</p><div class="cart-item-bottom"><div class="quantity"><button data-quantity="${index}" data-change="-1" aria-label="Decrease quantity">${icon('minus')}</button><span>${item.quantity}</span><button data-quantity="${index}" data-change="1" aria-label="Increase quantity">${icon('plus')}</button></div><strong>${money(priceFor(art,item.size)*item.quantity)}</strong></div></div></div>`;}).join('');
  const shipping=sum>=150?0:12;
  $('#cart-footer').innerHTML=`<div class="shipping-progress"><p>${sum>=150?'You’ve unlocked complimentary shipping.':`You’re ${money(150-sum)} away from complimentary shipping.`}</p><span><i style="width:${Math.min(100,sum/150*100)}%"></i></span></div><div class="cart-subtotal"><span>Subtotal</span><strong>${money(sum)}</strong></div><p class="shipping-calc">${shipping?`${money(shipping)} shipping calculated at checkout.`:'Complimentary shipping included.'}</p><button class="button button-dark checkout-button">Continue to checkout ${icon('arrow')}</button><p class="secure-note">Secure checkout · 30-day returns</p>`;
}
function openProduct(id) {
  const art=artworks.find(a=>a.id===id); if(!art)return;
  state.activeProduct=id; state.activeSize=0; state.lastFocus=document.activeElement;
  $('#product-content').innerHTML=`<div class="product-image"><img src="${art.image}" alt="${art.title} by Michael Stroud" /><span>${art.edition}</span></div><div class="product-info"><p class="eyebrow">${art.categoryLabel} · ${art.year}</p><h2>${art.title}</h2><p class="product-story">${art.story}</p><p class="product-description">${art.description}</p><div class="product-spec"><span>ARCHIVAL GICLÉE PRINT</span><span>SIGNED BY THE ARTIST</span></div><fieldset class="size-picker"><legend>Select print size <span>Unframed</span></legend>${sizes.map((size,index)=>`<button type="button" class="size-option ${index===0?'selected':''}" data-size="${index}" aria-pressed="${index===0}"><span><strong>${size.name}</strong><small>${size.dimensions}</small></span><span>${money(priceFor(art,index))}</span></button>`).join('')}</fieldset><button class="button button-dark product-add">Add to bag · <span id="product-price">${money(priceFor(art))}</span>${icon('arrow')}</button><div class="product-notes"><span>✓ Ships in 3–5 business days</span><span>✓ 30-day returns</span></div></div>`;
  $('#product-modal').showModal(); document.body.classList.add('locked');
}
function closeDialog(dialog) { dialog.close(); if(!$('#cart-drawer').classList.contains('open'))document.body.classList.remove('locked'); state.lastFocus?.focus(); }
function openDrawer() { closeMobileMenu(); $('#overlay').classList.add('visible'); $('#cart-drawer').classList.add('open'); $('#cart-drawer').setAttribute('aria-hidden','false'); document.body.classList.add('locked'); $('.drawer-close').focus(); }
function closeDrawer() { $('#overlay').classList.remove('visible'); $('#cart-drawer').classList.remove('open'); $('#cart-drawer').setAttribute('aria-hidden','true'); document.body.classList.remove('locked'); $('.cart-trigger').focus(); }
function showToast(message) { const toast=$('.toast'); toast.textContent=message; toast.classList.add('show'); clearTimeout(showToast.timer); showToast.timer=setTimeout(()=>toast.classList.remove('show'),2800); }
function renderSearch(query='') {
  const term=query.trim().toLowerCase();
  const results=artworks.filter(art=>!term||`${art.title} ${art.categoryLabel} ${art.description} ${art.story}`.toLowerCase().includes(term));
  $('#search-results').innerHTML=`<p class="search-result-count">${term?`${results.length} RESULT${results.length===1?'':'S'} FOR “${query.toUpperCase()}”`:'EXPLORE THE COLLECTION'}</p>${results.length?`<div class="search-grid">${results.map(art=>`<button class="search-result" data-view="${art.id}"><img src="${art.image}" alt="" /><span><strong>${art.title}</strong><small>${art.categoryLabel} · From ${money(art.price)}</small></span><i>↗</i></button>`).join('')}</div>`:'<div class="no-results"><h3>No exact matches.</h3><p>Try a color, a title, or browse the full collection.</p></div>'}`;
}
function openSearch() { closeMobileMenu(); renderSearch(); $('#search-modal').showModal(); document.body.classList.add('locked'); setTimeout(()=>$('#search-input').focus(),100); }
function openInfo(type) {
  const content=type==='privacy'?`<p class="eyebrow">THE PLAIN-ENGLISH VERSION</p><h2>Your privacy matters.</h2><p>This storefront demo keeps your shopping bag in your own browser using local storage. No personal information is sent to a server.</p><p>Newsletter validation and order enquiries happen on your device. Connect your preferred email and payment services before launching publicly.</p>`:`<p class="eyebrow">FROM MY STUDIO TO YOUR SPACE</p><h2>Shipping & returns.</h2><h3>Thoughtfully packaged</h3><p>Prints are prepared in 3–5 business days, protected with acid-free tissue, and shipped flat or rolled in sturdy, recyclable packaging.</p><h3>Tracked worldwide</h3><p>Shipping is complimentary on orders over $150. A $12 flat rate applies to smaller orders. Tracking is provided when your print leaves the studio.</p><h3>30-day returns</h3><p>If your piece isn’t quite right, contact the studio within 30 days of delivery to arrange a return in its original condition.</p>`;
  $('#info-content').innerHTML=content; $('#info-modal').showModal(); document.body.classList.add('locked');
}
function openCheckout() {
  const {sum}=cartTotals();
  const order=state.cart.map(item=>{const art=artworks.find(a=>a.id===item.id);return `${art.title} — ${sizes[item.size].name} × ${item.quantity} — ${money(priceFor(art,item.size)*item.quantity)}`;}).join('\n');
  const href=`mailto:hello@michaelstroud.art?subject=${encodeURIComponent('Print order enquiry')}&body=${encodeURIComponent(`Hi Michael,\n\nI’d love to order:\n${order}\n\nSubtotal: ${money(sum)}\n\nPlease let me know the next steps.\n\nThank you!`)}`;
  closeDrawer(); $('#info-content').innerHTML=`<p class="eyebrow">ONE STEP CLOSER</p><h2>A beautiful choice.</h2><p>Your ${money(sum)} print order is ready. Send your order enquiry to the studio and you’ll receive secure payment and delivery details personally.</p><div class="checkout-summary">${state.cart.map(item=>{const art=artworks.find(a=>a.id===item.id);return `<span>${art.title} · ${sizes[item.size].name} × ${item.quantity}</span>`;}).join('')}</div><a class="button button-dark" href="${href}">Email your order ${icon('arrow')}</a><p class="checkout-small">No payment is taken on this demo website.</p>`;
  $('#info-modal').showModal(); document.body.classList.add('locked');
}
function closeMobileMenu() { $('.mobile-nav').classList.remove('open'); $('.mobile-nav').setAttribute('aria-hidden','true'); $('.menu-trigger').setAttribute('aria-expanded','false'); $('.menu-trigger').classList.remove('active'); if(!$('#cart-drawer').classList.contains('open')&&!$('dialog[open]'))document.body.classList.remove('locked'); }
document.addEventListener('click',event=>{
  const view=event.target.closest('[data-view],[data-product]');
  if(view){const search=$('#search-modal');if(search.open)closeDialog(search);openProduct(view.dataset.view||view.dataset.product);return;}
  const add=event.target.closest('[data-add]'); if(add){addToCart(add.dataset.add,0,false);return;}
  const size=event.target.closest('[data-size]');
  if(size){state.activeSize=Number(size.dataset.size);$$('.size-option').forEach(el=>{const selected=el===size;el.classList.toggle('selected',selected);el.setAttribute('aria-pressed',selected);});const art=artworks.find(a=>a.id===state.activeProduct);$('#product-price').textContent=money(priceFor(art,state.activeSize));return;}
  if(event.target.closest('.product-add')){const id=state.activeProduct,sizeIndex=state.activeSize;closeDialog($('#product-modal'));addToCart(id,sizeIndex,true);return;}
  const remove=event.target.closest('[data-remove]'); if(remove){state.cart.splice(Number(remove.dataset.remove),1);persistCart();renderCart();return;}
  const quantity=event.target.closest('[data-quantity]');
  if(quantity){const item=state.cart[Number(quantity.dataset.quantity)];item.quantity+=Number(quantity.dataset.change);if(item.quantity<1)state.cart.splice(Number(quantity.dataset.quantity),1);persistCart();renderCart();return;}
  if(event.target.closest('.checkout-button')){openCheckout();return;}
  if(event.target.closest('.empty-shop')){closeDrawer();$('#collection').scrollIntoView({behavior:'smooth'});return;}
  const info=event.target.closest('[data-info]');if(info)openInfo(info.dataset.info);
});
$$('.filter').forEach(button=>button.addEventListener('click',()=>{state.filter=button.dataset.filter;$$('.filter').forEach(el=>{const active=el===button;el.classList.toggle('active',active);el.setAttribute('aria-pressed',active);});renderArtworks();}));
$('#sort-select').addEventListener('change',event=>{state.sort=event.target.value;renderArtworks();});
$('.cart-trigger').addEventListener('click',openDrawer); $('.drawer-close').addEventListener('click',closeDrawer); $('#overlay').addEventListener('click',closeDrawer);
$('.search-trigger').addEventListener('click',openSearch); $('.mobile-search').addEventListener('click',openSearch);
$('.search-close').addEventListener('click',()=>closeDialog($('#search-modal'))); $('#search-input').addEventListener('input',event=>renderSearch(event.target.value));
$('.modal-close').addEventListener('click',()=>closeDialog($('#product-modal'))); $('.info-close').addEventListener('click',()=>closeDialog($('#info-modal')));
$$('dialog').forEach(dialog=>{dialog.addEventListener('click',event=>{if(event.target===dialog)closeDialog(dialog);});dialog.addEventListener('close',()=>{if(!$('#cart-drawer').classList.contains('open'))document.body.classList.remove('locked');});});
$('.menu-trigger').addEventListener('click',()=>{const open=!$('.mobile-nav').classList.contains('open');if(!open){closeMobileMenu();return;}$('.mobile-nav').classList.add('open');$('.mobile-nav').setAttribute('aria-hidden','false');$('.menu-trigger').setAttribute('aria-expanded','true');$('.menu-trigger').classList.add('active');document.body.classList.add('locked');});
$$('.mobile-nav a').forEach(link=>link.addEventListener('click',closeMobileMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&$('#cart-drawer').classList.contains('open'))closeDrawer();});
$('#newsletter-form').addEventListener('submit',event=>{event.preventDefault();const input=$('#newsletter-email');const message=$('.form-message');if(!input.validity.valid){message.textContent='Please enter a valid email address.';input.focus();return;}localStorage.setItem('ms-studio-newsletter',input.value);message.textContent='You’re on the list. Something beautiful is coming your way.';event.target.reset();});
const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}});},{threshold:.12,rootMargin:'0px 0px -40px'});
$$('.reveal').forEach(el=>revealObserver.observe(el));
function onScroll() {
  if(state.frame)return; state.frame=true;
  requestAnimationFrame(()=>{const y=window.scrollY;$('#site-header').classList.toggle('sticky',y>180);if(y<window.innerHeight&& !matchMedia('(prefers-reduced-motion: reduce)').matches){$('.hero-image').style.transform=`translateY(calc(-5% + ${y*.075}px))`;$('.hero-copy').style.transform=`translateY(${y*.035}px)`;}state.frame=false;});
}
window.addEventListener('scroll',onScroll,{passive:true});
renderArtworks(); renderCart(); onScroll();
