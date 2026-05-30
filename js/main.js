/* DFW Disposable - Main Site JavaScript */
/* Generated from dfw-disposable-website.html */

// ── INIT ON LOAD ──
window.addEventListener('DOMContentLoaded', function() {
  injectSidebar('home');
});

// ── CATEGORY DATA ──
const categories = {
  'earth-friendly':{ name:'Earth Friendly', icon:'ti-leaf', desc:'Compostable & biodegradable products for eco-conscious businesses.',
    products:[
      {name:'Compostable 9" Plate',sku:'EF-001',price:'$18.99/cs'},
      {name:'Biodegradable Fork',sku:'EF-002',price:'$12.50/cs'},
      {name:'Sugarcane Bowl 16oz',sku:'EF-003',price:'$22.00/cs'},
      {name:'Paper Straw 7.75"',sku:'EF-004',price:'$9.99/cs'},
      {name:'Kraft Paper Bag',sku:'EF-005',price:'$14.50/cs'},
      {name:'Bamboo Spoon',sku:'EF-006',price:'$13.75/cs'},
    ]},
  'cutlery':{ name:'Cutlery', icon:'ti-tools-kitchen', desc:'Forks, knives, spoons, and cutlery kits for every foodservice need.',
    products:[
      {name:'Heavyweight Fork',sku:'CU-001',price:'$8.99/cs'},
      {name:'Heavyweight Knife',sku:'CU-002',price:'$8.99/cs'},
      {name:'Heavyweight Spoon',sku:'CU-003',price:'$8.99/cs'},
      {name:'Cutlery Kit FK&S',sku:'CU-004',price:'$15.50/cs'},
      {name:'Teaspoon Medium',sku:'CU-005',price:'$7.25/cs'},
      {name:'Soup Spoon',sku:'CU-006',price:'$9.25/cs'},
    ]},
  'cups-lids':{ name:'Cups & Lids', icon:'ti-cup', desc:'Hot cups, cold cups, and matching lids in all sizes.',
    products:[
      {name:'8oz Hot Cup',sku:'CL-001',price:'$24.99/cs'},
      {name:'12oz Hot Cup',sku:'CL-002',price:'$28.99/cs'},
      {name:'16oz Cold Cup',sku:'CL-003',price:'$22.50/cs'},
      {name:'Flat Lid 12-16oz',sku:'CL-004',price:'$16.00/cs'},
      {name:'Dome Lid 16oz',sku:'CL-005',price:'$17.00/cs'},
      {name:'32oz Cold Cup',sku:'CL-006',price:'$31.99/cs'},
    ]},
  'hinged-lid':{ name:'Hinged Lid Containers', icon:'ti-box', desc:'Clamshell containers for to-go orders, perfect for restaurants and food trucks.',
    products:[
      {name:'6" Hinged Clamshell',sku:'HL-001',price:'$19.99/cs'},
      {name:'9" Hinged Clamshell',sku:'HL-002',price:'$24.99/cs'},
      {name:'3-Compartment Clam',sku:'HL-003',price:'$26.99/cs'},
      {name:'Burger Box Hinged',sku:'HL-004',price:'$21.00/cs'},
      {name:'Small Hinged 5x5',sku:'HL-005',price:'$17.50/cs'},
      {name:'Large Hinged 9x9',sku:'HL-006',price:'$27.50/cs'},
    ]},
  'plates':{ name:'Plates, Bowls & Trays', icon:'ti-circle', desc:'Round plates, soup bowls, and serving trays in multiple sizes.',
    products:[
      {name:'6" Foam Plate',sku:'PB-001',price:'$10.99/cs'},
      {name:'9" Foam Plate',sku:'PB-002',price:'$14.99/cs'},
      {name:'10" Foam Plate',sku:'PB-003',price:'$16.50/cs'},
      {name:'12oz Foam Bowl',sku:'PB-004',price:'$13.99/cs'},
      {name:'Serving Tray 12x8',sku:'PB-005',price:'$18.99/cs'},
      {name:'Paper Plate 9"',sku:'PB-006',price:'$11.50/cs'},
    ]},
  'napkins':{ name:'Napkins', icon:'ti-layers-intersect', desc:'Beverage, luncheon, and dinner napkins in 1-ply and 2-ply options.',
    products:[
      {name:'Beverage Napkin 1-ply',sku:'NA-001',price:'$7.50/cs'},
      {name:'Luncheon Napkin 1-ply',sku:'NA-002',price:'$9.99/cs'},
      {name:'Dinner Napkin 2-ply',sku:'NA-003',price:'$14.99/cs'},
      {name:'Napkin White 500ct',sku:'NA-004',price:'$8.25/cs'},
      {name:'Dispenser Napkin',sku:'NA-005',price:'$11.00/cs'},
      {name:'Taco Napkin 500ct',sku:'NA-006',price:'$7.00/cs'},
    ]},
  'bags':{ name:'Bags', icon:'ti-shopping-bag', desc:'T-shirt bags, paper bags, and specialty bags for takeout and retail.',
    products:[
      {name:'T-Shirt Bag S 1000ct',sku:'BA-001',price:'$11.99/cs'},
      {name:'T-Shirt Bag M 1000ct',sku:'BA-002',price:'$13.99/cs'},
      {name:'T-Shirt Bag L 1000ct',sku:'BA-003',price:'$16.99/cs'},
      {name:'Paper Bag #8',sku:'BA-004',price:'$14.50/cs'},
      {name:'Paper Bag #16',sku:'BA-005',price:'$18.50/cs'},
      {name:'Tamale Bag',sku:'BA-006',price:'$9.99/cs'},
    ]},
  'food-wraps':{ name:'Food Wraps', icon:'ti-package', desc:'Plastic wrap, foil, and deli paper for food prep and storage.',
    products:[
      {name:'Plastic Wrap 18"',sku:'FW-001',price:'$19.99/ea'},
      {name:'Aluminum Foil 18"',sku:'FW-002',price:'$17.99/ea'},
      {name:'Deli Paper 12x12',sku:'FW-003',price:'$12.50/cs'},
      {name:'Butcher Paper Roll',sku:'FW-004',price:'$22.00/ea'},
      {name:'Wax Paper Sheets',sku:'FW-005',price:'$14.00/cs'},
      {name:'Parchment Paper',sku:'FW-006',price:'$16.50/cs'},
    ]},
  'apparel':{ name:'Disposable Apparel', icon:'ti-shirt', desc:'Gloves, aprons, hair nets, and other disposable safety wear.',
    products:[
      {name:'Vinyl Gloves S 100ct',sku:'AP-001',price:'$8.99/bx'},
      {name:'Vinyl Gloves M 100ct',sku:'AP-002',price:'$8.99/bx'},
      {name:'Vinyl Gloves L 100ct',sku:'AP-003',price:'$8.99/bx'},
      {name:'Poly Apron 28x46',sku:'AP-004',price:'$14.99/cs'},
      {name:'Hair Net 144ct',sku:'AP-005',price:'$7.50/cs'},
      {name:'Beard Net 100ct',sku:'AP-006',price:'$7.50/cs'},
    ]},
  'janitorial':{ name:'Janitorial', icon:'ti-wash', desc:'Trash liners, cleaning supplies, and sanitation products.',
    products:[
      {name:'Trash Liner 33gal 100ct',sku:'JA-001',price:'$19.99/cs'},
      {name:'Trash Liner 55gal 100ct',sku:'JA-002',price:'$26.99/cs'},
      {name:'Paper Towel Roll 6pk',sku:'JA-003',price:'$14.50/cs'},
      {name:'Hand Soap 1gal',sku:'JA-004',price:'$12.99/ea'},
      {name:'Bleach 1gal',sku:'JA-005',price:'$5.99/ea'},
      {name:'Sanitizer Spray 32oz',sku:'JA-006',price:'$8.50/ea'},
    ]},
  'other':{ name:'Other Products', icon:'ti-dots-circle-horizontal', desc:'Miscellaneous items including toothpicks, skewers, and more.',
    products:[
      {name:'Toothpicks 1000ct',sku:'OT-001',price:'$3.99/bx'},
      {name:'Bamboo Skewer 10"',sku:'OT-002',price:'$6.50/cs'},
      {name:'Stir Sticks 1000ct',sku:'OT-003',price:'$5.99/cs'},
      {name:'Sugar Packets 200ct',sku:'OT-004',price:'$8.99/bx'},
      {name:'Condiment Cups 1oz',sku:'OT-005',price:'$11.99/cs'},
      {name:'Cocktail Picks',sku:'OT-006',price:'$4.50/cs'},
    ]},
  'boxes':{ name:'Boxes, Circles & Pads', icon:'ti-archive', desc:'Pizza boxes, cake circles, and separator pads for bakeries and pizzerias.',
    products:[
      {name:'Pizza Box 10"',sku:'BC-001',price:'$28.99/cs'},
      {name:'Pizza Box 12"',sku:'BC-002',price:'$33.99/cs'},
      {name:'Pizza Box 16"',sku:'BC-003',price:'$39.99/cs'},
      {name:'Cake Circle 10"',sku:'BC-004',price:'$14.99/cs'},
      {name:'Cake Circle 14"',sku:'BC-005',price:'$18.99/cs'},
      {name:'Separator Pads',sku:'BC-006',price:'$12.00/cs'},
    ]},
  'black-containers':{ name:'Black Containers', icon:'ti-square', desc:'Elegant black take-out containers for upscale presentations.',
    products:[
      {name:'Black Container 8oz',sku:'BK-001',price:'$16.99/cs'},
      {name:'Black Container 16oz',sku:'BK-002',price:'$19.99/cs'},
      {name:'Black Container 32oz',sku:'BK-003',price:'$24.99/cs'},
      {name:'Black Lid 16oz',sku:'BK-004',price:'$13.99/cs'},
      {name:'Black Clamshell 9"',sku:'BK-005',price:'$27.00/cs'},
      {name:'Black Plate 9"',sku:'BK-006',price:'$21.50/cs'},
    ]},
  'foil-pans':{ name:'Aluminum Foil Pans', icon:'ti-separator-horizontal', desc:'Full-size, half-size, and specialty foil pans for catering and cooking.',
    products:[
      {name:'Full Size Foil Pan',sku:'FP-001',price:'$22.99/cs'},
      {name:'Half Size Foil Pan',sku:'FP-002',price:'$16.99/cs'},
      {name:'Quarter Size Pan',sku:'FP-003',price:'$13.99/cs'},
      {name:'Deep Full Pan',sku:'FP-004',price:'$27.50/cs'},
      {name:'Foil Pan Lid Full',sku:'FP-005',price:'$19.99/cs'},
      {name:'Round Foil Pan 9"',sku:'FP-006',price:'$14.50/cs'},
    ]},
  'catering':{ name:'Catering Trays', icon:'ti-table', desc:'Platters, chafing dishes, and trays for events and catering.',
    products:[
      {name:'Oval Catering Tray',sku:'CT-001',price:'$21.99/cs'},
      {name:'Rectangle Tray 14"',sku:'CT-002',price:'$18.99/cs'},
      {name:'Chafing Dish Full',sku:'CT-003',price:'$39.99/ea'},
      {name:'Catering Lid',sku:'CT-004',price:'$16.00/cs'},
      {name:'Serving Platter',sku:'CT-005',price:'$24.50/cs'},
      {name:'Roll-Top Chafing',sku:'CT-006',price:'$44.99/ea'},
    ]},
  'containers':{ name:'Containers', icon:'ti-layout-2', desc:'Deli containers, soup containers, and portion cups with lids.',
    products:[
      {name:'8oz Deli Container',sku:'CO-001',price:'$14.99/cs'},
      {name:'16oz Deli Container',sku:'CO-002',price:'$16.99/cs'},
      {name:'32oz Deli Container',sku:'CO-003',price:'$19.99/cs'},
      {name:'Deli Lid 8-32oz',sku:'CO-004',price:'$13.50/cs'},
      {name:'Soup Container 12oz',sku:'CO-005',price:'$21.99/cs'},
      {name:'2oz Portion Cup',sku:'CO-006',price:'$9.99/cs'},
    ]},
};

