'use strict';

/* =====================================================================
   PRODUCT DATA (20 products) — UNCHANGED
   ===================================================================== */
const PRODUCTS = [
  {
    id: 1, name: 'ProAir X5 Wireless Earbuds', cat: 'Audio', emoji: '🎧',
    price: 2999, oldPrice: 5499, badge: 'HOT', badgeClass: 'badge-hot',
    rating: 4.9, reviews: 2148,
    desc: 'ANC earbuds with 40hr battery, IPX5 waterproof & BT 5.3 for premium all-day sound.',
    features: ['Active Noise Cancellation (35dB)', '40-hour total battery life', 'IPX5 waterproof rating', 'Bluetooth 5.3 stable connection']
  },
  {
    id: 2, name: 'MagCharge 3-in-1 Wireless Pad', cat: 'Charging', emoji: '⚡',
    price: 1799, oldPrice: 2999, badge: 'SALE', badgeClass: 'badge-sale',
    rating: 4.8, reviews: 981,
    desc: 'Charge phone, earbuds & smartwatch simultaneously. 15W max fast wireless charging.',
    features: ['15W max fast charging', 'Charges 3 devices simultaneously', 'LED indicator ring', 'Universal Qi compatibility']
  },
  {
    id: 3, name: 'NexStrip RGB Smart LED Strip', cat: 'Smart Home', emoji: '💡',
    price: 899, oldPrice: 1499, badge: 'NEW', badgeClass: 'badge-new',
    rating: 4.6, reviews: 534,
    desc: 'App-controlled RGB LED strip with music sync, 16M colors, and voice assistant support.',
    features: ['16 million colors via app', 'Music & voice sync', 'Works with Alexa & Google Home', 'Easy peel-and-stick install']
  },
  {
    id: 4, name: 'FlexArm Pro Monitor Stand', cat: 'Desk Setup', emoji: '🖥️',
    price: 2249, oldPrice: 3799, badge: '', badgeClass: '',
    rating: 4.9, reviews: 712,
    desc: 'Fully adjustable monitor arm with 360° tilt, VESA mount compatible, cable management.',
    features: ['360° tilt & swivel', 'VESA 75x75 & 100x100 compatible', 'Built-in cable management', 'Supports monitors up to 32 inch']
  },
  {
    id: 5, name: 'GripMount MagSafe Car Holder', cat: 'Mobile', emoji: '📱',
    price: 799, oldPrice: 1299, badge: 'HOT', badgeClass: 'badge-hot',
    rating: 4.9, reviews: 1290,
    desc: 'Magnetic car mount with MagSafe compatibility, 360° rotation, one-hand mount & release.',
    features: ['MagSafe & universal compatible', '360° rotation for any angle', 'One-tap mount and release', 'Dashboard & vent mount included']
  },
  {
    id: 6, name: 'SoundCore Portable BT Speaker', cat: 'Audio', emoji: '🔊',
    price: 1499, oldPrice: 2499, badge: 'NEW', badgeClass: 'badge-new',
    rating: 4.5, reviews: 428,
    desc: '360° rich sound, 24hr battery, IPX7 waterproof. Your perfect outdoor companion.',
    features: ['360° surround sound', '24-hour battery life', 'IPX7 fully waterproof', 'TWS pair two speakers']
  },
  {
    id: 7, name: 'SilentClick Ergonomic Mouse', cat: 'Desk Setup', emoji: '🖱️',
    price: 1199, oldPrice: 1999, badge: '', badgeClass: '',
    rating: 4.8, reviews: 863,
    desc: 'Silent 99% click noise reduction. Vertical ergonomic design reduces wrist strain all day.',
    features: ['99% noise-reduced silent clicks', 'Vertical ergonomic design', '2.4G wireless + Bluetooth', '90-day battery life']
  },
  {
    id: 8, name: 'TurboBank 20000mAh Power Bank', cat: 'Charging', emoji: '🔋',
    price: 1899, oldPrice: 3299, badge: 'SALE', badgeClass: 'badge-sale',
    rating: 4.9, reviews: 1654,
    desc: '65W PD fast charge — powers laptops, phones & tablets simultaneously.',
    features: ['65W USB-C Power Delivery', 'Charges laptop & phone simultaneously', 'LED battery indicator', 'Compact premium aluminium body']
  },
  {
    id: 9, name: 'NexCam 4K Webcam', cat: 'Desk Setup', emoji: '📷',
    price: 3499, oldPrice: 5999, badge: 'HOT', badgeClass: 'badge-hot',
    rating: 4.7, reviews: 341,
    desc: '4K 30FPS webcam with AI autofocus, dual noise-cancelling mic & privacy shutter.',
    features: ['4K Ultra HD 30FPS video', 'AI autofocus & auto light correction', 'Dual noise-cancelling microphones', 'Physical privacy shutter']
  },
  {
    id: 10, name: 'AirWave Pro Neck Speaker', cat: 'Audio', emoji: '🎵',
    price: 2199, oldPrice: 3999, badge: 'TRENDING', badgeClass: 'badge-trending',
    rating: 4.6, reviews: 229,
    desc: 'Wearable neck speaker with 3D surround sound, 12hr battery, and magnetic charging.',
    features: ['3D surround sound', '12-hour playback', 'Magnetic charging', 'Featherlight 150g design']
  },
  {
    id: 11, name: 'NexHub 7-in-1 USB Hub', cat: 'Desk Setup', emoji: '🔌',
    price: 1299, oldPrice: 2199, badge: 'SALE', badgeClass: 'badge-sale',
    rating: 4.8, reviews: 597,
    desc: '7 ports in 1: 4K HDMI, 100W PD, 3x USB 3.0, SD & microSD for laptop productivity.',
    features: ['4K HDMI output', '100W Power Delivery passthrough', '3x USB 3.0 (5Gbps)', 'SD & microSD card reader']
  },
  {
    id: 12, name: 'SmartRing Sleep Tracker', cat: 'Mobile', emoji: '⌚',
    price: 4999, oldPrice: 7999, badge: 'NEW', badgeClass: 'badge-new',
    rating: 4.5, reviews: 186,
    desc: 'Lightweight titanium ring tracks sleep, HRV, SpO2 & activity — no charging for 7 days.',
    features: ['Sleep & HRV tracking', 'Blood oxygen monitoring', '7-day battery life', 'Titanium build, waterproof']
  },
  {
    id: 13, name: 'DeskPad Pro XL Mouse Pad', cat: 'Desk Setup', emoji: '🗂️',
    price: 699, oldPrice: 999, badge: '', badgeClass: '',
    rating: 4.7, reviews: 1023,
    desc: 'XL 900×400mm non-slip desk mat with smooth micro-weave top and anti-fray stitching.',
    features: ['XL 900×400mm size', 'Micro-weave surface for precision', 'Non-slip rubber base', 'Anti-fray stitched edges']
  },
  {
    id: 14, name: 'CoolBreeze Mini Desk Fan', cat: 'Smart Home', emoji: '🌀',
    price: 999, oldPrice: 1699, badge: '', badgeClass: '',
    rating: 4.6, reviews: 412,
    desc: '4-speed USB-C mini fan with 270° oscillation, whisper-quiet 25dB motor.',
    features: ['4 speed settings', '270° oscillation', 'USB-C powered', '25dB whisper-quiet operation']
  },
  {
    id: 15, name: 'GreenCharge 65W GaN Charger', cat: 'Charging', emoji: '🔌',
    price: 1399, oldPrice: 2499, badge: 'HOT', badgeClass: 'badge-hot',
    rating: 4.9, reviews: 874,
    desc: 'GaN technology — ultra-compact 65W dual port charger, charges a MacBook in 1hr.',
    features: ['65W GaN technology', 'Dual port: USB-C + USB-A', 'Charges MacBook in ~1 hour', '40% smaller than original chargers']
  },
  {
    id: 16, name: 'TuneKey Mechanical Keyboard', cat: 'Desk Setup', emoji: '⌨️',
    price: 3299, oldPrice: 5499, badge: 'NEW', badgeClass: 'badge-new',
    rating: 4.7, reviews: 238,
    desc: 'Tenkeyless 75% layout, hot-swap sockets, RGB per-key backlighting & aluminium frame.',
    features: ['Hot-swap PCB sockets', 'Per-key RGB backlighting', 'Aluminium + POM construction', 'Bluetooth + USB-C + 2.4G']
  },
  {
    id: 17, name: 'NexBox Mini PC Stick', cat: 'Smart Home', emoji: '🖥️',
    price: 5999, oldPrice: 9999, badge: 'TRENDING', badgeClass: 'badge-trending',
    rating: 4.4, reviews: 145,
    desc: 'Turn any HDMI display into a PC. Runs Windows 11, 8GB RAM, 256GB SSD, dual-band Wi-Fi.',
    features: ['Windows 11 pre-installed', '8GB LPDDR4 RAM', '256GB NVMe SSD', 'Dual-band Wi-Fi 6 + Bluetooth 5']
  },
  {
    id: 18, name: 'AirTag Slim Wallet Finder', cat: 'Mobile', emoji: '💳',
    price: 599, oldPrice: 999, badge: 'SALE', badgeClass: 'badge-sale',
    rating: 4.5, reviews: 761,
    desc: 'Ultra-slim 2mm Bluetooth tracker fits in any wallet. 1-year CR2032 battery.',
    features: ['2mm ultra-slim design', '1-year battery life', 'Loud 90dB alarm', 'Replaceable CR2032 battery']
  },
  {
    id: 19, name: 'NexLens 67mm Filter Kit', cat: 'Mobile', emoji: '📸',
    price: 1799, oldPrice: 2999, badge: 'NEW', badgeClass: 'badge-new',
    rating: 4.6, reviews: 189,
    desc: '5-in-1 smartphone lens kit: wide, macro, fisheye, CPL & ND filter for creators.',
    features: ['5 professional lenses included', 'Universal clip fits all phones', 'Aircraft-grade aluminium housing', 'Carrying case included']
  },
  {
    id: 20, name: 'StreamLight LED Ring Light', cat: 'Smart Home', emoji: '💡',
    price: 1299, oldPrice: 2199, badge: '', badgeClass: '',
    rating: 4.7, reviews: 653,
    desc: '18-inch ring light, 3 color modes, 10 brightness levels, perfect for streaming & content.',
    features: ['18-inch diameter', '3200K-6500K color temperature', '10 brightness levels', 'Phone holder & adjustable stand']
  }
];

