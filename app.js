// ===== State =====
let currentLang = 'en';
let isAdmin = false;
let products = [
  { id: 1, name: 'Carbide End Mill 4-Flute', nameTh: 'ดอกกัดคาร์ไบด์ 4 ฟัน', nameZh: '四刃硬质合金立铣刀', nameJa: '超硬4枚刃エンドミル', category: 'endmills', desc: 'High-performance 4-flute carbide end mill for steel and stainless steel machining. Features AlTiN coating for extended tool life and superior surface finish.', descTh: 'ดอกกัดคาร์ไบด์ 4 ฟันประสิทธิภาพสูงสำหรับงานกัดเหล็กและสเตนเลส มีสารเคลือบ AlTiN เพื่อยืดอายุการใช้งานและผิวสำเร็จที่เหนือกว่า', descZh: '高性能四刃硬质合金立铣刀，适用于钢和不锈钢加工。采用AlTiN涂层，延长刀具寿命，表面光洁度优异。', descJa: '鋼およびステンレス鋼加工用の高性能4枚刃超硬エンドミル。AlTiNコーティングにより長寿命と優れた表面仕上げを実現。', img: 'images/product_endmill.png', isNew: true },
  { id: 2, name: 'HSS Drill Bit Set', nameTh: 'ชุดดอกสว่าน HSS', nameZh: 'HSS钻头套装', nameJa: 'HSSドリルビットセット', category: 'drillbits', desc: 'Professional HSS drill bit set with titanium nitride coating. Includes 25 pieces from 1mm to 13mm for versatile drilling applications.', descTh: 'ชุดดอกสว่าน HSS ระดับมืออาชีพพร้อมสารเคลือบไทเทเนียมไนไตรด์ มี 25 ชิ้นตั้งแต่ 1 มม. ถึง 13 มม.', descZh: '专业HSS钻头套装，带氮化钛涂层。包含25件，从1mm到13mm，适用于各种钻孔应用。', descJa: '窒化チタンコーティング付きプロフェッショナルHSSドリルビットセット。1mmから13mmまで25本入り。', img: 'images/product_drillbits.png', isNew: false },
  { id: 3, name: 'CNMG Carbide Inserts', nameTh: 'อินเสิร์ทคาร์ไบด์ CNMG', nameZh: 'CNMG硬质合金刀片', nameJa: 'CNMG超硬インサート', category: 'inserts', desc: 'Premium CNMG carbide turning inserts with CVD coating. Designed for semi-finishing to finishing of steel and cast iron with excellent chip control.', descTh: 'อินเสิร์ทคาร์ไบด์กลึง CNMG ระดับพรีเมียมพร้อมสารเคลือบ CVD ออกแบบสำหรับงานกึ่งละเอียดถึงละเอียดของเหล็กและเหล็กหล่อ', descZh: '优质CNMG硬质合金车刀片，CVD涂层。专为钢和铸铁的半精加工至精加工设计，切屑控制优异。', descJa: 'CVDコーティング付きプレミアムCNMG超硬旋削インサート。鋼と鋳鉄の中仕上げから仕上げ加工に最適。', img: 'images/product_inserts.png', isNew: true },
  { id: 4, name: 'Precision Machine Reamer', nameTh: 'รีมเมอร์เครื่องจักรแม่นยำ', nameZh: '精密机用铰刀', nameJa: '精密マシンリーマー', category: 'reamers', desc: 'High-precision machine reamer with H7 tolerance. Manufactured from premium HSS-E cobalt steel for accurate hole sizing in demanding applications.', descTh: 'รีมเมอร์เครื่องจักรความแม่นยำสูงพิกัดความเผื่อ H7 ผลิตจากเหล็ก HSS-E โคบอลต์ระดับพรีเมียม', descZh: '高精度机用铰刀，H7公差。采用优质HSS-E钴钢制造，适用于要求苛刻的精确孔加工。', descJa: 'H7公差の高精度マシンリーマー。プレミアムHSS-Eコバルト鋼製で高精度な穴加工に対応。', img: 'images/product_reamers.png', isNew: false },
  { id: 5, name: 'Spiral Flute Threading Tap', nameTh: 'ต๊าปเกลียวร่องเกลียว', nameZh: '螺旋槽螺纹丝锥', nameJa: 'スパイラルフルートタップ', category: 'taps', desc: 'Premium spiral flute tap for through-hole threading. Features oxide finish and ground thread for clean, accurate threads in steel and aluminum.', descTh: 'ต๊าปเกลียวร่องเกลียวระดับพรีเมียมสำหรับรูทะลุ มีผิวสำเร็จออกไซด์และเกลียวเจียระไนสำหรับเกลียวที่สะอาดและแม่นยำ', descZh: '优质螺旋槽丝锥，用于通孔攻丝。氧化表面处理和磨削螺纹，在钢和铝中产生干净精确的螺纹。', descJa: '通し穴用プレミアムスパイラルフルートタップ。酸化仕上げと研削ねじにより、鋼やアルミに正確なねじ加工。', img: 'images/product_taps.png', isNew: true }
];
let currentCategory = 'all';
let nextId = 6;

// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initLanguage();
  initNavigation();
  initLoginModal();
  initAdminPanel();
  renderProducts();
  applyTranslations();
});

// ===== Navbar Scroll =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
  // Mobile menu
  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');
  if (toggle) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.textContent = links.classList.contains('open') ? '✕' : '☰';
    });
  }
}

// ===== Language =====
function initLanguage() {
  const btn = document.getElementById('langBtn');
  const dropdown = document.getElementById('langDropdown');
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('show');
  });
  document.addEventListener('click', () => dropdown.classList.remove('show'));
  dropdown.querySelectorAll('button').forEach(b => {
    b.addEventListener('click', () => {
      currentLang = b.dataset.lang;
      dropdown.classList.remove('show');
      applyTranslations();
    });
  });
}

function applyTranslations() {
  const t = TRANSLATIONS[currentLang];
  // Update lang button
  const langLabels = { en: '🌐 EN', th: '🌐 TH', zh: '🌐 中文', ja: '🌐 日本語' };
  document.getElementById('langBtn').innerHTML = langLabels[currentLang] + ' ▾';
  // Update dropdown active
  document.querySelectorAll('#langDropdown button').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === currentLang);
  });
  // Nav links
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const keys = el.dataset.i18n.split('.');
    let val = t;
    keys.forEach(k => { if (val) val = val[k]; });
    if (val) el.textContent = val;
  });
  // Admin button
  const adminBtn = document.getElementById('adminNavBtn');
  if (adminBtn) adminBtn.textContent = isAdmin ? t.nav.logout : t.nav.admin;
  // Re-render products with new language
  renderProducts();
  renderIndustries();
  renderSupport();
}

// ===== Navigation =====
function initNavigation() {
  document.querySelectorAll('[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(link.dataset.page);
      // Close mobile menu
      document.getElementById('navLinks')?.classList.remove('open');
      const toggle = document.getElementById('menuToggle');
      if (toggle) toggle.textContent = '☰';
    });
  });
  // Category tags
  document.querySelectorAll('.category-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      currentCategory = tag.dataset.cat;
      document.querySelectorAll('.category-tag').forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      renderProducts();
    });
  });
}

