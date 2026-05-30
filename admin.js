/* DFW Disposable - Admin Panel JavaScript */
/* Generated from dfw-admin.html */

// ══════════════════════════════════════
// DATA STORE
// ══════════════════════════════════════
let products = [
  {name:'Compostable 9" Plate',sku:'EF-001',category:'Earth Friendly',price:'18.99',unit:'/cs',status:'active',desc:''},
  {name:'Biodegradable Fork',sku:'EF-002',category:'Earth Friendly',price:'12.50',unit:'/cs',status:'active',desc:''},
  {name:'Sugarcane Bowl 16oz',sku:'EF-003',category:'Earth Friendly',price:'22.00',unit:'/cs',status:'active',desc:''},
  {name:'Paper Straw 7.75"',sku:'EF-004',category:'Earth Friendly',price:'9.99',unit:'/cs',status:'active',desc:''},
  {name:'Kraft Paper Bag',sku:'EF-005',category:'Earth Friendly',price:'14.50',unit:'/cs',status:'active',desc:''},
  {name:'Bamboo Spoon',sku:'EF-006',category:'Earth Friendly',price:'13.75',unit:'/cs',status:'active',desc:''},
  {name:'Heavyweight Fork',sku:'CU-001',category:'Cutlery',price:'8.99',unit:'/cs',status:'active',desc:''},
  {name:'Heavyweight Knife',sku:'CU-002',category:'Cutlery',price:'8.99',unit:'/cs',status:'active',desc:''},
  {name:'Heavyweight Spoon',sku:'CU-003',category:'Cutlery',price:'8.99',unit:'/cs',status:'active',desc:''},
  {name:'Cutlery Kit FK&S',sku:'CU-004',category:'Cutlery',price:'15.50',unit:'/cs',status:'active',desc:''},
  {name:'Teaspoon Medium',sku:'CU-005',category:'Cutlery',price:'7.25',unit:'/cs',status:'active',desc:''},
  {name:'Soup Spoon',sku:'CU-006',category:'Cutlery',price:'9.25',unit:'/cs',status:'active',desc:''},
  {name:'8oz Hot Cup',sku:'CL-001',category:'Cups & Lids',price:'24.99',unit:'/cs',status:'active',desc:''},
  {name:'12oz Hot Cup',sku:'CL-002',category:'Cups & Lids',price:'28.99',unit:'/cs',status:'active',desc:''},
  {name:'16oz Cold Cup',sku:'CL-003',category:'Cups & Lids',price:'22.50',unit:'/cs',status:'active',desc:''},
  {name:'Flat Lid 12-16oz',sku:'CL-004',category:'Cups & Lids',price:'16.00',unit:'/cs',status:'active',desc:''},
  {name:'Dome Lid 16oz',sku:'CL-005',category:'Cups & Lids',price:'17.00',unit:'/cs',status:'active',desc:''},
  {name:'32oz Cold Cup',sku:'CL-006',category:'Cups & Lids',price:'31.99',unit:'/cs',status:'active',desc:''},
  {name:'6" Hinged Clamshell',sku:'HL-001',category:'Hinged Lid',price:'19.99',unit:'/cs',status:'active',desc:''},
  {name:'9" Hinged Clamshell',sku:'HL-002',category:'Hinged Lid',price:'24.99',unit:'/cs',status:'active',desc:''},
  {name:'3-Compartment Clam',sku:'HL-003',category:'Hinged Lid',price:'26.99',unit:'/cs',status:'active',desc:''},
  {name:'Burger Box Hinged',sku:'HL-004',category:'Hinged Lid',price:'21.00',unit:'/cs',status:'active',desc:''},
  {name:'6" Foam Plate',sku:'PB-001',category:'Plates, Bowls & Trays',price:'10.99',unit:'/cs',status:'active',desc:''},
  {name:'9" Foam Plate',sku:'PB-002',category:'Plates, Bowls & Trays',price:'14.99',unit:'/cs',status:'active',desc:''},
  {name:'10" Foam Plate',sku:'PB-003',category:'Plates, Bowls & Trays',price:'16.50',unit:'/cs',status:'active',desc:''},
  {name:'12oz Foam Bowl',sku:'PB-004',category:'Plates, Bowls & Trays',price:'13.99',unit:'/cs',status:'active',desc:''},
  {name:'Serving Tray 12x8',sku:'PB-005',category:'Plates, Bowls & Trays',price:'18.99',unit:'/cs',status:'active',desc:''},
  {name:'Beverage Napkin 1-ply',sku:'NA-001',category:'Napkins',price:'7.50',unit:'/cs',status:'active',desc:''},
  {name:'Luncheon Napkin 1-ply',sku:'NA-002',category:'Napkins',price:'9.99',unit:'/cs',status:'active',desc:''},
  {name:'Dinner Napkin 2-ply',sku:'NA-003',category:'Napkins',price:'14.99',unit:'/cs',status:'active',desc:''},
  {name:'T-Shirt Bag S 1000ct',sku:'BA-001',category:'Bags',price:'11.99',unit:'/cs',status:'active',desc:''},
  {name:'T-Shirt Bag M 1000ct',sku:'BA-002',category:'Bags',price:'13.99',unit:'/cs',status:'active',desc:''},
  {name:'T-Shirt Bag L 1000ct',sku:'BA-003',category:'Bags',price:'16.99',unit:'/cs',status:'active',desc:''},
  {name:'Paper Bag #8',sku:'BA-004',category:'Bags',price:'14.50',unit:'/cs',status:'active',desc:''},
  {name:'Plastic Wrap 18"',sku:'FW-001',category:'Food Wraps',price:'19.99',unit:'/ea',status:'active',desc:''},
  {name:'Aluminum Foil 18"',sku:'FW-002',category:'Food Wraps',price:'17.99',unit:'/ea',status:'active',desc:''},
  {name:'Deli Paper 12x12',sku:'FW-003',category:'Food Wraps',price:'12.50',unit:'/cs',status:'active',desc:''},
  {name:'Vinyl Gloves S 100ct',sku:'AP-001',category:'Disposable Apparel',price:'8.99',unit:'/bx',status:'active',desc:''},
  {name:'Vinyl Gloves M 100ct',sku:'AP-002',category:'Disposable Apparel',price:'8.99',unit:'/bx',status:'active',desc:''},
  {name:'Vinyl Gloves L 100ct',sku:'AP-003',category:'Disposable Apparel',price:'8.99',unit:'/bx',status:'active',desc:''},
  {name:'Poly Apron 28x46',sku:'AP-004',category:'Disposable Apparel',price:'14.99',unit:'/cs',status:'active',desc:''},
  {name:'Trash Liner 33gal 100ct',sku:'JA-001',category:'Janitorial',price:'19.99',unit:'/cs',status:'active',desc:''},
  {name:'Trash Liner 55gal 100ct',sku:'JA-002',category:'Janitorial',price:'26.99',unit:'/cs',status:'active',desc:''},
  {name:'Paper Towel Roll 6pk',sku:'JA-003',category:'Janitorial',price:'14.50',unit:'/cs',status:'active',desc:''},
  {name:'Toothpicks 1000ct',sku:'OT-001',category:'Other Products',price:'3.99',unit:'/bx',status:'active',desc:''},
  {name:'Pizza Box 10"',sku:'BC-001',category:'Boxes, Circles & Pads',price:'28.99',unit:'/cs',status:'active',desc:''},
  {name:'Pizza Box 12"',sku:'BC-002',category:'Boxes, Circles & Pads',price:'33.99',unit:'/cs',status:'active',desc:''},
  {name:'Pizza Box 16"',sku:'BC-003',category:'Boxes, Circles & Pads',price:'39.99',unit:'/cs',status:'active',desc:''},
  {name:'Cake Circle 10"',sku:'BC-004',category:'Boxes, Circles & Pads',price:'14.99',unit:'/cs',status:'active',desc:''},
  {name:'Black Container 8oz',sku:'BK-001',category:'Black Containers',price:'16.99',unit:'/cs',status:'active',desc:''},
  {name:'Black Container 16oz',sku:'BK-002',category:'Black Containers',price:'19.99',unit:'/cs',status:'active',desc:''},
  {name:'Black Container 32oz',sku:'BK-003',category:'Black Containers',price:'24.99',unit:'/cs',status:'active',desc:''},
  {name:'Black Clamshell 9"',sku:'BK-004',category:'Black Containers',price:'27.00',unit:'/cs',status:'active',desc:''},
  {name:'Full Size Foil Pan',sku:'FP-001',category:'Aluminum Foil Pans',price:'22.99',unit:'/cs',status:'active',desc:''},
  {name:'Half Size Foil Pan',sku:'FP-002',category:'Aluminum Foil Pans',price:'16.99',unit:'/cs',status:'active',desc:''},
  {name:'Deep Full Pan',sku:'FP-003',category:'Aluminum Foil Pans',price:'27.50',unit:'/cs',status:'active',desc:''},
  {name:'Oval Catering Tray',sku:'CT-001',category:'Catering Trays',price:'21.99',unit:'/cs',status:'active',desc:''},
  {name:'Chafing Dish Full',sku:'CT-002',category:'Catering Trays',price:'39.99',unit:'/ea',status:'active',desc:''},
  {name:'8oz Deli Container',sku:'CO-001',category:'Containers',price:'14.99',unit:'/cs',status:'active',desc:''},
  {name:'16oz Deli Container',sku:'CO-002',category:'Containers',price:'16.99',unit:'/cs',status:'active',desc:''},
  {name:'32oz Deli Container',sku:'CO-003',category:'Containers',price:'19.99',unit:'/cs',status:'active',desc:''},
  {name:'Soup Container 12oz',sku:'CO-004',category:'Containers',price:'21.99',unit:'/cs',status:'active',desc:''},
];