let currentFilter = 'all';
let displayedCount = 0;
const PRODUCTS_PER_PAGE = 8;

/* =====================================================================
   STATE
   ===================================================================== */
let cart = [];
let wishlist = [];
let currentModalProduct = null;
let modalQty = 1;
let testimonialsOffset = 0;

/* =====================================================================
   ADMIN CREDENTIALS — hardcoded
   ===================================================================== */
const ADMIN_EMAIL = 'admin@nexvault.com';
const ADMIN_PASS  = 'nexvault@admin123';

/* =====================================================================
   PAYMENT GATEWAY FLAG
   ===================================================================== */
let paymentOnline = true;
let selectedPayMethod = 'upi';

/* =====================================================================
   INIT
   ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts('all');
  setupScrollReveal();
  setupHeaderScroll();
  setupScrollTopBtn();
  setupSliderDots();
  setupCatNavLinks();
  loadCartFromStorage();
  loadWishlistFromStorage();
  loadPaymentSettings();
  updateUserUI();

  // Wire up checkout button
  const checkoutBtn = document.querySelector('.btn-checkout');
  if (checkoutBtn) checkoutBtn.onclick = proceedToCheckout;
});

/* =====================================================================
   STORAGE HELPERS
   ===================================================================== */
function saveCartToStorage() {
  try {
    localStorage.setItem('nv_cart', JSON.stringify(cart));
    // Also save per-user cart for admin view
    const u = getCurrentUser();
    if (u) {
      const allCarts = JSON.parse(localStorage.getItem('nv_all_carts') || '{}');
      allCarts[u.email] = { user: u, cart, updatedAt: new Date().toISOString() };
      localStorage.setItem('nv_all_carts', JSON.stringify(allCarts));
    }
  } catch(e) {}
}
function loadCartFromStorage() {
  try {
    const stored = localStorage.getItem('nv_cart');
    if (stored) { cart = JSON.parse(stored); updateCartUI(); }
  } catch(e) {}
}
function saveWishlistToStorage() {
  try {
    localStorage.setItem('nv_wishlist', JSON.stringify(wishlist));
    // Also save per-user wishlist for admin view
    const u = getCurrentUser();
    if (u) {
      const allWishlists = JSON.parse(localStorage.getItem('nv_all_wishlists') || '{}');
      allWishlists[u.email] = { user: u, wishlist, updatedAt: new Date().toISOString() };
      localStorage.setItem('nv_all_wishlists', JSON.stringify(allWishlists));
    }
  } catch(e) {}
}
function loadWishlistFromStorage() {
  try {
    const stored = localStorage.getItem('nv_wishlist');
    if (stored) { wishlist = JSON.parse(stored); updateWishlistUI(); }
  } catch(e) {}
}
function loadPaymentSettings() {
  try {
    const s = localStorage.getItem('nv_payment_online');
    if (s !== null) {
      paymentOnline = JSON.parse(s);
      const toggle = document.getElementById('paymentToggle');
      const label = document.getElementById('paymentStatusLabel');
      if (toggle) toggle.checked = paymentOnline;
      if (label) {
        label.textContent = paymentOnline ? 'ONLINE' : 'OFFLINE';
        label.className = 'status-label ' + (paymentOnline ? 'status-on' : 'status-off');
      }
    }
  } catch(e) {}
}

