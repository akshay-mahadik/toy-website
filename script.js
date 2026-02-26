/* =====================
   Bubble + UI Logic
   JS FILE
   ===================== */

/* Bubble generator */
const bubblesEl = document.getElementById('bubbles');
const BUBBLE_COUNT = 18;

for (let i = 0; i < BUBBLE_COUNT; i++) {
  const b = document.createElement('div');
  b.className = 'bubble';
  const size = 24 + Math.random() * 80;
  b.style.width = size + 'px';
  b.style.height = size + 'px';
  b.style.left = (Math.random() * 100) + 'vw';
  b.style.animationDuration = (6 + Math.random() * 10) + 's';
  b.style.animationDelay = (-Math.random() * 10) + 's';
  b.style.opacity = 0.35 + Math.random() * 0.55;
  bubblesEl.appendChild(b);
}

/* Product data */
const products = [
  { id: 1,  title: "RC Racing Car",         icon: "🏎️", price: 799,  category: "boys",      age: "7-10", discount: true },
  { id: 2,  title: "Superhero Figure",     icon: "🦸", price: 499,  category: "boys",      age: "4-6",  discount: false },
  { id: 3,  title: "Mini Football Set",    icon: "⚽", price: 399,  category: "boys",      age: "7-10", discount: true },
  { id: 4,  title: "Fashion Doll",         icon: "👗", price: 699,  category: "girls",     age: "4-6",  discount: true },
  { id: 5,  title: "Doll House",           icon: "🏠", price: 1299, category: "girls",     age: "7-10", discount: false },
  { id: 6,  title: "Soft Teddy Bear",      icon: "🧸", price: 549,  category: "girls",     age: "0-3",  discount: true },
  { id: 7,  title: "Stacking Rings",       icon: "🟡", price: 299,  category: "plastic",   age: "0-3",  discount: false },
  { id: 8,  title: "Monster Truck",        icon: "🚚", price: 649,  category: "vehicle",   age: "7-10", discount: true },
  { id: 9,  title: "Baby Doll",            icon: "🍼", price: 599,  category: "doll",      age: "0-3",  discount: false },
  { id: 10, title: "Alphabet Learning Kit",icon:"🔤", price: 449,  category: "education", age: "4-6",  discount: true },
  { id: 11, title: "Puzzle Set",           icon: "🧩", price: 399,  category: "education", age: "7-10", discount: false },
  { id: 12, title: "STEM Science Kit",     icon: "🔬", price: 999,  category: "education", age: "11+",  discount: true },
  { id: 13, title: "Building Blocks",      icon: "🧱", price: 599,  category: "building",  age: "4-6",  discount: false },
  { id: 14, title: "Magnetic Tiles",       icon: "🧲", price: 1099, category: "building",  age: "7-10", discount: true },
  { id: 15, title: "Construction Crane",   icon: "🏗️", price: 899,  category: "building",  age: "7-10", discount: true },
];

/* Elements */
const grid = document.getElementById('productGrid');
const noResults = document.getElementById('noResults');

const categoryFilter = document.getElementById('categoryFilter');
const ageFilter = document.getElementById('ageFilter');

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resetBtn = document.getElementById('resetBtn');

const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');

const discountToggle = document.getElementById('discountToggle');
let onlyDiscount = false;

/* Modal */
const detailsModal = document.getElementById('detailsModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalOkBtn = document.getElementById('modalOkBtn');
const modalAddBtn = document.getElementById('modalAddBtn');
const dName = document.getElementById('dName');
const dCategory = document.getElementById('dCategory');
const dAge = document.getElementById('dAge');
const dPrice = document.getElementById('dPrice');
const dDiscount = document.getElementById('dDiscount');

const toastWrap = document.getElementById('toastWrap');

let cartCountValue = 0;
let modalSelectedProductId = null;

function money(n){ return `₹${n}`; }

/* Toast */
function toast(msg){
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  toastWrap.appendChild(t);
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateY(6px)';
    t.style.transition = 'opacity .25s ease, transform .25s ease';
  }, 1800);
  setTimeout(() => t.remove(), 2200);
}