let promotions = [
  {name:'Summer Sale 2026',code:'SUMMER10',type:'pct',value:'10',min:'50',uses:'100',start:'2026-06-01',end:'2026-08-31',applies:'all',active:true,desc:'10% off for summer'},
  {name:'Free Delivery Special',code:'FREEDEL',type:'free',value:'0',min:'100',uses:'0',start:'2026-05-01',end:'2026-12-31',applies:'all',active:true,desc:'Free delivery promo'},
  {name:'Bulk Buyer Discount',code:'BULK15',type:'pct',value:'15',min:'300',uses:'50',start:'2026-01-01',end:'2026-12-31',applies:'all',active:false,desc:'15% off bulk orders'},
];

let adminUsers = [
  {name:'Admin User',username:'admin',email:'admin@dfwdisposable.com',role:'Super Administrator',lastLogin:'Today, 9:42 AM'},
  {name:'Maria G.',username:'mariag',email:'maria@dfwdisposable.com',role:'Product Manager',lastLogin:'Yesterday'},
];

// ══════════════════════════════════════
// LOGIN
// ══════════════════════════════════════
function doLogin(){
  const u=document.getElementById('admin-user').value.trim();
  const p=document.getElementById('admin-pass').value.trim();
  const err=document.getElementById('login-err');
  if(u==='admin'&&p==='admin123'){
    document.getElementById('login-screen').style.display='none';
    document.getElementById('admin-app').classList.remove('hidden');
    initAdmin();
  } else {
    err.style.display='flex';err.style.alignItems='center';err.style.gap='7px';
  }
}
document.addEventListener('DOMContentLoaded',function(){
  var ap=document.getElementById('admin-pass');
  if(ap) ap.addEventListener('keydown',function(e){if(e.key==='Enter')doLogin();});
});

function doLogout(){
  document.getElementById('admin-app').classList.add('hidden');
  document.getElementById('login-screen').style.display='flex';
  document.getElementById('admin-user').value='';
  document.getElementById('admin-pass').value='';
}

function initAdmin(){
  renderProducts();
  renderCategories();
  renderPricing();
  renderPromos();
  renderAdmins();
  updateCounts();
  setTimeout(initAppearance, 100);
}

// ══════════════════════════════════════
// NAVIGATION
// ══════════════════════════════════════
const sections={
  dashboard:'Dashboard',products:'All Products',categories:'Categories',
  pricing:'Pricing Manager',promotions:'Promotions',banner:'Info Banner',
  'hero-editor':'Hero Slider Editor','promo-slider-editor':'Promo Slider Editor',
  appearance:'Site Appearance',settings:'Store Settings',admins:'Admin Users'
};
const sectionIcons={
  dashboard:'ti-layout-dashboard',products:'ti-package',categories:'ti-category',
  pricing:'ti-tag',promotions:'ti-rosette-discount',banner:'ti-speakerphone',
  'hero-editor':'ti-layout-board','promo-slider-editor':'ti-carousel-horizontal',
  appearance:'ti-brush',settings:'ti-settings',admins:'ti-users'
};
function showSection(s){
  document.querySelectorAll('[id^="sec-"]').forEach(el=>el.classList.add('hidden'));
  document.getElementById('sec-'+s).classList.remove('hidden');
  document.querySelectorAll('.sb-link').forEach(el=>el.classList.remove('active'));
  document.querySelectorAll('.sb-link').forEach(el=>{
    if(el.getAttribute('onclick')&&el.getAttribute('onclick').includes("'"+s+"'"))el.classList.add('active');
  });
  document.getElementById('page-title').innerHTML=`<i class="ti ${sectionIcons[s]}"></i>${sections[s]}`;
  const addBtn=document.getElementById('topbar-add-btn');
  const addLabel=document.getElementById('topbar-add-label');
  if(s==='products'){addBtn.style.display='flex';addLabel.textContent='Add Product';}
  else if(s==='promotions'){addBtn.style.display='flex';addLabel.textContent='New Promotion';}
  else if(s==='categories'){addBtn.style.display='flex';addLabel.textContent='Add Category';}
  else if(s==='appearance'){addBtn.style.display='flex';addLabel.textContent='Save & Apply'; addBtn.setAttribute('onclick','saveAppearance()');}
  else{addBtn.style.display='none';addBtn.setAttribute('onclick','openAddModal()');}
}
function openAddModal(){
  if(document.getElementById('sec-promotions').classList.contains('hidden')===false){openAddPromo();return;}
  if(document.getElementById('sec-categories').classList.contains('hidden')===false){openAddCatModal();return;}
  openProductModal();
}

// ══════════════════════════════════════
// PRODUCTS
// ══════════════════════════════════════
function updateCounts(){
  const active=products.filter(p=>p.status==='active').length;
  document.getElementById('sb-prod-count').textContent=products.length;
  document.getElementById('dash-total-prod').textContent=products.length;
  document.getElementById('dash-total-promo').textContent=promotions.filter(p=>p.active).length;
  document.getElementById('sb-promo-count').textContent=promotions.filter(p=>p.active).length;
}

function renderProducts(list){
  const data=list||products;
  const tbody=document.getElementById('prod-tbody');
  if(!data.length){tbody.innerHTML=`<tr><td colspan="6"><div class="empty-state"><i class="ti ti-package-off"></i><p>No products found</p></div></td></tr>`;return;}
  tbody.innerHTML=data.map((p,i)=>{
    const idx=list?products.indexOf(p):i;
    return `<tr>
      <td style="font-weight:600;">${p.name}</td>
      <td><span class="sku-badge">${p.sku}</span></td>
      <td>${p.category}</td>
      <td><span class="price-tag">$${p.price}${p.unit}</span></td>
      <td><span class="status-${p.status}">${p.status==='active'?'Active':'Inactive'}</span></td>
      <td><div class="action-btns">
        <button class="action-btn ab-edit" onclick="editProduct(${idx})"><i class="ti ti-edit"></i>Edit</button>
        <button class="action-btn ab-toggle" onclick="toggleProduct(${idx})">${p.status==='active'?'Deactivate':'Activate'}</button>
        <button class="action-btn ab-del" onclick="deleteProduct(${idx})"><i class="ti ti-trash"></i></button>
      </div></td>
    </tr>`;
  }).join('');
}