function navigateTo(page) {
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.getElementById('page-' + page)?.classList.add('active');
  document.querySelectorAll('[data-page]').forEach(l => {
    l.classList.toggle('active', l.dataset.page === page);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== Login Modal =====
function initLoginModal() {
  const modal = document.getElementById('loginModal');
  const adminBtn = document.getElementById('adminNavBtn');
  const closeBtn = document.getElementById('loginClose');
  const form = document.getElementById('loginForm');
  const errorMsg = document.getElementById('loginError');

  adminBtn.addEventListener('click', () => {
    if (isAdmin) {
      isAdmin = false;
      document.body.classList.remove('admin-mode');
      document.getElementById('adminPanel').classList.remove('show');
      applyTranslations();
      showToast(currentLang === 'th' ? 'ออกจากระบบแล้ว' : currentLang === 'zh' ? '已退出' : currentLang === 'ja' ? 'ログアウトしました' : 'Logged out successfully');
      return;
    }
    modal.classList.add('show');
    errorMsg.classList.remove('show');
    form.reset();
  });
  closeBtn.addEventListener('click', () => modal.classList.remove('show'));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('show'); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('loginUser').value;
    const pass = document.getElementById('loginPass').value;
    if (user === 'Ratchapon' && pass === '0838108805Rr') {
      isAdmin = true;
      document.body.classList.add('admin-mode');
      modal.classList.remove('show');
      applyTranslations();
      navigateTo('products');
      document.getElementById('adminPanel').classList.add('show');
      showToast(currentLang === 'th' ? 'เข้าสู่ระบบสำเร็จ' : currentLang === 'zh' ? '登录成功' : currentLang === 'ja' ? 'ログイン成功' : 'Login successful!');
    } else {
      errorMsg.classList.add('show');
    }
  });
}

// ===== Admin Panel =====
function initAdminPanel() {
  const fileInput = document.getElementById('productImageInput');
  const uploadArea = document.getElementById('uploadArea');
  const preview = document.getElementById('imagePreview');
  const addForm = document.getElementById('addProductForm');

  uploadArea.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        preview.src = ev.target.result;
        preview.style.display = 'block';
      };
      reader.readAsDataURL(file);
    }
  });

  addForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('prodName').value;
    const category = document.getElementById('prodCategory').value;
    const desc = document.getElementById('prodDesc').value;
    const imgSrc = preview.src || 'images/product_endmill.png';

    products.push({
      id: nextId++, name, nameTh: name, nameZh: name, nameJa: name,
      category, desc, descTh: desc, descZh: desc, descJa: desc,
      img: imgSrc, isNew: true
    });
    renderProducts();
    addForm.reset();
    preview.style.display = 'none';
    const t = TRANSLATIONS[currentLang];
    showToast(t.admin.success);
  });
}

// ===== Render Products =====
function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  const t = TRANSLATIONS[currentLang];
  const filtered = currentCategory === 'all' ? products : products.filter(p => p.category === currentCategory);

  grid.innerHTML = filtered.map(p => {
    const name = currentLang === 'th' ? p.nameTh : currentLang === 'zh' ? p.nameZh : currentLang === 'ja' ? p.nameJa : p.name;
    const desc = currentLang === 'th' ? p.descTh : currentLang === 'zh' ? p.descZh : currentLang === 'ja' ? p.descJa : p.desc;
    return `
      <div class="product-card" onclick="openProductModal(${p.id})">
        ${p.isNew ? `<span class="product-card-badge">${t.products.new}</span>` : ''}
        <button class="product-card-delete" onclick="event.stopPropagation();deleteProduct(${p.id})" title="Delete">✕</button>
        <img class="product-card-img" src="${p.img}" alt="${name}" onerror="this.src='images/product_endmill.png'">
        <div class="product-card-info">
          <h3>${name}</h3>
          <p>${desc}</p>
        </div>
      </div>`;
  }).join('');
}

function deleteProduct(id) {
  if (!isAdmin) return;
  if (confirm('Delete this product?')) {
    products = products.filter(p => p.id !== id);
    renderProducts();
    showToast('Product deleted');
  }
}

function openProductModal(id) {
  const p = products.find(pr => pr.id === id);
  if (!p) return;
  const name = currentLang === 'th' ? p.nameTh : currentLang === 'zh' ? p.nameZh : currentLang === 'ja' ? p.nameJa : p.name;
  const desc = currentLang === 'th' ? p.descTh : currentLang === 'zh' ? p.descZh : currentLang === 'ja' ? p.descJa : p.desc;
  document.getElementById('pmImg').src = p.img;
  document.getElementById('pmTitle').textContent = name;
  document.getElementById('pmDesc').textContent = desc;
  document.getElementById('productModal').classList.add('show');
}

function closeProductModal() {
  document.getElementById('productModal').classList.remove('show');
}

// ===== Render Industries =====
function renderIndustries() {
  const grid = document.getElementById('industriesGrid');
  if (!grid) return;
  const items = TRANSLATIONS[currentLang].industries.items;
  grid.innerHTML = items.map(i => `
    <div class="industry-card">
      <div class="icon">${i.icon}</div>
      <h3>${i.name}</h3>
      <p>${i.desc}</p>
    </div>`).join('');
}

// ===== Render Support =====
function renderSupport() {
  const grid = document.getElementById('supportGrid');
  if (!grid) return;
  const items = TRANSLATIONS[currentLang].support.items;
  grid.innerHTML = items.map(i => `
    <div class="support-card">
      <div class="icon">${i.icon}</div>
      <h3>${i.name}</h3>
      <p>${i.desc}</p>
    </div>`).join('');
}

// ===== Toast =====
function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