/* =====================================================================
   AUTH HELPERS
   ===================================================================== */
function getCurrentUser() {
  try {
    const u = localStorage.getItem('nv_current_user');
    return u ? JSON.parse(u) : null;
  } catch(e) { return null; }
}
function setCurrentUser(user) {
  try { localStorage.setItem('nv_current_user', JSON.stringify(user)); } catch(e) {}
}
function logoutUser() {
  try { localStorage.removeItem('nv_current_user'); } catch(e) {}
  cart = []; wishlist = [];
  localStorage.removeItem('nv_cart');
  localStorage.removeItem('nv_wishlist');
  updateUserUI();
  updateCartUI();
  updateWishlistUI();
  showToast('👋 Logged out successfully!');
}
function getUsers() {
  try { return JSON.parse(localStorage.getItem('nv_users') || '[]'); } catch(e) { return []; }
}
function saveUsers(users) {
  try { localStorage.setItem('nv_users', JSON.stringify(users)); } catch(e) {}
}

function updateUserUI() {
  const u = getCurrentUser();
  const btn = document.getElementById('userBtn');
  const label = document.getElementById('userBtnLabel');
  if (!btn || !label) return;

  if (u) {
    if (u.email === ADMIN_EMAIL) {
      label.textContent = '⚙️ Admin';
      btn.onclick = openAdmin;
    } else {
      label.textContent = u.name.split(' ')[0];
      btn.onclick = showUserMenu;
    }
  } else {
    label.textContent = 'Login';
    btn.onclick = handleUserBtnClick;
  }
}

function handleUserBtnClick() {
  const u = getCurrentUser();
  if (u) {
    if (u.email === ADMIN_EMAIL) openAdmin();
    else showUserMenu();
  } else {
    openAuthModal();
  }
}

function showUserMenu() {
  const u = getCurrentUser();
  if (!u) return;
  // Simple dropdown — toggle a tiny menu
  const existing = document.getElementById('userMenuDropdown');
  if (existing) { existing.remove(); return; }

  const menu = document.createElement('div');
  menu.id = 'userMenuDropdown';
  menu.className = 'user-menu-dropdown';
  menu.innerHTML = `
    <div class="umd-name">👤 ${u.name}</div>
    <div class="umd-email">${u.email}</div>
    <hr style="border:none;border-top:1px solid var(--border);margin:8px 0;">
    <button onclick="viewMyOrders()">📦 My Orders</button>
    <button onclick="logoutUser(); document.getElementById('userMenuDropdown')?.remove()">🚪 Logout</button>
  `;
  document.getElementById('userArea').appendChild(menu);
  // Close on outside click
  setTimeout(() => {
    document.addEventListener('click', function closeMenu(e) {
      if (!document.getElementById('userMenuDropdown')?.contains(e.target) &&
          e.target.id !== 'userBtn') {
        document.getElementById('userMenuDropdown')?.remove();
        document.removeEventListener('click', closeMenu);
      }
    });
  }, 10);
}

function viewMyOrders() {
  document.getElementById('userMenuDropdown')?.remove();
  const u = getCurrentUser();
  if (!u) return;
  const orders = JSON.parse(localStorage.getItem('nv_orders') || '[]');
  const myOrders = orders.filter(o => o.userEmail === u.email);
  if (myOrders.length === 0) {
    showToast('📦 You have no orders yet!');
    return;
  }
  // Show in a simple toast chain
  showToast(`📦 You have ${myOrders.length} order(s). Check Admin panel for details.`);
}

/* =====================================================================
   AUTH MODAL
   ===================================================================== */