let cartItems = [];

// ── SHARED SIDEBAR INJECTION ──
function injectSidebar(page) {
  const sidebar = document.getElementById('shared-sidebar');
  if (!sidebar) return;
  const noSidebarPages = ['cart','account'];
  if (noSidebarPages.includes(page)) {
    sidebar.style.display = 'none';
    return;
  }
  const target = document.getElementById('page-' + page);
  if (!target) return;
  // Move the shared sidebar into the active page as its first child
  sidebar.style.display = '';
  if (target.firstChild !== sidebar) {
    target.insertBefore(sidebar, target.firstChild);
  }
}

function showPage(page) {
  // hide all pages
  document.querySelectorAll('[id^="page-"]').forEach(el => el.classList.add('hidden'));
  document.getElementById('page-' + page).classList.remove('hidden');
  // inject shared sidebar into the active page
  injectSidebar(page);
  // update nav
  document.querySelectorAll('.nav a').forEach(a => a.classList.remove('active'));
  const navEl = document.getElementById('nav-' + page);
  if (navEl) navEl.classList.add('active');
  // restaurant nav special highlight
  const rnav = document.getElementById('nav-restaurant');
  if (rnav) rnav.style.background = (page === 'restaurant') ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.12)';
  window.scrollTo(0,0);
}

