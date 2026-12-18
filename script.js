let products = [
  { id: 1, name: 'Luna Ceramic Vase', category: 'Home', price: 48, badge: 'Bestseller', color: 'Oat', image: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=700&q=85', description: 'A softly sculpted stoneware vase for a single stem or a full, loose arrangement.' },
  { id: 2, name: 'Everyday Linen Throw', category: 'Home', price: 86, badge: 'New', color: 'Moss', image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=700&q=85', description: 'Washed linen with a lovely weight, made for the sofa, the picnic, or the end of the bed.' },
  { id: 3, name: 'Pebble Incense Holder', category: 'Objects', price: 32, badge: '', color: 'Clay', image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85', description: 'A grounding little object in tactile stoneware, with room for your favorite incense.' },
  { id: 4, name: 'Sunday Market Tote', category: 'Wear', price: 42, badge: 'Staff pick', color: 'Ink', image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=700&q=85', description: 'A sturdy recycled-canvas carryall for market mornings and everything that follows.' },
  { id: 5, name: 'Ribbed Glass Tumbler', category: 'Home', price: 24, badge: '', color: 'Clear', image: 'https://images.unsplash.com/photo-1570848321938-0f706f2e45c0?auto=format&fit=crop&w=700&q=85', description: 'A softly ribbed everyday glass that makes water taste a little more refreshing.' },
  { id: 6, name: 'Noma Wool Slippers', category: 'Wear', price: 74, badge: 'New', color: 'Natural', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85', description: 'Warm, breathable wool slippers for the slowest part of the day.' },
  { id: 7, name: 'Field Notes Notebook', category: 'Objects', price: 18, badge: '', color: 'Ochre', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=700&q=85', description: 'A tactile notebook with 96 blank pages ready for lists, sketches, and bright ideas.' },
  { id: 8, name: 'Cedar & Fig Candle', category: 'Home', price: 36, badge: '', color: 'Amber', image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85', description: 'A warm, woody candle poured in small batches with a clean soy wax blend.' }
];

const API_BASE = window.SHOPNEST_API_URL || 'http://localhost:5000/api';

const state = { category: 'All', search: '', sort: 'featured', wishlist: JSON.parse(localStorage.getItem('shopnest-wishlist') || '[]'), cart: JSON.parse(localStorage.getItem('shopnest-cart') || '[]') };
const $ = (selector) => document.querySelector(selector);
const money = (value) => `₹${value.toFixed(2)}`;

function saveState() { localStorage.setItem('shopnest-wishlist', JSON.stringify(state.wishlist)); localStorage.setItem('shopnest-cart', JSON.stringify(state.cart)); }
function filteredProducts() {
  let results = products.filter((product) => (state.category === 'All' || product.category === state.category) && `${product.name} ${product.category} ${product.color}`.toLowerCase().includes(state.search.toLowerCase()));
  if (state.sort === 'price-low') results = results.sort((a, b) => a.price - b.price);
  if (state.sort === 'price-high') results = results.sort((a, b) => b.price - a.price);
  return results;
}
function renderProducts() {
  const grid = $('#product-grid'); const results = filteredProducts();
  $('#empty-state').hidden = results.length > 0;
  grid.innerHTML = results.map((product) => { const liked = state.wishlist.map(String).includes(String(product.id)); return `<article class="product-card"><div class="product-image" data-quick-view="${product.id}">${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}<button class="heart-button ${liked ? 'is-liked' : ''}" data-wishlist="${product.id}" aria-label="${liked ? 'Remove from wishlist' : 'Add to wishlist'}">${liked ? '♥' : '♡'}</button><img src="${product.image}" alt="${product.name}" loading="lazy"></div><div class="product-info"><h3>${product.name}<span class="product-price">${money(product.price)}</span></h3><span class="product-meta">${product.category} · ${product.color}</span></div></article>`; }).join('');
  updateCounts();
}
function updateCounts() { const cartQuantity = state.cart.reduce((sum, item) => sum + item.quantity, 0); $('#cart-count').textContent = cartQuantity; $('#drawer-count').textContent = cartQuantity; $('#wishlist-count').textContent = state.wishlist.length; }
function showToast(message) { const toast = $('#toast'); toast.textContent = message; toast.classList.add('is-visible'); clearTimeout(showToast.timer); showToast.timer = setTimeout(() => toast.classList.remove('is-visible'), 2400); }
function setCategory(category) { state.category = category; document.querySelectorAll('.tab').forEach((tab) => tab.classList.toggle('active', tab.dataset.category === category)); renderProducts(); }
function addToCart(id) { const existing = state.cart.find((item) => String(item.id) === String(id)); if (existing) existing.quantity += 1; else state.cart.push({ id: String(id), quantity: 1 }); saveState(); renderCart(); renderProducts(); showToast('Added to your bag'); }
function renderCart() { const container = $('#cart-items'); if (!state.cart.length) { container.innerHTML = '<div class="empty-state"><p>Your bag is waiting for something good.</p><a class="text-button" href="#shop" id="empty-shop-link">Browse the collection ↗</a></div>'; } else { container.innerHTML = state.cart.map((item) => { const product = products.find((entry) => String(entry.id) === String(item.id)); return `<div class="cart-item"><img src="${product.image}" alt="${product.name}"><div><h3>${product.name}</h3><p>${product.color} · ${money(product.price)}</p><div class="qty-controls"><button data-quantity="${product.id}" data-change="-1">−</button><span>${item.quantity}</span><button data-quantity="${product.id}" data-change="1">+</button></div></div><strong>${money(product.price * item.quantity)}</strong></div>`; }).join(''); }
  const total = state.cart.reduce((sum, item) => { const product = products.find((entry) => String(entry.id) === String(item.id)); return sum + product.price * item.quantity; }, 0); $('#cart-total').textContent = money(total); updateCounts();
}
function openCart() { renderCart(); $('#cart-drawer').classList.add('is-open'); $('#drawer-backdrop').classList.add('is-open'); $('#cart-drawer').setAttribute('aria-hidden', 'false'); }
function closeCart() { $('#cart-drawer').classList.remove('is-open'); $('#drawer-backdrop').classList.remove('is-open'); $('#cart-drawer').setAttribute('aria-hidden', 'true'); }
function openQuickView(id) { const product = products.find((item) => String(item.id) === String(id)); $('#modal-content').innerHTML = `<div class="modal-content"><img src="${product.image}" alt="${product.name}"><div class="modal-info"><p class="eyebrow">${product.category} · ${product.color}</p><h2>${product.name}</h2><p>${product.description}</p><strong class="modal-price">${money(product.price)}</strong><button class="primary-button" data-add-modal="${product.id}">Add to bag <span>↗</span></button></div></div>`; $('#quick-view-modal').classList.add('is-open'); $('#quick-view-modal').setAttribute('aria-hidden', 'false'); }
function closeModal() { $('#quick-view-modal').classList.remove('is-open'); $('#quick-view-modal').setAttribute('aria-hidden', 'true'); }

function getProductCategory(category) {
  if (category === "jewelery" || category === "electronics") return "Objects";
  if (category.includes("clothing")) return "Wear";
  return "Home";
}

async function loadProductsFromApi() {
  try {
    const response = await fetch(`${API_BASE}/products`);
    if (!response.ok) throw new Error("Could not load products");
    const apiProducts = await response.json();

    products = apiProducts.map((product) => ({
      id: product._id || product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      badge: product.badge || "",
      color: product.color || "",
      image: product.image,
      description: product.description
    }));

    renderProducts();
    renderCart();
  } catch (error) {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) throw new Error("Could not load fallback products");
      const apiProducts = await response.json();
      products = apiProducts.map((product) => ({
        id: product.id,
        name: product.title,
        category: getProductCategory(product.category),
        price: Math.round(product.price * 84),
        badge: product.id <= 3 ? "New" : "",
        color: product.category,
        image: product.image,
        description: product.description
      }));
      renderProducts();
      renderCart();
    } catch (_) {
      showToast("Showing sample products");
    }
  }
}

document.addEventListener('click', (event) => {
  const category = event.target.closest('[data-category]'); if (category) setCategory(category.dataset.category);
  const wishlist = event.target.closest('[data-wishlist]'); if (wishlist) { const id = String(wishlist.dataset.wishlist); state.wishlist = state.wishlist.map(String).includes(id) ? state.wishlist.map(String).filter((item) => item !== id) : [...state.wishlist.map(String), id]; saveState(); renderProducts(); showToast(state.wishlist.includes(id) ? 'Saved to your wishlist' : 'Removed from your wishlist'); }
  const quickView = event.target.closest('[data-quick-view]'); if (quickView && !event.target.closest('[data-wishlist]')) openQuickView(String(quickView.dataset.quickView));
  const addModal = event.target.closest('[data-add-modal]'); if (addModal) { addToCart(String(addModal.dataset.addModal)); closeModal(); }
  const quantity = event.target.closest('[data-quantity]'); if (quantity) { const item = state.cart.find((entry) => String(entry.id) === String(quantity.dataset.quantity)); item.quantity += Number(quantity.dataset.change); if (item.quantity <= 0) state.cart = state.cart.filter((entry) => String(entry.id) !== String(item.id)); saveState(); renderCart(); renderProducts(); }
  if (event.target.id === 'empty-shop-link') closeCart();
});
$('#category-tabs').addEventListener('click', (event) => { if (event.target.classList.contains('tab')) setCategory(event.target.dataset.category); });
$('#sort-select').addEventListener('change', (event) => { state.sort = event.target.value; renderProducts(); });
$('#view-all').addEventListener('click', () => setCategory('All'));
$('#bag-button').addEventListener('click', openCart); $('#close-drawer').addEventListener('click', closeCart); $('#drawer-backdrop').addEventListener('click', closeCart);
$('#close-modal').addEventListener('click', closeModal); $('#quick-view-modal').addEventListener('click', (event) => { if (event.target.id === 'quick-view-modal') closeModal(); });
$('#search-toggle').addEventListener('click', () => { $('#search-overlay').classList.add('is-open'); $('#search-input').focus(); }); $('#close-search').addEventListener('click', () => $('#search-overlay').classList.remove('is-open'));
$('#search-input').addEventListener('input', (event) => { state.search = event.target.value; $('#search-overlay').classList.remove('is-open'); renderProducts(); });
$('#menu-button').addEventListener('click', () => $('#mobile-nav').classList.toggle('is-open'));
$('#checkout-button').addEventListener('click', async () => {
  if (!state.cart.length) { showToast('Your bag is empty'); return; }
  const name = window.prompt('Full name');
  const email = window.prompt('Email');
  const address = window.prompt('Shipping address');
  const city = window.prompt('City');
  const postalCode = window.prompt('Postal code');
  const country = window.prompt('Country');
  if (!name || !email || !address || !city || !postalCode || !country) { showToast('Checkout details are required'); return; }
  try {
    const response = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: state.cart.map((item) => ({ product: item.id, quantity: item.quantity })),
        shippingAddress: { name, email, address, city, postalCode, country }
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Checkout failed');
    state.cart = [];
    saveState();
    renderCart();
    closeCart();
    showToast(`Order ${data._id} placed`);
  } catch (error) {
    showToast(error.message);
  }
});
$('#newsletter-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const email = event.target.querySelector('input[type="email"]').value;
  try {
    const response = await fetch(`${API_BASE}/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Subscription failed');
    $('#newsletter-message').textContent = 'You’re on the list. Welcome in.';
    event.target.reset();
  } catch (error) {
    $('#newsletter-message').textContent = error.message;
  }
});
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { closeCart(); closeModal(); $('#search-overlay').classList.remove('is-open'); } });
renderProducts(); renderCart();
loadProductsFromApi();