function openAuthModal() {
  document.getElementById('authOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  switchToLogin();
}
function closeAuthModal(event, force = false) {
  if (force || (event && event.target === document.getElementById('authOverlay'))) {
    document.getElementById('authOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }
}
function switchToLogin() {
  document.getElementById('loginPanel').style.display = '';
  document.getElementById('signupPanel').style.display = 'none';
  document.getElementById('loginError').textContent = '';
}
function switchToSignup() {
  document.getElementById('loginPanel').style.display = 'none';
  document.getElementById('signupPanel').style.display = '';
  document.getElementById('signupError').textContent = '';
}

function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const pass  = document.getElementById('loginPassword').value;
  const errEl = document.getElementById('loginError');

  if (!email || !pass) { errEl.textContent = '⚠️ Please fill in all fields.'; return; }

  // Admin check
  if (email === ADMIN_EMAIL && pass === ADMIN_PASS) {
    setCurrentUser({ email: ADMIN_EMAIL, name: 'Admin', isAdmin: true });
    closeAuthModal(null, true);
    updateUserUI();
    showToast('👑 Welcome back, Admin!');
    return;
  }

  // User check
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === pass);
  if (!user) { errEl.textContent = '❌ Invalid email or password.'; return; }

  setCurrentUser({ email: user.email, name: user.name, phone: user.phone });
  closeAuthModal(null, true);
  updateUserUI();
  showToast(`👋 Welcome back, ${user.name.split(' ')[0]}!`);
}

function handleSignup() {
  const name  = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim().toLowerCase();
  const phone = document.getElementById('signupPhone').value.trim();
  const pass  = document.getElementById('signupPassword').value;
  const errEl = document.getElementById('signupError');

  if (!name || !email || !phone || !pass) { errEl.textContent = '⚠️ Please fill in all fields.'; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { errEl.textContent = '⚠️ Enter a valid email address.'; return; }
  if (pass.length < 6) { errEl.textContent = '⚠️ Password must be at least 6 characters.'; return; }
  if (email === ADMIN_EMAIL) { errEl.textContent = '❌ This email is not allowed.'; return; }

  const users = getUsers();
  if (users.find(u => u.email === email)) { errEl.textContent = '❌ Email already registered. Please login.'; return; }

  users.push({ name, email, phone, password: pass, createdAt: new Date().toISOString() });
  saveUsers(users);
  setCurrentUser({ email, name, phone });
  closeAuthModal(null, true);
  updateUserUI();
  showToast(`🎉 Account created! Welcome, ${name.split(' ')[0]}!`);
}

/* =====================================================================
   ADMIN PANEL
   ===================================================================== */
function openAdmin() {
  const u = getCurrentUser();
  if (!u || !u.isAdmin) { openAuthModal(); return; }
  document.getElementById('adminOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  loadAdminTab('orders');
}
function closeAdmin() {
  document.getElementById('adminOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function switchAdminTab(tab, btn) {
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.admin-tab-content').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const content = document.getElementById('tab-' + tab);
  if (content) content.classList.add('active');
  loadAdminTab(tab);
}

function loadAdminTab(tab) {
  if (tab === 'orders') loadAdminOrders();
  else if (tab === 'users') loadAdminUsers();
  else if (tab === 'carts') loadAdminCarts();
  else if (tab === 'wishlists') loadAdminWishlists();
}

function loadAdminOrders() {
  const orders = JSON.parse(localStorage.getItem('nv_orders') || '[]');
  const container = document.getElementById('adminOrdersList');
  const totalEl = document.getElementById('adminTotalOrders');
  const revenueEl = document.getElementById('adminTotalRevenue');

  if (totalEl) totalEl.textContent = orders.length;
  const totalRev = orders.reduce((s, o) => s + (o.total || 0), 0);
  if (revenueEl) revenueEl.textContent = '₹' + totalRev.toLocaleString();

  if (!container) return;
  if (orders.length === 0) {
    container.innerHTML = '<div class="admin-empty">📦 No orders yet.</div>';
    return;
  }
  container.innerHTML = [...orders].reverse().map(o => `
    <div class="admin-row order-row">
      <div class="ar-left">
        <div class="ar-id">${o.orderId}</div>
        <div class="ar-user">👤 ${o.userName} · ${o.userEmail}</div>
        <div class="ar-items">${o.items.map(i => `${i.emoji} ${i.name} ×${i.qty}`).join(' | ')}</div>
        <div class="ar-addr">📍 ${o.address || 'N/A'}</div>
        <div class="ar-pay">💳 ${o.payMethod || 'N/A'}</div>
      </div>
      <div class="ar-right">
        <div class="ar-amount">₹${(o.total || 0).toLocaleString()}</div>
        <div class="ar-date">${new Date(o.createdAt).toLocaleDateString('en-IN', {day:'2-digit',month:'short',year:'numeric'})}</div>
        <div class="ar-status status-confirmed">✅ Confirmed</div>
      </div>
    </div>
  `).join('');
}

function loadAdminUsers() {
  const users = getUsers();
  const container = document.getElementById('adminUsersList');
  if (!container) return;
  if (users.length === 0) {
    container.innerHTML = '<div class="admin-empty">👥 No registered users yet.</div>';
    return;
  }
  container.innerHTML = users.map(u => `
    <div class="admin-row">
      <div class="ar-left">
        <div class="ar-id">👤 ${u.name}</div>
        <div class="ar-user">${u.email} · 📞 ${u.phone}</div>
        <div class="ar-date">Joined: ${new Date(u.createdAt).toLocaleDateString('en-IN')}</div>
      </div>
      <div class="ar-right">
        <div class="ar-status status-confirmed">Active</div>
      </div>
    </div>
  `).join('');
}

function loadAdminCarts() {
  const allCarts = JSON.parse(localStorage.getItem('nv_all_carts') || '{}');
  const container = document.getElementById('adminCartsList');
  if (!container) return;
  const entries = Object.values(allCarts);
  if (entries.length === 0) {
    container.innerHTML = '<div class="admin-empty">🛒 No user carts found.</div>';
    return;
  }
  container.innerHTML = entries.map(entry => `
    <div class="admin-row">
      <div class="ar-left">
        <div class="ar-id">🛒 ${entry.user.name}'s Cart</div>
        <div class="ar-user">${entry.user.email}</div>
        <div class="ar-items">${entry.cart.length === 0 ? 'Empty cart' : entry.cart.map(i => `${i.emoji} ${i.name} ×${i.qty} — ₹${(i.price*i.qty).toLocaleString()}`).join(' | ')}</div>
        <div class="ar-date">Updated: ${new Date(entry.updatedAt).toLocaleString('en-IN')}</div>
      </div>
      <div class="ar-right">
        <div class="ar-amount">₹${entry.cart.reduce((s,i) => s + i.price*i.qty, 0).toLocaleString()}</div>
        <div class="ar-status status-pending">${entry.cart.length} items</div>
      </div>
    </div>
  `).join('');
}

function loadAdminWishlists() {
  const allWL = JSON.parse(localStorage.getItem('nv_all_wishlists') || '{}');
  const container = document.getElementById('adminWishlistsList');
  if (!container) return;
  const entries = Object.values(allWL);
  if (entries.length === 0) {
    container.innerHTML = '<div class="admin-empty">❤️ No wishlists found.</div>';
    return;
  }
  container.innerHTML = entries.map(entry => {
    const products = entry.wishlist.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
    return `
      <div class="admin-row">
        <div class="ar-left">
          <div class="ar-id">❤️ ${entry.user.name}'s Wishlist</div>
          <div class="ar-user">${entry.user.email}</div>
          <div class="ar-items">${products.length === 0 ? 'Empty wishlist' : products.map(p => `${p.emoji} ${p.name}`).join(' | ')}</div>
          <div class="ar-date">Updated: ${new Date(entry.updatedAt).toLocaleString('en-IN')}</div>
        </div>
        <div class="ar-right">
          <div class="ar-status status-pending">${products.length} items</div>
        </div>
      </div>
    `;
  }).join('');
}

function togglePaymentGateway(el) {
  paymentOnline = el.checked;
  try { localStorage.setItem('nv_payment_online', JSON.stringify(paymentOnline)); } catch(e) {}
  const label = document.getElementById('paymentStatusLabel');
  if (label) {
    label.textContent = paymentOnline ? 'ONLINE' : 'OFFLINE';
    label.className = 'status-label ' + (paymentOnline ? 'status-on' : 'status-off');
  }
  showToast(paymentOnline ? '✅ Payment gateway is now ONLINE' : '🛠️ Payment gateway is now OFFLINE');
}

/* =====================================================================
   PRODUCT RENDERING — UNCHANGED
   ===================================================================== */
function getFilteredProducts(filter) {
  if (filter === 'all') return PRODUCTS;
  return PRODUCTS.filter(p => p.cat === filter);
}

function renderProducts(filter, reset = true) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  currentFilter = filter;
  if (reset) { displayedCount = 0; grid.innerHTML = ''; }
  const filtered = getFilteredProducts(filter);
  const slice = filtered.slice(displayedCount, displayedCount + PRODUCTS_PER_PAGE);
  if (slice.length === 0 && displayedCount === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:var(--ink-light);padding:40px 0">No products found in this category.</div>';
    return;
  }
  slice.forEach((p, i) => {
    const card = createProductCard(p, i);
    grid.appendChild(card);
    setTimeout(() => card.classList.add('visible'), i * 60);
  });
  displayedCount += slice.length;
  const loadBtn = document.querySelector('.btn-load-more');
  if (loadBtn) loadBtn.style.display = displayedCount >= filtered.length ? 'none' : 'inline-flex';
}

function createProductCard(p, delay = 0) {
  const discount = Math.round((1 - p.price / p.oldPrice) * 100);
  const isWishlisted = wishlist.includes(p.id);
  const card = document.createElement('div');
  card.className = 'product-card reveal';
  card.setAttribute('data-id', p.id);
  card.setAttribute('data-cat', p.cat);
  card.style.transitionDelay = `${delay * 0.05}s`;
  card.innerHTML = `
    <div class="product-thumb">
      ${p.badge ? `<span class="product-badge-tag ${p.badgeClass}">${p.badge}</span>` : ''}
      <span style="position:relative;z-index:1">${p.emoji}</span>
      <button class="wishlist-heart ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(event, ${p.id})" title="Add to Wishlist">${isWishlisted ? '❤️' : '♡'}</button>
      <button class="quick-view-btn" onclick="openModal(event, ${p.id})">Quick View</button>
    </div>
    <div class="product-info">
      <div class="product-cat">${p.cat}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-rating">
        <span class="stars">${getStars(p.rating)}</span>
        <span class="rating-count">${p.rating} (${p.reviews.toLocaleString()})</span>
      </div>
      <div class="product-bottom">
        <div>
          <div class="product-price">₹${p.price.toLocaleString()}</div>
          <div class="product-old-price">₹${p.oldPrice.toLocaleString()}</div>
          <div class="product-discount">${discount}% off</div>
        </div>
        <button class="btn-add-product" onclick="addToCart(this, '${p.name}', ${p.price}, '${p.emoji}')" title="Add to Cart">+</button>
      </div>
    </div>
  `;
  return card;
}

function getStars(rating) {
  const full = Math.floor(rating);
  let s = '';
  for (let i = 0; i < full; i++) s += '★';
  if (rating % 1 >= 0.5) s += '★';
  while (s.length < 5) s += '☆';
  return s;
}

/* =====================================================================
   FILTER — UNCHANGED
   ===================================================================== */
function filterProducts(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const grid = document.getElementById('productsGrid');
  grid.style.opacity = '0';
  grid.style.transform = 'translateY(16px)';
  grid.style.transition = 'opacity 0.25s, transform 0.25s';
  setTimeout(() => {
    renderProducts(cat, true);
    grid.style.opacity = '1';
    grid.style.transform = 'none';
  }, 250);
}

function filterAndScroll(cat) {
  const btns = document.querySelectorAll('.filter-btn');
  let found = null;
  btns.forEach(b => { if (b.textContent.includes(cat)) found = b; });
  filterProducts(cat, found || btns[0]);
  const section = document.getElementById('products');
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function loadMoreProducts() {
  const btn = document.querySelector('.btn-load-more');
  const origText = btn.innerHTML;
  btn.innerHTML = 'Loading... ⟳';
  btn.disabled = true;
  setTimeout(() => {
    renderProducts(currentFilter, false);
    btn.innerHTML = origText;
    btn.disabled = false;
  }, 600);
}

/* =====================================================================
   CART — UNCHANGED
   ===================================================================== */
function addToCart(btnEl, name, price, emoji) {
  const existing = cart.find(i => i.name === name);
  if (existing) existing.qty += 1;
  else cart.push({ name, price, emoji, qty: 1 });
  saveCartToStorage();
  updateCartUI();
  if (btnEl) {
    const orig = btnEl.textContent || btnEl.innerHTML;
    const isCircle = btnEl.classList.contains('btn-add-product');
    btnEl.textContent = '✓';
    btnEl.classList.add('added');
    setTimeout(() => { btnEl.textContent = isCircle ? '+' : orig; btnEl.classList.remove('added'); }, 1400);
  }
  showToast(`🛒 ${name} added to cart!`);
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const countEl = document.getElementById('cartCount');
  if (countEl) {
    countEl.textContent = total;
    countEl.style.transform = 'scale(1.4)';
    setTimeout(() => { countEl.style.transform = ''; }, 300);
  }
  const itemCountEl = document.getElementById('cartItemCount');
  if (itemCountEl) itemCountEl.textContent = `(${total} item${total !== 1 ? 's' : ''})`;
  renderCartItems();
  updateCartSubtotal();
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const emptyEl = document.getElementById('cartEmpty');
  const footerEl = document.getElementById('cartFooter');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = '';
    container.appendChild(document.getElementById('cartEmpty') || createCartEmpty());
    if (emptyEl) emptyEl.style.display = '';
    if (footerEl) footerEl.style.display = 'none';
    return;
  }
  if (emptyEl) emptyEl.style.display = 'none';
  if (footerEl) footerEl.style.display = '';
  const oldItems = container.querySelectorAll('.cart-item');
  oldItems.forEach(el => el.remove());
  cart.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString()}</div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="updateCartQty(${idx}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="updateCartQty(${idx}, 1)">+</button>
          <button class="remove-btn" onclick="removeFromCart(${idx})">Remove</button>
        </div>
      </div>
    `;
    container.appendChild(el);
  });
}

function createCartEmpty() {
  const div = document.createElement('div');
  div.className = 'cart-empty'; div.id = 'cartEmpty';
  div.innerHTML = `<div class="cart-empty-icon">🛒</div><p>Your cart is empty</p><a href="#products" onclick="closeCart()" class="btn-shop-now">Shop Now →</a>`;
  return div;
}
function updateCartQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCartToStorage(); updateCartUI();
}
function removeFromCart(idx) {
  const name = cart[idx].name;
  cart.splice(idx, 1);
  saveCartToStorage(); updateCartUI();
  showToast(`Removed ${name} from cart.`);
}
function updateCartSubtotal() {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const el = document.getElementById('cartSubtotal');
  if (el) el.textContent = `₹${total.toLocaleString()}`;
}

function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  renderCartItems();
}
function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* =====================================================================
   PROCEED TO CHECKOUT
   ===================================================================== */
function proceedToCheckout() {
  const u = getCurrentUser();
  if (!u) {
    closeCart();
    showToast('👤 Please login to checkout!');
    setTimeout(openAuthModal, 400);
    return;
  }
  if (cart.length === 0) { showToast('🛒 Your cart is empty!'); return; }
  closeCart();
  openPaymentPage();
}

/* =====================================================================
   PAYMENT PAGE
   ===================================================================== */
function openPaymentPage() {
  const overlay = document.getElementById('paymentOverlay');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  renderPaymentSummary();
  // Pre-fill name/phone from user
  const u = getCurrentUser();
  if (u) {
    const nameEl = document.getElementById('addrName');
    const phoneEl = document.getElementById('addrPhone');
    if (nameEl && !nameEl.value) nameEl.value = u.name || '';
    if (phoneEl && !phoneEl.value) phoneEl.value = u.phone || '';
  }
}

function closePayment() {
  document.getElementById('paymentOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function renderPaymentSummary() {
  const container = document.getElementById('paymentOrderItems');
  if (!container) return;
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  container.innerHTML = cart.map(item => `
    <div class="pay-order-item">
      <div class="poi-emoji">${item.emoji}</div>
      <div class="poi-info">
        <div class="poi-name">${item.name}</div>
        <div class="poi-qty">Qty: ${item.qty}</div>
      </div>
      <div class="poi-price">₹${(item.price * item.qty).toLocaleString()}</div>
    </div>
  `).join('');
  const totalEl = document.getElementById('payTotalAmount');
  const grandEl = document.getElementById('payGrandTotal');
  const btnAmtEl = document.getElementById('payBtnAmount');
  const codExtra = selectedPayMethod === 'cod' ? 40 : 0;
  const grand = total + codExtra;
  if (totalEl) totalEl.textContent = '₹' + total.toLocaleString();
  if (grandEl) grandEl.textContent = '₹' + grand.toLocaleString();
  if (btnAmtEl) btnAmtEl.textContent = '₹' + grand.toLocaleString();
}

function selectPayMethod(method) {
  selectedPayMethod = method;
  ['upi', 'card', 'netbank', 'cod'].forEach(m => {
    const card = document.getElementById('pm-' + m);
    const radio = document.getElementById('pr-' + m);
    const body = document.getElementById('pmb-' + m);
    if (card) card.classList.toggle('active', m === method);
    if (radio) radio.classList.toggle('active', m === method);
    if (body) body.style.display = (m === method) ? '' : 'none';
  });
  renderPaymentSummary(); // update total for COD
}

function setUpiApp(app) {
  const input = document.getElementById('upiId');
  if (input) input.placeholder = `Enter ${app} UPI ID`;
  showToast(`${app} selected ✓`);
}

function formatCardNumber(el) {
  let v = el.value.replace(/\D/g, '').substring(0, 16);
  el.value = v.replace(/(\d{4})(?=\d)/g, '$1 ');
}
function formatExpiry(el) {
  let v = el.value.replace(/\D/g, '').substring(0, 4);
  if (v.length >= 2) v = v.substring(0, 2) + ' / ' + v.substring(2);
  el.value = v;
}

function placeOrder() {
  // Check payment gateway status
  if (selectedPayMethod !== 'cod' && !paymentOnline) {
    document.getElementById('paymentDownModal').classList.add('open');
    return;
  }

  // Validate address
  const name  = document.getElementById('addrName')?.value.trim();
  const phone = document.getElementById('addrPhone')?.value.trim();
  const line1 = document.getElementById('addrLine1')?.value.trim();
  const city  = document.getElementById('addrCity')?.value.trim();
  const pin   = document.getElementById('addrPin')?.value.trim();
  const state = document.getElementById('addrState')?.value;
  const errEl = document.getElementById('paymentError');

  if (!name || !phone || !line1 || !city || !pin || !state) {
    if (errEl) errEl.textContent = '⚠️ Please fill in all delivery address fields.';
    return;
  }
  if (errEl) errEl.textContent = '';

  // Validate payment fields
  if (selectedPayMethod === 'upi') {
    const upi = document.getElementById('upiId')?.value.trim();
    if (!upi) { if (errEl) errEl.textContent = '⚠️ Please enter your UPI ID.'; return; }
  }
  if (selectedPayMethod === 'card') {
    const cn = document.getElementById('cardNum')?.value.replace(/\s/g,'');
    const cname = document.getElementById('cardName')?.value.trim();
    const exp = document.getElementById('cardExpiry')?.value.trim();
    const cvv = document.getElementById('cardCvv')?.value.trim();
    if (!cn || cn.length < 16 || !cname || !exp || cvv.length < 3) {
      if (errEl) errEl.textContent = '⚠️ Please fill in all card details correctly.';
      return;
    }
  }
  if (selectedPayMethod === 'netbank') {
    const bank = document.getElementById('bankSelect')?.value;
    if (!bank) { if (errEl) errEl.textContent = '⚠️ Please select your bank.'; return; }
  }

  // Create order
  const u = getCurrentUser();
  const codExtra = selectedPayMethod === 'cod' ? 40 : 0;
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0) + codExtra;
  const orderId = 'NV-' + Date.now().toString().slice(-6);
  const address = `${line1}, ${city}, ${state} - ${pin}`;

  const order = {
    orderId, userEmail: u.email, userName: u.name,
    items: cart.map(i => ({ name: i.name, emoji: i.emoji, qty: i.qty, price: i.price })),
    total, payMethod: selectedPayMethod.toUpperCase(),
    address, createdAt: new Date().toISOString()
  };

  try {
    const orders = JSON.parse(localStorage.getItem('nv_orders') || '[]');
    orders.push(order);
    localStorage.setItem('nv_orders', JSON.stringify(orders));
  } catch(e) {}

  // Show success
  closePayment();
  showOrderSuccess(order);

  // Clear cart
  cart = [];
  saveCartToStorage();
  updateCartUI();
}

function showOrderSuccess(order) {
  const modal = document.getElementById('orderSuccessModal');
  const idEl = document.getElementById('successOrderId');
  const itemsEl = document.getElementById('successItemsList');
  if (idEl) idEl.textContent = `Order ${order.orderId}`;
  if (itemsEl) {
    itemsEl.innerHTML = order.items.map(i => `
      <div class="success-item">${i.emoji} ${i.name} ×${i.qty} — ₹${(i.price*i.qty).toLocaleString()}</div>
    `).join('');
  }
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeOrderSuccess() {
  document.getElementById('orderSuccessModal').classList.remove('open');
  document.body.style.overflow = '';
}

function closePaymentDownModal(event, force = false) {
  if (force || (event && event.target === document.getElementById('paymentDownModal'))) {
    document.getElementById('paymentDownModal').classList.remove('open');
  }
}

function tryCoD() {
  closePaymentDownModal(null, true);
  selectPayMethod('cod');
  showToast('💵 COD selected — no online payment needed!');
}

/* =====================================================================
   WISHLIST — UNCHANGED
   ===================================================================== */
function toggleWishlist(event, id) {
  event.stopPropagation();
  const btn = event.currentTarget;
  const idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    btn.innerHTML = '❤️'; btn.classList.add('active');
    showToast('❤️ Added to wishlist!');
  } else {
    wishlist.splice(idx, 1);
    btn.innerHTML = '♡'; btn.classList.remove('active');
    showToast('Removed from wishlist.');
  }
  saveWishlistToStorage();
  updateWishlistUI();
}
function updateWishlistUI() {
  const el = document.getElementById('wishlistCount');
  if (el) el.textContent = wishlist.length;
}
function showWishlist() {
  if (wishlist.length === 0) { showToast('Your wishlist is empty! Heart products to save them ♡'); return; }
  showToast(`❤️ ${wishlist.length} item${wishlist.length > 1 ? 's' : ''} in your wishlist!`);
}

/* =====================================================================
   PRODUCT QUICK VIEW MODAL — UNCHANGED
   ===================================================================== */
function openModal(event, id) {
  event.stopPropagation();
  const p = PRODUCTS.find(pr => pr.id === id);
  if (!p) return;
  currentModalProduct = p; modalQty = 1;
  document.getElementById('qtyVal').textContent = '1';
  const discount = Math.round((1 - p.price / p.oldPrice) * 100);
  document.getElementById('modalEmoji').textContent = p.emoji;
  document.getElementById('modalCat').textContent = p.cat;
  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalPrice').textContent = `₹${p.price.toLocaleString()}`;
  document.getElementById('modalOld').textContent = `₹${p.oldPrice.toLocaleString()}`;
  document.getElementById('modalSave').textContent = `${discount}% OFF`;
  document.getElementById('modalDesc').textContent = p.desc;
  const starsEl = document.getElementById('modalRating');
  starsEl.innerHTML = `<span class="stars">${getStars(p.rating)}</span> <span class="rating-count">${p.rating} (${p.reviews.toLocaleString()} reviews)</span>`;
  const badgeEl = document.getElementById('modalBadge');
  badgeEl.innerHTML = p.badge ? `<span class="product-badge-tag ${p.badgeClass}">${p.badge}</span>` : '';
  document.getElementById('modalFeatures').innerHTML = p.features.map(f => `<span>${f}</span>`).join('');
  const wishBtn = document.getElementById('modalWishBtn');
  if (wishlist.includes(p.id)) { wishBtn.textContent = '❤️ Wishlisted'; wishBtn.classList.add('active'); }
  else { wishBtn.textContent = '♡ Wishlist'; wishBtn.classList.remove('active'); }
  document.getElementById('modalCartBtn').textContent = '🛒 Add to Cart';
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeProductModal() {
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
  currentModalProduct = null;
}
function closeModal(event) {
  if (event.target === document.getElementById('productModal')) closeProductModal();
}
function changeQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  document.getElementById('qtyVal').textContent = modalQty;
}
function addFromModal() {
  if (!currentModalProduct) return;
  for (let i = 0; i < modalQty; i++) {
    const existing = cart.find(it => it.name === currentModalProduct.name);
    if (existing) existing.qty += 1;
    else cart.push({ name: currentModalProduct.name, price: currentModalProduct.price, emoji: currentModalProduct.emoji, qty: 1 });
  }
  saveCartToStorage(); updateCartUI();
  const btn = document.getElementById('modalCartBtn');
  btn.textContent = `✓ ${modalQty} Added!`;
  btn.style.background = 'var(--green)';
  setTimeout(() => { btn.textContent = '🛒 Add to Cart'; btn.style.background = ''; }, 1600);
  showToast(`🛒 ${currentModalProduct.name} (x${modalQty}) added to cart!`);
}
function toggleWishlistModal() {
  if (!currentModalProduct) return;
  const id = currentModalProduct.id;
  const btn = document.getElementById('modalWishBtn');
  const idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id); btn.textContent = '❤️ Wishlisted'; btn.classList.add('active');
    showToast('❤️ Added to wishlist!');
  } else {
    wishlist.splice(idx, 1); btn.textContent = '♡ Wishlist'; btn.classList.remove('active');
    showToast('Removed from wishlist.');
  }
  saveWishlistToStorage(); updateWishlistUI();
  const gridCard = document.querySelector(`.product-card[data-id="${id}"] .wishlist-heart`);
  if (gridCard) {
    if (wishlist.includes(id)) { gridCard.innerHTML = '❤️'; gridCard.classList.add('active'); }
    else { gridCard.innerHTML = '♡'; gridCard.classList.remove('active'); }
  }
}

/* =====================================================================
   MOBILE MENU — UNCHANGED
   ===================================================================== */
function toggleMenu() {
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('mobileOverlay');
  const toggle = document.getElementById('menuToggle');
  const isOpen = drawer.classList.contains('open');
  if (isOpen) {
    drawer.classList.remove('open'); overlay.classList.remove('open');
    toggle.classList.remove('active'); document.body.style.overflow = '';
  } else {
    drawer.classList.add('open'); overlay.classList.add('open');
    toggle.classList.add('active'); document.body.style.overflow = 'hidden';
  }
}

/* =====================================================================
   NEWSLETTER — UNCHANGED
   ===================================================================== */
function subscribeEmail() {
  const input = document.getElementById('nlEmail');
  const btn = document.querySelector('.nl-btn');
  const wrap = document.getElementById('nlFormWrap');
  if (!input) return;
  const email = input.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    input.style.border = '2px solid var(--red)'; input.style.color = 'var(--red)';
    input.placeholder = 'Please enter a valid email';
    setTimeout(() => { input.style.border = ''; input.style.color = ''; input.placeholder = 'Enter your email address'; }, 2000);
    return;
  }
  btn.textContent = '✓ Subscribed!'; btn.style.background = 'var(--green)'; input.value = '';
  wrap.innerHTML = `<div style="text-align:center;padding:20px 0"><div style="font-size:48px;margin-bottom:12px">🎉</div><div style="font-size:18px;font-weight:700;color:#fff;margin-bottom:8px">You're in!</div><div style="font-size:14px;color:rgba(255,255,255,0.55)">Welcome to the NexVault family. Check your inbox!</div></div>`;
  showToast('🎉 Successfully subscribed! Check your inbox.');
}

/* =====================================================================
   TESTIMONIALS SLIDER — UNCHANGED
   ===================================================================== */
let currentSlideGroup = 0;
function getCardsPerView() { return window.innerWidth <= 600 ? 1 : window.innerWidth <= 900 ? 2 : 3; }

function setupSliderDots() {
  const slider = document.getElementById('testimonialSlider');
  const dotsContainer = document.getElementById('sliderDots');
  if (!slider || !dotsContainer) return;
  const cards = slider.querySelectorAll('.testi-card');
  const perView = getCardsPerView();
  const groups = Math.ceil(cards.length / perView);
  dotsContainer.innerHTML = '';
  for (let i = 0; i < groups; i++) {
    const dot = document.createElement('div');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlideGroup(i);
    dotsContainer.appendChild(dot);
  }
}
function goToSlideGroup(group) {
  const slider = document.getElementById('testimonialSlider');
  const dotsContainer = document.getElementById('sliderDots');
  if (!slider || !dotsContainer) return;
  const cards = slider.querySelectorAll('.testi-card');
  const perView = getCardsPerView();
  const groups = Math.ceil(cards.length / perView);
  currentSlideGroup = Math.max(0, Math.min(group, groups - 1));
  cards.forEach((card, idx) => {
    const start = currentSlideGroup * perView;
    const visible = idx >= start && idx < start + perView;
    card.style.display = visible ? '' : 'none';
    if (visible) { card.style.animation = 'none'; card.offsetHeight; card.style.animation = 'slideIn 0.35s ease'; }
  });
  const dots = dotsContainer.querySelectorAll('.slider-dot');
  dots.forEach((d, i) => d.classList.toggle('active', i === currentSlideGroup));
}
function slideTestimonials(direction) {
  const slider = document.getElementById('testimonialSlider');
  const dotsContainer = document.getElementById('sliderDots');
  if (!slider || !dotsContainer) return;
  const perView = getCardsPerView();
  const cards = slider.querySelectorAll('.testi-card');
  const groups = Math.ceil(cards.length / perView);
  currentSlideGroup = (currentSlideGroup + direction + groups) % groups;
  goToSlideGroup(currentSlideGroup);
}
window.addEventListener('resize', () => { setupSliderDots(); goToSlideGroup(0); });

/* =====================================================================
   SCROLL REVEAL — UNCHANGED
   ===================================================================== */
function setupScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        setTimeout(() => { e.target.classList.add('visible'); }, 80);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  const gridObserver = new MutationObserver((mutations) => {
    mutations.forEach(m => {
      m.addedNodes.forEach(node => {
        if (node.classList && node.classList.contains('reveal')) observer.observe(node);
      });
    });
  });
  const grid = document.getElementById('productsGrid');
  if (grid) gridObserver.observe(grid, { childList: true });
}

/* =====================================================================
   HEADER SCROLL — UNCHANGED
   ===================================================================== */
function setupHeaderScroll() {
  window.addEventListener('scroll', () => {
    const header = document.getElementById('siteHeader');
    if (!header) return;
    if (window.scrollY > 10) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }, { passive: true });
}

/* =====================================================================
   SCROLL TOP BUTTON — UNCHANGED
   ===================================================================== */
function setupScrollTopBtn() {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) btn.classList.add('visible');
    else btn.classList.remove('visible');
  }, { passive: true });
}