function showCategory(catKey) {
  const cat = categories[catKey];
  if (!cat) return;
  showPage('category');
  const content = document.getElementById('category-content');
  // highlight the active sidebar link after injection
  setTimeout(() => {
    document.querySelectorAll('.slink').forEach(el => {
      el.classList.remove('active');
      const span = el.querySelector('span');
      if (span && span.textContent.trim() === cat.name) el.classList.add('active');
    });
  }, 10);
  content.innerHTML = `
    <div class="cat-header">
      <div class="cat-header-ico"><i class="ti ${cat.icon}"></i></div>
      <div><h2>${cat.name}</h2><p>${cat.desc}</p></div>
    </div>
    <div class="products-list">
      ${cat.products.map((p,i) => `
        <div class="prod-item">
          <div class="prod-item-img"><i class="ti ${cat.icon}" style="font-size:38px;color:var(--red)"></i></div>
          <div class="prod-item-name">${p.name}</div>
          <div class="prod-item-sku">SKU: ${p.sku}</div>
          <div class="prod-item-price">${p.price}</div>
          <button class="prod-item-btn" onclick="addToCart('${p.name}','${p.price}')">Add to Cart</button>
        </div>
      `).join('')}
    </div>
  `;
}

function addToCart(name, price) {
  cartItems.push({name, price});
  document.getElementById('cart-count').textContent = cartItems.length;
  showToast(name + ' added to cart!');
  updateCartPage();
}