function filterProducts(){
  const q=document.getElementById('prod-search').value.toLowerCase();
  const cat=document.getElementById('prod-cat-filter').value;
  const status=document.getElementById('prod-status-filter').value;
  const filtered=products.filter(p=>{
    const matchQ=!q||(p.name.toLowerCase().includes(q)||p.sku.toLowerCase().includes(q));
    const matchCat=!cat||p.category===cat;
    const matchStatus=!status||p.status===status;
    return matchQ&&matchCat&&matchStatus;
  });
  renderProducts(filtered);
}

function openProductModal(idx){
  document.getElementById('prod-edit-idx').value=idx!==undefined?idx:'';
  document.getElementById('modal-prod-title').textContent=idx!==undefined?'Edit Product':'Add New Product';
  if(idx!==undefined){
    const p=products[idx];
    document.getElementById('prod-name').value=p.name;
    document.getElementById('prod-sku').value=p.sku;
    document.getElementById('prod-cat').value=p.category;
    document.getElementById('prod-price').value=p.price;
    document.getElementById('prod-unit').value=p.unit;
    document.getElementById('prod-status').value=p.status;
    document.getElementById('prod-desc').value=p.desc||'';
    document.getElementById('prod-notes').value=p.notes||'';
  } else {
    document.getElementById('prod-name').value='';
    document.getElementById('prod-sku').value='';
    document.getElementById('prod-cat').value='';
    document.getElementById('prod-price').value='';
    document.getElementById('prod-unit').value='/cs';
    document.getElementById('prod-status').value='active';
    document.getElementById('prod-desc').value='';
    document.getElementById('prod-notes').value='';
  }
  document.getElementById('modal-product').classList.remove('hidden');
}
function editProduct(i){openProductModal(i);}

function saveProduct(){
  const name=document.getElementById('prod-name').value.trim();
  const sku=document.getElementById('prod-sku').value.trim();
  const cat=document.getElementById('prod-cat').value;
  const price=document.getElementById('prod-price').value.trim();
  const unit=document.getElementById('prod-unit').value.trim()||'/cs';
  const status=document.getElementById('prod-status').value;
  const desc=document.getElementById('prod-desc').value.trim();
  const notes=document.getElementById('prod-notes').value.trim();
  if(!name||!sku||!cat||!price){showToast('Please fill in all required fields.','error');return;}
  const idx=document.getElementById('prod-edit-idx').value;
  if(idx!==''){
    products[parseInt(idx)]={name,sku,category:cat,price,unit,status,desc,notes};
    showToast('Product updated successfully!','success');
    addActivity(`Product <b>${name}</b> updated`,'blue');
  } else {
    products.push({name,sku,category:cat,price,unit,status,desc,notes});
    showToast('Product added successfully!','success');
    addActivity(`New product <b>${name}</b> added to ${cat}`,'green');
  }
  closeModal('modal-product');
  renderProducts();
  renderPricing();
  renderCategories();
  updateCounts();
}

function toggleProduct(i){
  products[i].status=products[i].status==='active'?'inactive':'active';
  showToast(`Product ${products[i].status==='active'?'activated':'deactivated'}.`,'success');
  addActivity(`Product <b>${products[i].name}</b> ${products[i].status}`,'orange');
  renderProducts();updateCounts();
}
function deleteProduct(i){
  if(!confirm(`Delete "${products[i].name}"? This cannot be undone.`))return;
  const name=products[i].name;
  products.splice(i,1);
  showToast('Product deleted.','success');
  addActivity(`Product <b>${name}</b> deleted`,'red');
  renderProducts();renderPricing();renderCategories();updateCounts();
}

// ══════════════════════════════════════
// CATEGORIES
// ══════════════════════════════════════
const categoryIcons={'Earth Friendly':'ti-leaf','Cutlery':'ti-tools-kitchen','Cups & Lids':'ti-cup','Hinged Lid':'ti-box','Plates, Bowls & Trays':'ti-circle','Napkins':'ti-layers-intersect','Bags':'ti-shopping-bag','Food Wraps':'ti-package','Disposable Apparel':'ti-shirt','Janitorial':'ti-wash','Other Products':'ti-dots-circle-horizontal','Boxes, Circles & Pads':'ti-archive','Black Containers':'ti-square','Aluminum Foil Pans':'ti-separator-horizontal','Catering Trays':'ti-table','Containers':'ti-layout-2'};

function renderCategories(){
  const cats={};
  products.forEach(p=>{cats[p.category]=(cats[p.category]||0)+1;});
  const allCats=Object.keys(categoryIcons);
  allCats.forEach(c=>{if(!cats[c])cats[c]=0;});
  const grid=document.getElementById('cat-admin-grid');
  grid.innerHTML=allCats.map(c=>`
    <div class="cat-admin-card">
      <div class="cat-admin-ico"><i class="ti ${categoryIcons[c]||'ti-folder'}"></i></div>
      <div class="cat-admin-info">
        <div class="cat-name">${c}</div>
        <div class="cat-count">${cats[c]||0} products</div>
      </div>
      <button class="cat-manage-btn" onclick="showSection('products');setTimeout(()=>{document.getElementById('prod-cat-filter').value='${c}';filterProducts();},100)">Manage</button>
    </div>
  `).join('');
}

function openAddCatModal(){document.getElementById('modal-cat').classList.remove('hidden');}
function saveCat(){
  const name=document.getElementById('cat-name').value.trim();
  if(!name){showToast('Category name required.','error');return;}
  showToast(`Category "${name}" added!`,'success');
  closeModal('modal-cat');
}

// ══════════════════════════════════════
// PRICING
// ══════════════════════════════════════
function renderPricing(list){
  const data=list||products;
  const tbody=document.getElementById('price-tbody');
  tbody.innerHTML=data.map((p,i)=>{
    const idx=list?products.indexOf(p):i;
    return `<tr>
      <td style="font-weight:600;">${p.name}</td>
      <td><span class="sku-badge">${p.sku}</span></td>
      <td>${p.category}</td>
      <td><span class="price-tag">$${p.price}${p.unit}</span></td>
      <td><div class="input-prefix" style="max-width:130px;"><span>$</span><input type="number" step="0.01" value="${p.price}" id="price-input-${idx}" style="width:70px;" onchange="markPriceChanged(${idx},this.value)"/></div></td>
      <td><input type="text" value="${p.unit}" id="unit-input-${idx}" style="border:1px solid var(--border);border-radius:6px;padding:6px 8px;font-size:12px;width:60px;background:var(--bg);outline:none;" placeholder="/cs"/></td>
    </tr>`;
  }).join('');
}

function filterPricing(){
  const q=document.getElementById('price-search').value.toLowerCase();
  const cat=document.getElementById('price-cat-filter').value;
  const filtered=products.filter(p=>{
    return(!q||p.name.toLowerCase().includes(q)||p.sku.toLowerCase().includes(q))&&(!cat||p.category===cat);
  });
  renderPricing(filtered);
}

function markPriceChanged(idx,val){products[idx].price=parseFloat(val).toFixed(2);}

function savePricing(){
  products.forEach((p,i)=>{
    const inp=document.getElementById('price-input-'+i);
    const unitInp=document.getElementById('unit-input-'+i);
    if(inp)p.price=parseFloat(inp.value).toFixed(2);
    if(unitInp)p.unit=unitInp.value||'/cs';
  });
  showToast('All prices saved successfully!','success');
  addActivity('Bulk price update saved for all products','blue');
  renderProducts();
}