/* =====================================================================
   CATEGORY NAV — UNCHANGED
   ===================================================================== */
function setupCatNavLinks() {
  const links = document.querySelectorAll('.cat-link');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      const text = link.textContent.trim().replace(/^[^\s]+\s/, '');
      if (text === 'All') filterProducts('all', document.querySelector('.filter-btn'));
      else {
        const catMap = { 'Audio':'Audio','Charging':'Charging','Smart Home':'Smart Home','Desk Setup':'Desk Setup','Mobile':'Mobile','Gaming':'Gaming','Wearables':'Mobile','Cables & Hubs':'Desk Setup' };
        const cat = catMap[text];
        if (cat) filterAndScroll(cat);
      }
    });
  });
}

/* =====================================================================
   TOAST — UNCHANGED
   ===================================================================== */
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.classList.add('show');
  toastTimer = setTimeout(() => { toast.classList.remove('show'); }, 2800);
}

/* =====================================================================
   KEYBOARD SUPPORT — UNCHANGED
   ===================================================================== */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProductModal();
    closeCart();
    closePayment();
    closeAuthModal(null, true);
    closeAdmin();
    if (document.getElementById('mobileDrawer').classList.contains('open')) toggleMenu();
  }
});

/* =====================================================================
   SEARCH BAR — UNCHANGED
   ===================================================================== */