function updateCartPage() {
  const container = document.getElementById('cart-content');
  if (cartItems.length === 0) {
    container.innerHTML = `<div class="cart-empty"><i class="ti ti-shopping-cart-off"></i><p>Your cart is empty.</p><button class="btn-red" onclick="showPage('home')"><i class="ti ti-arrow-left"></i>Continue Shopping</button></div>`;
    return;
  }
  let rows = cartItems.map((item, i) => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border);">
      <div style="font-size:13px;font-weight:500;">${item.name}</div>
      <div style="display:flex;align-items:center;gap:16px;">
        <span style="font-size:14px;font-weight:700;color:var(--red);">${item.price}</span>
        <button onclick="removeFromCart(${i})" style="background:none;border:none;color:#e53935;cursor:pointer;font-size:16px;"><i class="ti ti-trash"></i></button>
      </div>
    </div>
  `).join('');
  container.innerHTML = `
    <div style="background:var(--white);border:1px solid var(--border);border-radius:10px;padding:22px;max-width:700px;">
      <div style="font-family:var(--font-cond);font-size:18px;font-weight:600;margin-bottom:14px;">Cart (${cartItems.length} items)</div>
      ${rows}
      <div style="margin-top:18px;display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn-red" onclick="showToast('Order placed! We will contact you to confirm.')"><i class="ti ti-check"></i>Place Order</button>
        <button class="btn-outline" style="color:var(--dark);border-color:var(--border);background:var(--bg);" onclick="showPage('home')"><i class="ti ti-arrow-left"></i>Continue Shopping</button>
      </div>
    </div>
  `;
}

function removeFromCart(i) {
  cartItems.splice(i, 1);
  document.getElementById('cart-count').textContent = cartItems.length;
  updateCartPage();
}

// ── AUTH FUNCTIONS ──
function switchAuthTab(tab) {
  const signinForm = document.getElementById('form-signin');
  const registerForm = document.getElementById('form-register');
  const successMsg = document.getElementById('register-success');
  const tabSignin = document.getElementById('tab-signin');
  const tabRegister = document.getElementById('tab-register');
  if (!signinForm) return;
  if (tab === 'signin') {
    signinForm.style.display = 'block';
    registerForm.style.display = 'none';
    successMsg.style.display = 'none';
    tabSignin.style.cssText = 'flex:1;padding:9px;border:none;border-radius:7px;font-size:13px;font-weight:600;cursor:pointer;background:var(--white);color:var(--red);font-family:var(--font);box-shadow:0 1px 4px rgba(0,0,0,.08);';
    tabRegister.style.cssText = 'flex:1;padding:9px;border:none;border-radius:7px;font-size:13px;font-weight:600;cursor:pointer;background:transparent;color:var(--gray);font-family:var(--font);';
  } else {
    signinForm.style.display = 'none';
    registerForm.style.display = 'block';
    successMsg.style.display = 'none';
    tabRegister.style.cssText = 'flex:1;padding:9px;border:none;border-radius:7px;font-size:13px;font-weight:600;cursor:pointer;background:var(--white);color:var(--red);font-family:var(--font);box-shadow:0 1px 4px rgba(0,0,0,.08);';
    tabSignin.style.cssText = 'flex:1;padding:9px;border:none;border-radius:7px;font-size:13px;font-weight:600;cursor:pointer;background:transparent;color:var(--gray);font-family:var(--font);';
  }
}

function handleSignIn() {
  const email = document.getElementById('signin-email').value.trim();
  const pass = document.getElementById('signin-password').value.trim();
  if (!email || !pass) { showToast('⚠ Please enter your email and password.'); return; }
  if (!/\S+@\S+\.\S+/.test(email)) { showToast('⚠ Please enter a valid email address.'); return; }
  showToast('✓ Welcome back! Signing you in...');
  setTimeout(() => showPage('home'), 1200);
}

function handleRegister() {
  const first = document.getElementById('reg-first').value.trim();
  const last = document.getElementById('reg-last').value.trim();
  const biz = document.getElementById('reg-biz').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const pass = document.getElementById('reg-pass').value.trim();
  const pass2 = document.getElementById('reg-pass2').value.trim();
  const terms = document.getElementById('reg-terms').checked;
  if (!first || !last) { showToast('⚠ Please enter your first and last name.'); return; }
  if (!biz) { showToast('⚠ Please enter your business name.'); return; }
  if (!email || !/\S+@\S+\.\S+/.test(email)) { showToast('⚠ Please enter a valid email address.'); return; }
  if (pass.length < 8) { showToast('⚠ Password must be at least 8 characters.'); return; }
  if (pass !== pass2) { showToast('⚠ Passwords do not match.'); return; }
  if (!terms) { showToast('⚠ Please agree to the Terms & Conditions.'); return; }
  // Show success state
  document.getElementById('form-register').style.display = 'none';
  document.getElementById('register-success').style.display = 'block';
}

function togglePass(inputId, icon) {
  const input = document.getElementById(inputId);
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.remove('ti-eye');
    icon.classList.add('ti-eye-off');
  } else {
    input.type = 'password';
    icon.classList.remove('ti-eye-off');
    icon.classList.add('ti-eye');
  }
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ── TAX FILE UPLOAD ──
function handleTaxFileUpload(input) {
  if (!input.files || !input.files[0]) return;
  processTaxFile(input.files[0]);
}

function handleTaxFileDrop(event) {
  event.preventDefault();
  const dz = document.getElementById('rpr-taxfile-dropzone');
  dz.style.borderColor = '#c7d2fe';
  dz.style.background  = '#fff';
  const file = event.dataTransfer.files[0];
  if (!file) return;
  const allowed = ['image/jpeg','image/png','image/gif','image/webp','application/pdf'];
  if (!allowed.includes(file.type)) {
    showToast('Only JPG, PNG, or PDF files are accepted.');
    return;
  }
  processTaxFile(file);
}

function processTaxFile(file) {
  const maxMB = 5;
  if (file.size > maxMB * 1024 * 1024) {
    showToast('File is too large. Maximum size is 5 MB.');
    return;
  }
  // Show preview area
  const preview  = document.getElementById('rpr-taxfile-preview');
  const thumb    = document.getElementById('rpr-taxfile-thumb');
  const nameEl   = document.getElementById('rpr-taxfile-name');
  const sizeEl   = document.getElementById('rpr-taxfile-size');
  const bar      = document.getElementById('rpr-taxfile-bar');
  const statusEl = document.getElementById('rpr-taxfile-status');

  nameEl.textContent = file.name;
  sizeEl.textContent = (file.size / 1024 < 1024)
    ? (file.size / 1024).toFixed(1) + ' KB'
    : (file.size / (1024*1024)).toFixed(2) + ' MB';

  // Show image thumbnail if it's an image
  if (file.type.startsWith('image/')) {
    const reader = new FileReader();
    reader.onload = function(e) {
      thumb.innerHTML = '<img src="' + e.target.result + '" style="width:100%;height:100%;object-fit:cover;border-radius:7px;"/>';
    };
    reader.readAsDataURL(file);
  } else {
    thumb.innerHTML = '<i class="ti ti-file-type-pdf" style="font-size:24px;color:#ef4444;"></i>';
  }

  preview.style.display = 'block';
  statusEl.innerHTML = '<i class="ti ti-loader" style="font-size:13px;animation:spin .8s linear infinite;"></i> Uploading…';
  bar.style.width = '0%';

  // Simulate upload progress
  let prog = 0;
  const interval = setInterval(function() {
    prog += Math.random() * 25 + 10;
    if (prog >= 100) {
      prog = 100;
      clearInterval(interval);
      statusEl.innerHTML = '<i class="ti ti-check" style="font-size:13px;color:#1a8a4a;"></i> <span style="color:#1a8a4a;">Uploaded</span>';
      showToast('Tax certificate uploaded successfully!');
    }
    bar.style.width = Math.min(prog, 100) + '%';
  }, 180);

  // Hide the dropzone
  document.getElementById('rpr-taxfile-dropzone').style.display = 'none';
}

function clearTaxFile() {
  document.getElementById('rpr-taxfile').value = '';
  document.getElementById('rpr-taxfile-preview').style.display = 'none';
  document.getElementById('rpr-taxfile-dropzone').style.display = 'block';
  document.getElementById('rpr-taxfile-thumb').innerHTML = '<i class="ti ti-file-text" style="font-size:24px;color:#6366f1;"></i>';
  document.getElementById('rpr-taxfile-bar').style.width = '0%';
}

// ══════════════════════════════════════
// EIN & SALES TAX FORMATTING
// ══════════════════════════════════════
function formatEIN(input) {
  let v = input.value.replace(/[^0-9]/g, '');
  if (v.length > 2) v = v.slice(0,2) + '-' + v.slice(2,9);
  input.value = v;
  // validate visual
  const valid = /^\d{2}-\d{7}$/.test(v);
  input.style.borderColor = v.length > 0 ? (valid ? '#1a8a4a' : '#c7d2fe') : '#c7d2fe';
}

function formatSalesTax(input) {
  let v = input.value.replace(/[^0-9]/g, '');
  // Texas format: 1-23-456789-0  (11 digits total)
  let out = '';
  if (v.length > 0)  out = v.slice(0,1);
  if (v.length > 1)  out += '-' + v.slice(1,3);
  if (v.length > 3)  out += '-' + v.slice(3,9);
  if (v.length > 9)  out += '-' + v.slice(9,10);
  input.value = out;
  const valid = /^\d-\d{2}-\d{6}-\d$/.test(out);
  input.style.borderColor = out.length > 0 ? (valid ? '#1a8a4a' : '#c7d2fe') : '#c7d2fe';
}

function toggleTaxExempt(checkbox) {
  const note = document.getElementById('rpr-taxexempt-note');
  if (!note) return;
  note.style.display = checkbox.checked ? 'flex' : 'none';
}

// ══════════════════════════════════════
// RESTAURANT PORTAL
// ══════════════════════════════════════
let rpLoggedIn = false;

function rpSwitchTab(tab) {
  const loginForm = document.getElementById('rp-form-login');
  const regForm   = document.getElementById('rp-form-register');
  const tabLogin  = document.getElementById('rp-tab-login');
  const tabReg    = document.getElementById('rp-tab-register');
  if (tab === 'login') {
    loginForm.style.display = 'block';
    regForm.style.display   = 'none';
    tabLogin.classList.add('active');
    tabReg.classList.remove('active');
  } else {
    loginForm.style.display = 'none';
    regForm.style.display   = 'block';
    tabLogin.classList.remove('active');
    tabReg.classList.add('active');
  }
}

function rpLogin() {
  const email = document.getElementById('rp-email').value.trim();
  const pass  = document.getElementById('rp-pass').value.trim();
  if (!email || !pass) { showToast('Please enter your email and password.'); return; }
  // Extract restaurant name from email domain for demo
  const domain = email.split('@')[1] || '';
  const bizName = domain.split('.')[0];
  const displayName = bizName.charAt(0).toUpperCase() + bizName.slice(1) + ' Restaurant';
  document.getElementById('rdash-name').textContent = displayName || 'Your Restaurant';
  rpLoggedIn = true;
  document.getElementById('rp-login-state').style.display = 'none';
  document.getElementById('rp-dashboard-state').style.display = 'block';
  showToast('Welcome back! You are signed in to the Restaurant Portal.');
}

function rpRegister() {
  const first = document.getElementById('rpr-first').value.trim();
  const last  = document.getElementById('rpr-last').value.trim();
  const biz   = document.getElementById('rpr-biz').value.trim();
  const email = document.getElementById('rpr-email').value.trim();
  const type  = document.getElementById('rpr-type').value;
  const pass  = document.getElementById('rpr-pass').value.trim();
  const pass2 = document.getElementById('rpr-pass2').value.trim();
  const terms = document.getElementById('rpr-terms').checked;
  if (!first || !last || !biz || !email || !type) { showToast('Please fill in all required fields.'); return; }
  if (!email.includes('@')) { showToast('Please enter a valid email address.'); return; }
  if (pass.length < 8) { showToast('Password must be at least 8 characters.'); return; }
  if (pass !== pass2) { showToast('Passwords do not match.'); return; }
  if (!terms) { showToast('Please agree to the Terms & Conditions.'); return; }
  const ein = document.getElementById('rpr-ein').value.trim();
  const stax = document.getElementById('rpr-salestax').value.trim();
  const taxExempt = document.getElementById('rpr-taxexempt').checked;
  if (ein && !/^\d{2}-\d{7}$/.test(ein)) { showToast('EIN format should be XX-XXXXXXX (e.g. 12-3456789).'); return; }
  document.getElementById('rdash-name').textContent = biz;
  // Store tax info for dashboard display
  window.rpTaxInfo = { ein, stax, taxExempt };
  rpLoggedIn = true;
  document.getElementById('rp-login-state').style.display = 'none';
  document.getElementById('rp-dashboard-state').style.display = 'block';
  showToast('Restaurant account created! Welcome to DFW Disposable Business Portal.');
}

function rpLogout() {
  rpLoggedIn = false;
  document.getElementById('rp-login-state').style.display = 'block';
  document.getElementById('rp-dashboard-state').style.display = 'none';
  document.getElementById('rp-email').value = '';
  document.getElementById('rp-pass').value  = '';
  rpSwitchTab('login');
  showToast('You have been signed out.');
}

function rpPlaceOrder() {
  showPage('home');
  showToast('Browse categories and add items to your cart.');
}


// ══════════════════════════════════════
// PROMO SLIDER
// ══════════════════════════════════════
(function() {
  let current = 0;
  let total = 0;
  let timer = null;

  function init() {
    const slides = document.querySelectorAll('.promo-slide');
    total = slides.length;
    if (!total) return;
    startAuto();
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(function() { move(1); }, 3800);
  }

  window.promoNav = function(dir) {
    move(dir);
    startAuto(); // reset timer on manual nav
  };

  window.promoGoTo = function(idx) {
    goTo(idx);
    startAuto();
  };

  function move(dir) {
    const slides = document.querySelectorAll('.promo-slide');
    const dots   = document.querySelectorAll('.promo-dot');
    if (!slides.length) return;
    slides[current].classList.remove('active');
    slides[current].classList.add('exit');
    const exitIdx = current;
    setTimeout(function() {
      if (slides[exitIdx]) slides[exitIdx].classList.remove('exit');
    }, 500);
    current = (current + dir + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots.forEach(function(d, i) { d.classList.toggle('active', i === current); });
  }

  function goTo(idx) {
    const slides = document.querySelectorAll('.promo-slide');
    const dots   = document.querySelectorAll('.promo-dot');
    if (!slides.length || idx === current) return;
    slides[current].classList.remove('active');
    slides[current].classList.add('exit');
    const exitIdx = current;
    setTimeout(function() {
      if (slides[exitIdx]) slides[exitIdx].classList.remove('exit');
    }, 500);
    current = idx;
    slides[current].classList.add('active');
    dots.forEach(function(d, i) { d.classList.toggle('active', i === current); });
  }

  // Pause on hover
  document.addEventListener('DOMContentLoaded', function() {
    init();
    const wrap = document.getElementById('promo-slider');
    if (wrap) {
      wrap.addEventListener('mouseenter', function() { clearInterval(timer); });
      wrap.addEventListener('mouseleave', function() { startAuto(); });
    }
  });
})();


// ══════════════════════════════════════
// HOME HERO SLIDER
// ══════════════════════════════════════
(function() {
  const bgIcons = ['ti-package','ti-truck','ti-leaf','ti-building-restaurant','ti-building-store'];
  let heroCurrent = 0;
  let heroTotal = 5;
  let heroTimer = null;

  function heroInit() {
    heroStartAuto();
    const hero = document.getElementById('home-hero');
    if (hero) {
      hero.addEventListener('mouseenter', function() { clearInterval(heroTimer); });
      hero.addEventListener('mouseleave', function() { heroStartAuto(); });
    }
  }

  function heroStartAuto() {
    clearInterval(heroTimer);
    heroTimer = setInterval(function() { heroMove(1); }, 5000);
  }

  window.heroNav = function(dir) { heroMove(dir); heroStartAuto(); };
  window.heroGoTo = function(idx) {
    if (idx === heroCurrent) return;
    heroTransition(idx);
    heroStartAuto();
  };

  function heroMove(dir) {
    heroTransition((heroCurrent + dir + heroTotal) % heroTotal);
  }

  function heroTransition(next) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots   = document.querySelectorAll('.hero-dot');
    const count  = document.getElementById('hero-slide-count');
    const bgIcon = document.getElementById('hero-bg-icon');
    if (!slides.length) return;

    slides[heroCurrent].classList.remove('hs-active');
    slides[heroCurrent].classList.add('hs-exit');
    const prev = heroCurrent;
    setTimeout(function() {
      if (slides[prev]) slides[prev].classList.remove('hs-exit');
    }, 560);

    heroCurrent = next;
    slides[heroCurrent].classList.add('hs-active');

    dots.forEach(function(d, i) { d.classList.toggle('active', i === heroCurrent); });
    if (count) count.textContent = (heroCurrent + 1) + ' / ' + heroTotal;
    if (bgIcon) {
      bgIcon.className = 'hs-icon ti ' + bgIcons[heroCurrent];
    }
  }

  document.addEventListener('DOMContentLoaded', function() { heroInit(); });
})();