function applyBulkPrice(){document.getElementById('modal-bulk').classList.remove('hidden');}
function applyBulkPriceConfirm(){
  const cat=document.getElementById('bulk-cat').value;
  const type=document.getElementById('bulk-type').value;
  const amount=parseFloat(document.getElementById('bulk-amount').value)||0;
  products.forEach(p=>{
    if(cat!=='all'&&p.category!==cat)return;
    let price=parseFloat(p.price);
    if(type==='increase')price=price*(1+amount/100);
    else if(type==='decrease')price=price*(1-amount/100);
    else if(type==='flat-increase')price+=amount;
    else if(type==='flat-decrease')price=Math.max(0,price-amount);
    p.price=price.toFixed(2);
  });
  closeModal('modal-bulk');
  showToast(`Bulk price adjustment applied!`,'success');
  addActivity(`Bulk price ${type} of ${amount} applied to ${cat==='all'?'all products':cat}`,'orange');
  renderPricing();renderProducts();
}

// ══════════════════════════════════════
// PROMOTIONS
// ══════════════════════════════════════
function renderPromos(){
  const grid=document.getElementById('promo-grid');
  if(!promotions.length){grid.innerHTML=`<div class="empty-state"><i class="ti ti-rosette-discount-off"></i><p>No promotions yet. Create your first one!</p></div>`;return;}
  grid.innerHTML=promotions.map((p,i)=>{
    const typeIcon={'pct':'ti-percentage','flat':'ti-currency-dollar','free':'ti-truck'}[p.type]||'ti-tag';
    const dispVal=p.type==='pct'?`${p.value}% OFF`:p.type==='flat'?`$${p.value} OFF`:'FREE DEL';
    return `<div class="promo-card">
      <div class="promo-card-top">
        <div class="promo-ico type-${p.type}"><i class="ti ${typeIcon}"></i></div>
        <div class="promo-info">
          <div class="promo-name">${p.name}</div>
          <span class="promo-code">${p.code}</span>
          <div style="margin-top:6px;font-size:11px;color:var(--gray);">Min: $${p.min||'0'} &nbsp;•&nbsp; ${p.uses==='0'||!p.uses?'Unlimited':'Max '+p.uses+' uses'}</div>
          ${p.end?`<div style="font-size:11px;color:var(--gray);margin-top:2px;">Expires: ${p.end}</div>`:''}
        </div>
        <div class="promo-value">${dispVal}</div>
      </div>
      <div class="promo-card-bot">
        <div class="promo-meta"><span class="status-${p.active?'active':'inactive'}">${p.active?'Active':'Inactive'}</span></div>
        <div class="promo-actions">
          <button class="action-btn ab-edit" onclick="editPromo(${i})"><i class="ti ti-edit"></i>Edit</button>
          <button class="action-btn ab-toggle" onclick="togglePromo(${i})">${p.active?'Pause':'Activate'}</button>
          <button class="action-btn ab-del" onclick="deletePromo(${i})"><i class="ti ti-trash"></i></button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function openAddPromo(idx){
  document.getElementById('promo-edit-idx').value=idx!==undefined?idx:'';
  document.getElementById('modal-promo-title').textContent=idx!==undefined?'Edit Promotion':'New Promotion';
  if(idx!==undefined){
    const p=promotions[idx];
    document.getElementById('promo-name').value=p.name;
    document.getElementById('promo-code').value=p.code;
    document.getElementById('promo-type').value=p.type;
    document.getElementById('promo-val').value=p.value;
    document.getElementById('promo-min').value=p.min||'';
    document.getElementById('promo-uses').value=p.uses||'';
    document.getElementById('promo-start').value=p.start||'';
    document.getElementById('promo-end').value=p.end||'';
    document.getElementById('promo-applies').value=p.applies||'all';
    document.getElementById('promo-desc').value=p.desc||'';
    document.getElementById('promo-active').checked=p.active;
  } else {
    ['promo-name','promo-code','promo-val','promo-min','promo-uses','promo-start','promo-end','promo-desc'].forEach(id=>document.getElementById(id).value='');
    document.getElementById('promo-type').value='pct';
    document.getElementById('promo-applies').value='all';
    document.getElementById('promo-active').checked=true;
  }
  updatePromoTypeUI();
  document.getElementById('modal-promo').classList.remove('hidden');
}
function editPromo(i){openAddPromo(i);}

function updatePromoTypeUI(){
  const type=document.getElementById('promo-type').value;
  const vg=document.getElementById('promo-val-group');
  const vp=document.getElementById('promo-val-prefix');
  if(type==='free'){vg.style.opacity='.4';document.getElementById('promo-val').value='0';vp.textContent='$';}
  else{vg.style.opacity='1';vp.textContent=type==='pct'?'%':'$';}
}

function savePromo(){
  const name=document.getElementById('promo-name').value.trim();
  const code=document.getElementById('promo-code').value.trim().toUpperCase();
  const type=document.getElementById('promo-type').value;
  const value=document.getElementById('promo-val').value.trim();
  if(!name||!code){showToast('Name and code are required.','error');return;}
  const promo={
    name,code,type,value,
    min:document.getElementById('promo-min').value,
    uses:document.getElementById('promo-uses').value,
    start:document.getElementById('promo-start').value,
    end:document.getElementById('promo-end').value,
    applies:document.getElementById('promo-applies').value,
    desc:document.getElementById('promo-desc').value,
    active:document.getElementById('promo-active').checked,
  };
  const idx=document.getElementById('promo-edit-idx').value;
  if(idx!==''){promotions[parseInt(idx)]=promo;showToast('Promotion updated!','success');}
  else{promotions.push(promo);showToast('Promotion created!','success');addActivity(`New promotion <b>${code}</b> created`,'blue');}
  closeModal('modal-promo');
  renderPromos();updateCounts();
}

function togglePromo(i){
  promotions[i].active=!promotions[i].active;
  showToast(`Promotion ${promotions[i].active?'activated':'paused'}.`,'success');
  renderPromos();updateCounts();
}
function deletePromo(i){
  if(!confirm('Delete this promotion?'))return;
  promotions.splice(i,1);
  showToast('Promotion deleted.','success');
  renderPromos();updateCounts();
}

// ══════════════════════════════════════
// BANNER
// ══════════════════════════════════════
function saveBanner(){
  showToast('Banner saved & live on site!','success');
  addActivity('Site banner updated','orange');
}
function previewBanner(){
  const b1=document.getElementById('ban1').value;
  const b2=document.getElementById('ban2').value;
  document.getElementById('banner-preview').innerHTML=`
    <span style="color:#ccc;font-size:11px;display:flex;align-items:center;gap:5px;"><span style="color:var(--red);font-size:14px;">●</span>${b1}</span>
    <span style="color:#ccc;font-size:11px;display:flex;align-items:center;gap:5px;"><span style="color:var(--red);font-size:14px;">●</span>${b2}</span>
  `;
  showToast('Banner preview updated.','success');
}

// ══════════════════════════════════════
// ADMIN USERS
// ══════════════════════════════════════
function renderAdmins(){
  const tbody=document.getElementById('admins-tbody');
  tbody.innerHTML=adminUsers.map((a,i)=>`
    <tr>
      <td style="font-weight:600;">${a.name}</td>
      <td><span class="sku-badge">@${a.username}</span></td>
      <td>${a.email}</td>
      <td><span class="status-active">${a.role}</span></td>
      <td style="color:var(--gray);font-size:12px;">${a.lastLogin}</td>
      <td><div class="action-btns">
        <button class="action-btn ab-edit" onclick="showToast('Edit admin coming soon','success')"><i class="ti ti-edit"></i>Edit</button>
        ${i>0?`<button class="action-btn ab-del" onclick="deleteAdmin(${i})"><i class="ti ti-trash"></i></button>`:'<span style="font-size:11px;color:var(--gray);">Protected</span>'}
      </div></td>
    </tr>
  `).join('');
}
function openAddAdminModal(){document.getElementById('modal-admin').classList.remove('hidden');}
function saveAdmin(){
  const name=document.getElementById('new-admin-name').value.trim();
  const user=document.getElementById('new-admin-user').value.trim();
  const email=document.getElementById('new-admin-email').value.trim();
  const role=document.getElementById('new-admin-role').value;
  const pass=document.getElementById('new-admin-pass').value.trim();
  if(!name||!user||!email||!pass){showToast('All fields required.','error');return;}
  if(pass.length<8){showToast('Password must be 8+ characters.','error');return;}
  adminUsers.push({name,username:user,email,role,lastLogin:'Never'});
  closeModal('modal-admin');
  renderAdmins();
  showToast(`Admin "${name}" added.`,'success');
}
function deleteAdmin(i){
  if(!confirm(`Remove admin "${adminUsers[i].name}"?`))return;
  adminUsers.splice(i,1);renderAdmins();showToast('Admin removed.','success');
}

// ══════════════════════════════════════
// SITE APPEARANCE
// ══════════════════════════════════════
let bannerBgColor = '#1c1c1c';

function livePreview(){
  const badge   = document.getElementById('ap-logo-badge')?.value || 'DFW';
  const name    = document.getElementById('ap-logo-name')?.value  || 'DISPOSABLE';
  const sub     = document.getElementById('ap-logo-sub')?.value   || 'PACKAGING & SUPPLY CO.';
  const hColor  = document.getElementById('ap-header-color')?.value || '#c8181e';
  const bBg     = document.getElementById('ap-badge-color')?.value  || '#ffffff';
  const bTxt    = document.getElementById('ap-badge-text-color')?.value || '#c8181e';
  const phone   = document.getElementById('ap-phone')?.value || '(469) 927-9927';
  const showPh  = document.getElementById('ap-show-phone')?.checked;
  const n1 = document.getElementById('nav-l1')?.value || 'Home';
  const n2 = document.getElementById('nav-l2')?.value || 'Custom Products';
  const n3 = document.getElementById('nav-l3')?.value || 'Delivery';
  const n4 = document.getElementById('nav-l4')?.value || 'Contact Us';
  const n5 = document.getElementById('nav-l5')?.value || 'Hours';
  const n6 = document.getElementById('nav-l6')?.value || 'About Us';
  const n7 = document.getElementById('nav-l7')?.value || 'Returns';

  // Update preview elements
  const prevHeader = document.getElementById('prev-header');
  if(prevHeader) prevHeader.style.background = hColor;
  const prevNav = document.getElementById('prev-nav');
  if(prevNav) prevNav.style.background = hColor;

  const prevBadge = document.getElementById('prev-logo-badge');
  if(prevBadge){ prevBadge.textContent = badge; prevBadge.style.background = bBg; prevBadge.style.color = bTxt; }

  const prevL1 = document.getElementById('prev-logo-l1');
  if(prevL1) prevL1.textContent = name;
  const prevL2 = document.getElementById('prev-logo-l2');
  if(prevL2) prevL2.textContent = sub;

  const prevPh = document.getElementById('prev-phone');
  if(prevPh){ prevPh.textContent = phone; prevPh.style.display = showPh ? 'block' : 'none'; }

  const navIds = ['prev-nav-home','prev-nav-custom','prev-nav-delivery','prev-nav-contact','prev-nav-hours','prev-nav-about','prev-nav-returns'];
  const navVals = [n1,n2,n3,n4,n5,n6,n7];
  navIds.forEach((id,i)=>{ const el=document.getElementById(id); if(el) el.textContent = navVals[i]; });

  // Sync hex input
  document.getElementById('ap-header-color-hex').value = hColor;
  document.getElementById('ap-badge-color-hex').value  = bBg;
  document.getElementById('ap-badge-text-hex').value   = bTxt;

  // Update config output
  updateConfigOutput();
}

function syncColor(colorId, hexId){
  const hex = document.getElementById(hexId)?.value;
  if(hex && /^#[0-9A-Fa-f]{6}$/.test(hex)){
    const el = document.getElementById(colorId);
    if(el) el.value = hex;
  }
}

function setHeaderColor(color){
  const hc = document.getElementById('ap-header-color');
  const hh = document.getElementById('ap-header-color-hex');
  if(hc) hc.value = color;
  if(hh) hh.value = color;
  // Also auto-set badge text to match header for contrast
  const badgeTxt = document.getElementById('ap-badge-text-color');
  const badgeTxtH = document.getElementById('ap-badge-text-hex');
  if(badgeTxt){ badgeTxt.value = color; }
  if(badgeTxtH){ badgeTxtH.value = color; }
  livePreview();
}

function setBannerBg(color, label){
  bannerBgColor = color;
  const lbl = document.getElementById('banner-bg-label');
  if(lbl) lbl.textContent = 'Currently: ' + label;
  showToast('Info banner background set to ' + label,'success');
}

function updateConfigOutput(){
  const badge  = document.getElementById('ap-logo-badge')?.value || 'DFW';
  const name   = document.getElementById('ap-logo-name')?.value  || 'DISPOSABLE';
  const sub    = document.getElementById('ap-logo-sub')?.value   || 'PACKAGING & SUPPLY CO.';
  const hColor = document.getElementById('ap-header-color')?.value || '#c8181e';
  const bBg    = document.getElementById('ap-badge-color')?.value  || '#ffffff';
  const bTxt   = document.getElementById('ap-badge-text-color')?.value || '#c8181e';
  const phone  = document.getElementById('ap-phone')?.value || '(469) 927-9927';
  const title  = document.getElementById('ap-page-title')?.value || 'DFW Disposable';
  const footer = document.getElementById('ap-footer-name')?.value || 'DFW Disposable';
  const n1=document.getElementById('nav-l1')?.value||'Home';
  const n2=document.getElementById('nav-l2')?.value||'Custom Products';
  const n3=document.getElementById('nav-l3')?.value||'Delivery';
  const n4=document.getElementById('nav-l4')?.value||'Contact Us';
  const n5=document.getElementById('nav-l5')?.value||'Hours';
  const n6=document.getElementById('nav-l6')?.value||'About Us';
  const n7=document.getElementById('nav-l7')?.value||'Returns';

  const out = document.getElementById('config-output');
  if(out) out.textContent =
`/* DFW Disposable — Site Appearance Config */
/* Generated: ${new Date().toLocaleString()} */

/* ── Colors ── */
--header-color:        ${hColor};
--logo-badge-bg:       ${bBg};
--logo-badge-text:     ${bTxt};

/* ── Logo & Name ── */
--logo-badge:          "${badge}";
--logo-name:           "${name}";
--logo-subtitle:       "${sub}";
--page-title:          "${title}";
--footer-name:         "${footer}";

/* ── Phone ── */
--header-phone:        "${phone}";

/* ── Nav Labels ── */
--nav-1: "${n1}"; --nav-2: "${n2}"; --nav-3: "${n3}";
--nav-4: "${n4}"; --nav-5: "${n5}"; --nav-6: "${n6}";
--nav-7: "${n7}";`;
}

function previewAppearance(){
  livePreview();
  showToast('Preview updated in the header preview above!','success');
}

function saveAppearance(){
  livePreview();
  const badge  = document.getElementById('ap-logo-badge')?.value || 'DFW';
  const name   = document.getElementById('ap-logo-name')?.value  || 'DISPOSABLE';
  const hColor = document.getElementById('ap-header-color')?.value || '#c8181e';
  const phone  = document.getElementById('ap-phone')?.value || '(469) 927-9927';
  // Also update the admin sidebar to reflect the brand
  const sbBadge = document.querySelector('.sb-logo .badge');
  if(sbBadge) sbBadge.textContent = badge;

  addActivity(`Site appearance updated — logo: <b>${badge} ${name}</b>, color: <b>${hColor}</b>`,'blue');
  showToast('Appearance saved! Click "View Site" to see live changes.','success');
}

function copyConfig(){
  const out = document.getElementById('config-output')?.textContent || '';
  navigator.clipboard.writeText(out).then(()=>showToast('Config copied to clipboard!','success')).catch(()=>showToast('Copy failed — select and copy manually.','error'));
}

function saveBusinessInfo(){
  const name  = document.getElementById('s-bizname')?.value;
  const phone = document.getElementById('s-phone')?.value;
  addActivity(`Business info updated — <b>${name}</b>`,'green');
  showToast('Business information saved!','success');
}

function saveDeliverySettings(){
  const min = document.getElementById('s-delmin')?.value;
  addActivity(`Delivery settings updated — free delivery min: <b>$${min}</b>`,'orange');
  showToast('Delivery settings saved!','success');
}

// ── Initialize appearance preview on load
function initAppearance(){ livePreview(); }
function addActivity(text,color){
  const log=document.getElementById('activity-log');
  const entry=document.createElement('div');entry.className='log-item';
  entry.innerHTML=`<div class="log-dot ${color}"></div><div><div class="log-text">${text}</div><div class="log-time">Just now</div></div>`;
  log.insertBefore(entry,log.firstChild);
  if(log.children.length>10)log.removeChild(log.lastChild);
}

// ══════════════════════════════════════
// MODALS / TOAST
// ══════════════════════════════════════
function closeModal(id){document.getElementById(id).classList.add('hidden');}
document.querySelectorAll('.modal-bg').forEach(bg=>{
  bg.addEventListener('click',e=>{if(e.target===bg)bg.classList.add('hidden');});
});

let toastTimer;
function showToast(msg,type='success'){
  const t=document.getElementById('toast');
  const ic=document.getElementById('toast-icon');
  document.getElementById('toast-msg').textContent=msg;
  t.className='toast show '+(type==='error'?'error':'success');
  ic.className=type==='error'?'ti ti-alert-circle':'ti ti-check';
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>t.classList.remove('show'),3200);
}

// ══════════════════════════════════════
// HERO SLIDER EDITOR
// ══════════════════════════════════════
const heroGradients = [
  'linear-gradient(135deg,#1c1c1c,#3a0a0c)',
  'linear-gradient(135deg,#0a1628,#1d3a6a)',
  'linear-gradient(135deg,#0a2010,#1a5c30)',
  'linear-gradient(135deg,#1a0a28,#4a1a6e)',
  'linear-gradient(135deg,#1c1008,#6e3a0a)',
  'linear-gradient(135deg,#0a1818,#0a4a4a)',
  'linear-gradient(135deg,#1a1208,#5a4a0a)',
  'linear-gradient(135deg,#180818,#4a0a3a)',
];

let heroSlides = [
  {title:'Your <span>\#1 Source</span> for Disposable Products',badge:'BRAND',sub:'Serving restaurants, bakeries, schools & businesses across the DFW Metroplex since 1993.',tag1:'🏪 Will-Call Available',tag2:'🚚 Free DFW Delivery $150+',tag3:'📦 Bulk Pricing',btn1:'Call Us Now',btn1action:'contact',btn2:'Delivery Info',btn2action:'delivery',bg:'gradient',gradIdx:0,accent:'#ff8888',img:''},
  {title:'<span>Free Delivery</span> Across the DFW Metroplex',badge:'FREE DELIVERY',sub:'Order $150 or more and we deliver straight to your business — Dallas, Fort Worth, Arlington & beyond.',tag1:'📍 Dallas & Fort Worth',tag2:'📍 Arlington & Irving',tag3:'📍 Plano & Frisco',btn1:'View Delivery Zones',btn1action:'delivery',btn2:'Get a Quote',btn2action:'contact',bg:'gradient',gradIdx:1,accent:'#88bbff',img:''},
  {title:'Go <span>Eco-Friendly</span> Without Compromise',badge:'ECO PRODUCTS',sub:'Compostable plates, biodegradable bags, bamboo cutlery & more at prices that make sense.',tag1:'🌿 Compostable',tag2:'♻️ Biodegradable',tag3:'🌱 Bamboo Options',btn1:'Shop Eco Products',btn1action:'cat-earth-friendly',btn2:'Get Bulk Pricing',btn2action:'contact',bg:'gradient',gradIdx:2,accent:'#88ffbb',img:''},
  {title:'Restaurant & Business <span>Accounts Available</span>',badge:'RESTAURANT DEAL',sub:'Sign up for a restaurant account and unlock 5% off every order, weekly standing orders & priority delivery.',tag1:'💰 5% Account Discount',tag2:'🗓️ Weekly Orders',tag3:'🚚 Priority Delivery',btn1:'Open Restaurant Account',btn1action:'restaurant',btn2:'Talk to Us',btn2action:'contact',bg:'gradient',gradIdx:3,accent:'#cc88ff',img:''},
  {title:'Custom Printed <span>Cups, Bags & Boxes</span>',badge:'CUSTOM PRODUCTS',sub:'Put your logo on cups, bags, pizza boxes & more. Low minimums, fast turnaround, professional design.',tag1:'🖨️ Custom Printing',tag2:'📦 Low Minimums',tag3:'⚡ Fast Turnaround',btn1:'Get Custom Quote',btn1action:'custom',btn2:'Email Us',btn2action:'contact',bg:'gradient',gradIdx:4,accent:'#ffcc88',img:''},
];
let heroEditIdx = -1;
let heroCurrentGrad = 0;
let heroCurrentBgMode = 'gradient';

function renderHeroSlideList() {
  const list = document.getElementById('hero-slide-list');
  if(!list) return;
  list.innerHTML = heroSlides.map((s,i) => {
    const bgStyle = s.bg==='image' && s.img ? `background:url('${s.img}') center/cover no-repeat` : `background:${heroGradients[s.gradIdx||0]}`;
    const title = s.title.replace(/<[^>]+>/g,'').substring(0,28) + (s.title.length>28?'…':'');
    return `<div class="slide-card ${heroEditIdx===i?'active-card':''}" onclick="heroSelectSlide(${i})">
      <div class="slide-card-thumb" style="${bgStyle};">
        <div class="thumb-overlay"><i class="ti ti-layout-board" style="font-size:22px;color:rgba(255,255,255,.5);"></i></div>
      </div>
      <div class="slide-card-info">
        <div class="slide-card-title">Slide ${i+1}: ${title}</div>
        <div class="slide-card-actions">
          <button class="sca-btn" onclick="event.stopPropagation();heroMoveSlide(${i},-1)" title="Move up"><i class="ti ti-arrow-up"></i></button>
          <button class="sca-btn" onclick="event.stopPropagation();heroMoveSlide(${i},1)" title="Move down"><i class="ti ti-arrow-down"></i></button>
          <button class="sca-btn del" onclick="event.stopPropagation();heroDeleteSlide(${i})" title="Delete"><i class="ti ti-trash"></i></button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function heroSelectSlide(i) {
  heroEditIdx = i;
  const s = heroSlides[i];
  document.getElementById('hero-edit-no-selection').style.display = 'none';
  document.getElementById('hero-edit-form').style.display = 'block';
  document.getElementById('hero-edit-idx').value = i;
  document.getElementById('he-title').value = s.title.replace(/<[^>]+>/g,'');
  document.getElementById('he-badge').value = s.badge||'';
  document.getElementById('he-sub').value = s.sub||'';
  document.getElementById('he-tag1').value = s.tag1||'';
  document.getElementById('he-tag2').value = s.tag2||'';
  document.getElementById('he-tag3').value = s.tag3||'';
  document.getElementById('he-btn1').value = s.btn1||'';
  document.getElementById('he-btn1-action').value = s.btn1action||'contact';
  document.getElementById('he-btn2').value = s.btn2||'';
  document.getElementById('he-btn2-action').value = s.btn2action||'delivery';
  document.getElementById('he-accent').value = s.accent||'#ff8888';
  document.getElementById('he-accent-hex').value = s.accent||'#ff8888';
  heroCurrentGrad = s.gradIdx||0;
  heroCurrentBgMode = s.bg||'gradient';
  setHeroBgMode(heroCurrentBgMode);
  // highlight selected swatch
  document.querySelectorAll('#he-grad-swatches .color-swatch').forEach((sw,idx)=>{
    sw.classList.toggle('selected', idx===heroCurrentGrad);
  });
  heroLiveUpdate();
  renderHeroSlideList();
}

function heroLiveUpdate() {
  const title  = document.getElementById('he-title')?.value||'';
  const badge  = document.getElementById('he-badge')?.value||'';
  const sub    = document.getElementById('he-sub')?.value||'';
  const tag1   = document.getElementById('he-tag1')?.value||'';
  const tag2   = document.getElementById('he-tag2')?.value||'';
  const tag3   = document.getElementById('he-tag3')?.value||'';
  const accent = document.getElementById('he-accent')?.value||'#ff8888';
  const preview = document.getElementById('hero-live-preview');
  if(!preview) return;
  if(heroCurrentBgMode==='gradient') preview.style.background = heroGradients[heroCurrentGrad];
  document.getElementById('hprev-badge').innerHTML = `<i class="ti ti-tag" style="font-size:11px;"></i> ${badge||'OFFER'}`;
  document.getElementById('hprev-title').innerHTML = title.replace(/\*(.*?)\*/g,`<span style="color:${accent}">$1</span>`);
  document.getElementById('hprev-sub').textContent = sub;
  const tagsEl = document.getElementById('hprev-tags');
  tagsEl.innerHTML = [tag1,tag2,tag3].filter(Boolean).map(t=>`<span class="sp-tag">${t}</span>`).join('');
}

function syncHeroAccent() {
  const hex = document.getElementById('he-accent-hex')?.value;
  if(hex && /^#[0-9A-Fa-f]{6}$/.test(hex)) {
    document.getElementById('he-accent').value = hex;
    heroLiveUpdate();
  }
}

function setHeroBgMode(mode) {
  heroCurrentBgMode = mode;
  document.getElementById('he-gradient-opts').style.display = mode==='gradient'?'block':'none';
  document.getElementById('he-image-opts').style.display = mode==='image'?'block':'none';
  document.getElementById('he-mode-gradient').className = 'tb-btn' + (mode==='gradient'?' tb-btn-red':'');
  document.getElementById('he-mode-image').className = 'tb-btn' + (mode==='image'?' tb-btn-red':'');
}

function selectHeroGrad(idx, el) {
  heroCurrentGrad = idx;
  document.querySelectorAll('#he-grad-swatches .color-swatch').forEach(sw=>sw.classList.remove('selected'));
  el.classList.add('selected');
  heroLiveUpdate();
}

function handleHeroImgUpload(input) {
  if(!input.files||!input.files[0]) return;
  processHeroImg(input.files[0]);
}
function handleHeroImgDrop(event) {
  event.preventDefault();
  document.getElementById('he-img-dropzone').classList.remove('drag-over');
  if(event.dataTransfer.files[0]) processHeroImg(event.dataTransfer.files[0]);
}
function processHeroImg(file) {
  if(file.size > 5*1024*1024) { showToast('Image too large (max 5MB)','error'); return; }
  const reader = new FileReader();
  reader.onload = function(e) {
    const src = e.target.result;
    const strip = document.getElementById('he-img-strip');
    strip.innerHTML = `<div class="img-preview-item selected"><img src="${src}" /><button class="ipi-del" onclick="clearHeroImg()"><i class="ti ti-x"></i></button></div>`;
    const preview = document.getElementById('hero-live-preview');
    if(preview) { preview.style.background = `url('${src}') center/cover no-repeat`; preview.style.backgroundBlendMode='overlay'; }
    const imgWrap = document.getElementById('hprev-img-wrap');
    if(imgWrap) imgWrap.innerHTML = `<img src="${src}" class="sp-img" style="width:90px;height:90px;border-radius:8px;object-fit:cover;opacity:.7;"/>`;
    if(heroEditIdx>=0) heroSlides[heroEditIdx].img = src;
    document.getElementById('he-img-dropzone').style.display='none';
    showToast('Banner image uploaded!','success');
  };
  reader.readAsDataURL(file);
}
function clearHeroImg() {
  document.getElementById('he-img-strip').innerHTML='';
  document.getElementById('he-img-dropzone').style.display='block';
  if(heroEditIdx>=0) heroSlides[heroEditIdx].img='';
  const preview = document.getElementById('hero-live-preview');
  if(preview) preview.style.background = heroGradients[heroCurrentGrad];
}

function saveHeroSlide() {
  if(heroEditIdx<0) return;
  const s = heroSlides[heroEditIdx];
  const accent = document.getElementById('he-accent').value;
  const rawTitle = document.getElementById('he-title').value;
  s.title   = rawTitle;
  s.badge   = document.getElementById('he-badge').value;
  s.sub     = document.getElementById('he-sub').value;
  s.tag1    = document.getElementById('he-tag1').value;
  s.tag2    = document.getElementById('he-tag2').value;
  s.tag3    = document.getElementById('he-tag3').value;
  s.btn1    = document.getElementById('he-btn1').value;
  s.btn1action = document.getElementById('he-btn1-action').value;
  s.btn2    = document.getElementById('he-btn2').value;
  s.btn2action = document.getElementById('he-btn2-action').value;
  s.accent  = accent;
  s.bg      = heroCurrentBgMode;
  s.gradIdx = heroCurrentGrad;
  renderHeroSlideList();
  addActivity(`Hero slide ${heroEditIdx+1} updated: <b>${s.title.replace(/<[^>]+>/g,'').substring(0,30)}</b>`,'blue');
  showToast('Hero slide saved!','success');
}

function deleteHeroSlide() {
  if(heroEditIdx<0||heroSlides.length<=1) { showToast('Must have at least 1 slide.','error'); return; }
  if(!confirm('Delete this hero slide?')) return;
  heroSlides.splice(heroEditIdx,1);
  heroEditIdx=-1;
  document.getElementById('hero-edit-no-selection').style.display='block';
  document.getElementById('hero-edit-form').style.display='none';
  renderHeroSlideList();
  showToast('Slide deleted.','success');
}

function heroDeleteSlide(i) {
  if(heroSlides.length<=1) { showToast('Must have at least 1 slide.','error'); return; }
  if(!confirm('Delete this hero slide?')) return;
  heroSlides.splice(i,1);
  if(heroEditIdx===i) { heroEditIdx=-1; document.getElementById('hero-edit-no-selection').style.display='block'; document.getElementById('hero-edit-form').style.display='none'; }
  else if(heroEditIdx>i) heroEditIdx--;
  renderHeroSlideList();
  showToast('Slide deleted.','success');
}

function heroMoveSlide(i, dir) {
  const newIdx = i+dir;
  if(newIdx<0||newIdx>=heroSlides.length) return;
  [heroSlides[i],heroSlides[newIdx]] = [heroSlides[newIdx],heroSlides[i]];
  if(heroEditIdx===i) heroEditIdx=newIdx;
  else if(heroEditIdx===newIdx) heroEditIdx=i;
  renderHeroSlideList();
}

function heroEditorAddSlide() {
  showSection('hero-editor');
  heroSlides.push({title:'New Slide Title',badge:'NEW',sub:'Add your subtitle here.',tag1:'✨ Tag 1',tag2:'📦 Tag 2',tag3:'🚚 Tag 3',btn1:'Learn More',btn1action:'contact',btn2:'Shop Now',btn2action:'home',bg:'gradient',gradIdx:Math.floor(Math.random()*8),accent:'#ff8888',img:''});
  heroSelectSlide(heroSlides.length-1);
  renderHeroSlideList();
  showToast('New slide added! Edit it now.','success');
}

function saveHeroSlider() {
  addActivity(`Hero slider saved — ${heroSlides.length} slides`,'green');
  showToast(`Hero slider saved with ${heroSlides.length} slides!`,'success');
}

// ══════════════════════════════════════
// PROMO SLIDER EDITOR
// ══════════════════════════════════════
let promoSlidesEditor = [
  {badge:'LIMITED OFFER',text:'🎉 10% OFF all Earth Friendly products this week! Use code ECO10',icon:'ti-rosette-discount',img:''},
  {badge:'FREE DELIVERY',text:'🚚 Free delivery across DFW Metroplex on orders $150+',icon:'ti-truck',img:''},
  {badge:'RESTAURANT DEAL',text:'🍽️ Restaurant accounts get 5% off every order — Sign up today!',icon:'ti-building-restaurant',img:''},
  {badge:'BULK SAVINGS',text:'📦 Order $300+ and save 15% — use code BULK15 at checkout',icon:'ti-package',img:''},
  {badge:'NEW ARRIVALS',text:'✨ New Black Container line now in stock — perfect for upscale presentations',icon:'ti-star',img:''},
  {badge:'ECO PRODUCTS',text:'🌿 Compostable & biodegradable options available — go green with DFW Disposable',icon:'ti-leaf',img:''},
];
let promoEditIdx = -1;

function renderPromoSlideList() {
  const list = document.getElementById('promo-slide-list');
  if(!list) return;
  list.innerHTML = promoSlidesEditor.map((s,i) => `
    <div class="slide-card ${promoEditIdx===i?'active-card':''}" onclick="promoSelectSlide(${i})">
      <div class="slide-card-thumb" style="background:linear-gradient(135deg,#1c1c1c,#2a2a2a);${s.img ? 'background:url(' + s.img + ') center/cover no-repeat;' : ''}">
        <div class="thumb-overlay" style="display:flex;flex-direction:column;gap:4px;align-items:center;">
          <i class="ti ${s.icon||'ti-tag'}" style="font-size:18px;color:rgba(255,255,255,.6);"></i>
          <span style="color:rgba(255,255,255,.5);font-size:9px;font-weight:700;letter-spacing:1px;">${s.badge}</span>
        </div>
      </div>
      <div class="slide-card-info">
        <div class="slide-card-title">Slide ${i+1}: ${s.text.replace(/[^\w\s!.,]/g,'').substring(0,28)}…</div>
        <div class="slide-card-actions">
          <button class="sca-btn" onclick="event.stopPropagation();promoMoveSlide(${i},-1)"><i class="ti ti-arrow-up"></i></button>
          <button class="sca-btn" onclick="event.stopPropagation();promoMoveSlide(${i},1)"><i class="ti ti-arrow-down"></i></button>
          <button class="sca-btn del" onclick="event.stopPropagation();promoDeleteSlide(${i})"><i class="ti ti-trash"></i></button>
        </div>
      </div>
    </div>`).join('');
}

function promoSelectSlide(i) {
  promoEditIdx = i;
  const s = promoSlidesEditor[i];
  document.getElementById('promo-edit-no-selection').style.display='none';
  document.getElementById('promo-edit-form').style.display='block';
  document.getElementById('promo-edit-idx-editor').value=i;
  document.getElementById('pe-badge').value = s.badge||'';
  document.getElementById('pe-text').value  = s.text||'';
  document.getElementById('pe-icon').value  = s.icon||'ti-tag';
  document.getElementById('pe-img-strip').innerHTML='';
  document.getElementById('pe-img-dropzone').style.display='block';
  if(s.img) {
    document.getElementById('pe-img-strip').innerHTML=`<div class="img-preview-item selected"><img src="${s.img}"/><button class="ipi-del" onclick="clearPromoImg()"><i class="ti ti-x"></i></button></div>`;
    document.getElementById('pe-img-dropzone').style.display='none';
  }
  promoLiveUpdate();
  renderPromoSlideList();
}

function promoLiveUpdate() {
  const badge = document.getElementById('pe-badge')?.value||'OFFER';
  const text  = document.getElementById('pe-text')?.value||'';
  const icon  = document.getElementById('pe-icon')?.value||'ti-tag';
  document.getElementById('pprev-badge').innerHTML = `<i class="ti ${icon}" style="font-size:11px;"></i> ${badge}`;
  document.getElementById('pprev-text').textContent = text;
  const imgEl = document.getElementById('pprev-img');
  const imgWrap = document.getElementById('pprev-img-wrap');
  if(promoEditIdx>=0 && promoSlidesEditor[promoEditIdx]?.img) {
    imgEl.src = promoSlidesEditor[promoEditIdx].img;
    imgWrap.style.display='block';
  } else { imgWrap.style.display='none'; }
}

function handlePromoImgUpload(input) {
  if(!input.files||!input.files[0]) return;
  processPromoImg(input.files[0]);
}
function handlePromoImgDrop(event) {
  event.preventDefault();
  document.getElementById('pe-img-dropzone').classList.remove('drag-over');
  if(event.dataTransfer.files[0]) processPromoImg(event.dataTransfer.files[0]);
}
function processPromoImg(file) {
  if(file.size>2*1024*1024) { showToast('Image too large (max 2MB)','error'); return; }
  const reader = new FileReader();
  reader.onload = function(e) {
    const src = e.target.result;
    document.getElementById('pe-img-strip').innerHTML=`<div class="img-preview-item selected"><img src="${src}"/><button class="ipi-del" onclick="clearPromoImg()"><i class="ti ti-x"></i></button></div>`;
    document.getElementById('pe-img-dropzone').style.display='none';
    if(promoEditIdx>=0) promoSlidesEditor[promoEditIdx].img=src;
    promoLiveUpdate();
    showToast('Promo image uploaded!','success');
  };
  reader.readAsDataURL(file);
}
function clearPromoImg() {
  document.getElementById('pe-img-strip').innerHTML='';
  document.getElementById('pe-img-dropzone').style.display='block';
  if(promoEditIdx>=0) promoSlidesEditor[promoEditIdx].img='';
  promoLiveUpdate();
}

function savePromoSlide() {
  if(promoEditIdx<0) return;
  const s = promoSlidesEditor[promoEditIdx];
  s.badge = document.getElementById('pe-badge').value;
  s.text  = document.getElementById('pe-text').value;
  s.icon  = document.getElementById('pe-icon').value;
  renderPromoSlideList();
  addActivity(`Promo slide ${promoEditIdx+1} updated: <b>${s.badge}</b>`,'blue');
  showToast('Promo slide saved!','success');
}

function promoDeleteSlide(i) {
  if(promoSlidesEditor.length<=1) { showToast('Must have at least 1 promo slide.','error'); return; }
  if(!confirm('Delete this promo slide?')) return;
  promoSlidesEditor.splice(i,1);
  if(promoEditIdx===i) { promoEditIdx=-1; document.getElementById('promo-edit-no-selection').style.display='block'; document.getElementById('promo-edit-form').style.display='none'; }
  else if(promoEditIdx>i) promoEditIdx--;
  renderPromoSlideList();
  showToast('Promo slide deleted.','success');
}

function deletePromoSlide() {
  if(promoEditIdx>=0) promoDeleteSlide(promoEditIdx);
}

function promoMoveSlide(i,dir) {
  const n=i+dir;
  if(n<0||n>=promoSlidesEditor.length) return;
  [promoSlidesEditor[i],promoSlidesEditor[n]]=[promoSlidesEditor[n],promoSlidesEditor[i]];
  if(promoEditIdx===i) promoEditIdx=n;
  else if(promoEditIdx===n) promoEditIdx=i;
  renderPromoSlideList();
}

function promoEditorAddSlide() {
  showSection('promo-slider-editor');
  promoSlidesEditor.push({badge:'NEW OFFER',text:'🎁 Enter your promo message here',icon:'ti-tag',img:''});
  promoSelectSlide(promoSlidesEditor.length-1);
  renderPromoSlideList();
  showToast('New promo slide added!','success');
}

function savePromoSlider() {
  addActivity(`Promo slider saved — ${promoSlidesEditor.length} slides`,'green');
  showToast(`Promo slider saved with ${promoSlidesEditor.length} slides!`,'success');
}

// editor init handled inside showSection directly