const searchInput = document.querySelector('.header-search input');
const searchBtn = document.querySelector('.search-btn');
if (searchInput && searchBtn) {
  const doSearch = () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) { renderProducts('all', true); return; }
    const grid = document.getElementById('productsGrid');
    grid.style.opacity = '0';
    setTimeout(() => {
      grid.innerHTML = '';
      const results = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
      if (results.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--ink-light);padding:40px 0"><div style="font-size:48px;margin-bottom:12px">🔍</div><div style="font-size:16px;font-weight:600">No results for "${searchInput.value}"</div><div style="font-size:14px;margin-top:8px">Try different keywords</div></div>`;
      } else {
        results.forEach((p, i) => {
          const card = createProductCard(p, i);
          grid.appendChild(card);
          setTimeout(() => card.classList.add('visible'), i * 60);
        });
        displayedCount = results.length;
        showToast(`🔍 ${results.length} result${results.length !== 1 ? 's' : ''} found`);
      }
      grid.style.opacity = '1';
    }, 200);
    const section = document.getElementById('products');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  searchBtn.addEventListener('click', doSearch);
  searchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(); });
}

/* =====================================================================
   DRAWER SEARCH — UNCHANGED
   ===================================================================== */
const drawerInput = document.querySelector('.drawer-search input');
if (drawerInput) {
  drawerInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const searchInputMain = document.querySelector('.header-search input');
      if (searchInputMain) searchInputMain.value = drawerInput.value;
      toggleMenu();
      const section = document.getElementById('products');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
      showToast(`Searching for "${drawerInput.value}"`);
    }
  });
}