/* Modal */
function openDetailsModal(product){
  modalSelectedProductId = product.id;
  dName.textContent = product.title;
  dCategory.textContent = product.category.toUpperCase();
  dAge.textContent = product.age;
  dPrice.textContent = money(product.price);
  dDiscount.textContent = product.discount ? 'YES' : 'NO';

  detailsModal.classList.add('open');
  detailsModal.setAttribute('aria-hidden', 'false');
  closeModalBtn.focus();
}

function closeDetailsModal(){
  detailsModal.classList.remove('open');
  detailsModal.setAttribute('aria-hidden', 'true');
  modalSelectedProductId = null;
}

function addToCart(product){
  cartCountValue += 1;
  cartCount.textContent = String(cartCountValue);
  toast(`ADDED: ${product.title}`);
}

/* Filtering + rendering */
function getFiltered(){
  const cat = categoryFilter.value;
  const ag = ageFilter.value;
  const q = (searchInput.value || '').trim().toLowerCase();

  return products.filter(p => {
    const okCat = (cat === 'all') ? true : (p.category === cat);
    const okAge = (ag === 'all') ? true : (p.age === ag);
    const okQ = (q.length === 0) ? true : p.title.toLowerCase().includes(q);
    const okDisc = onlyDiscount ? p.discount : true;
    return okCat && okAge && okQ && okDisc;
  });
}

function render(){
  const list = getFiltered();
  grid.innerHTML = '';

  if(list.length === 0){
    noResults.classList.remove('hidden');
    return;
  }
  noResults.classList.add('hidden');

  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card toy';
    card.innerHTML = `
      <div class="toy-top">${p.icon}</div>
      <div class="toy-body">
        <h4>${p.title}</h4>
        <div class="meta">
          <span><strong>${p.category.toUpperCase()}</strong> • ${p.age}${p.discount ? ' • DISCOUNT' : ''}</span>
          <span class="price">${money(p.price)}</span>
        </div>
        <div class="row">
          <button class="smallBtn" data-action="details" data-id="${p.id}" type="button">DETAILS</button>
          <button class="smallBtn primary" data-action="add" data-id="${p.id}" type="button">ADD</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* Events */
grid.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if(!btn) return;
  const action = btn.getAttribute('data-action');
  const id = Number(btn.getAttribute('data-id'));
  const p = products.find(x => x.id === id);
  if(!p) return;

  if(action === 'add') addToCart(p);
  if(action === 'details') openDetailsModal(p);
});

closeModalBtn.addEventListener('click', closeDetailsModal);
modalOkBtn.addEventListener('click', closeDetailsModal);
modalAddBtn.addEventListener('click', () => {
  if(modalSelectedProductId == null) return;
  const p = products.find(x => x.id === modalSelectedProductId);
  if(!p) return;
  addToCart(p);
  closeDetailsModal();
});

detailsModal.addEventListener('click', (e) => {
  if(e.target === detailsModal) closeDetailsModal();
});

document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape' && detailsModal.classList.contains('open')) closeDetailsModal();
});

searchBtn.addEventListener('click', render);
categoryFilter.addEventListener('change', render);
ageFilter.addEventListener('change', render);

resetBtn.addEventListener('click', () => {
  categoryFilter.value = 'all';
  ageFilter.value = 'all';
  searchInput.value = '';
  onlyDiscount = false;
  discountToggle.classList.remove('on');
  discountToggle.setAttribute('aria-checked', 'false');
  render();
  toast('RESET DONE');
});

cartBtn.addEventListener('click', () => {
  toast(`CART ITEMS: ${cartCountValue}`);
});

function toggleDiscount(){
  onlyDiscount = !onlyDiscount;
  discountToggle.classList.toggle('on', onlyDiscount);
  discountToggle.setAttribute('aria-checked', String(onlyDiscount));
  render();
  toast(onlyDiscount ? 'SHOWING DISCOUNT ONLY' : 'SHOWING ALL ITEMS');
}

discountToggle.addEventListener('click', toggleDiscount);
discountToggle.addEventListener('keydown', (e) => {
  if(e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleDiscount();
  }
});

/* Smooth search typing */
let searchTimer = null;
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(render, 150);
});

/* Initial */
render();
toast('WELCOME TO AKSHAY TOYS WORLD');