/* =====================================================================
   FLOATING CHIPS — UNCHANGED
   ===================================================================== */
function positionChips() {
  const chipA = document.querySelector('.chip-a');
  const chipB = document.querySelector('.chip-b');
  if (window.innerWidth < 480) {
    if (chipA) chipA.style.display = 'none';
    if (chipB) chipB.style.display = 'none';
  }
}
positionChips();
window.addEventListener('resize', positionChips);

/* =====================================================================
   PRODUCT CARD CLICK → MODAL — UNCHANGED
   ===================================================================== */
document.addEventListener('click', (e) => {
  const card = e.target.closest('.product-card');
  if (!card) return;
  if (e.target.classList.contains('btn-add-product') || e.target.classList.contains('wishlist-heart') || e.target.classList.contains('quick-view-btn')) return;
  const id = parseInt(card.getAttribute('data-id'));
  if (id) openModal(e, id);
});

/* =====================================================================
   AUTO-CYCLE TESTIMONIALS — UNCHANGED
   ===================================================================== */
let autoSlideInterval = setInterval(() => { slideTestimonials(1); }, 6000);
const testiSlider = document.getElementById('testimonialSlider');
if (testiSlider) {
  testiSlider.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
  testiSlider.addEventListener('mouseleave', () => {
    autoSlideInterval = setInterval(() => slideTestimonials(1), 6000);
  });
}

/* =====================================================================
   SMOOTH SCROLL ON NAV CLICK — UNCHANGED
   ===================================================================== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});