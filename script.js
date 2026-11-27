// ==================== LOCAL STORAGE KEYS ====================
const STORAGE_KEYS = {
  USERS: 'noirbites_users_v1',
  SESSION: 'noirbites_session_v1',
  MENU: 'noirbites_menu_v1',
  CART: 'noirbites_cart_v1',
  ACTIVE_ORDER: 'noirbites_active_order_v1',
  HISTORY: 'noirbites_history_v1',
  LOCATION: 'noirbites_location_v1'
};

// ==================== DEFAULT MENU ITEMS ====================
const DEFAULT_MENU = [
  {
    id: 'dish-1',
    name: 'Black Truffle Wagyu Burger',
    kitchen: 'Obsidian Grill',
    price: 18.50,
    category: 'Burgers',
    rating: 4.9,
    time: 22,
    veg: false,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    desc: 'Double wagyu smash patties, aged gruyere, black truffle aioli, and brioche bun.'
  },
  {
    id: 'dish-2',
    name: 'Charred Burrata & Hot Honey Pizza',
    kitchen: 'Ember & Stone',
    price: 16.99,
    category: 'Pizza',
    rating: 4.8,
    time: 25,
    veg: true,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    desc: 'Wood-fired sourdough crust, creamy burrata, basil leaves, and chili-infused honey.'
  },
  {
    id: 'dish-3',
    name: 'Spicy Salmon & Aburi Roll Platter',
    kitchen: 'Kuro Sushi Bar',
    price: 21.00,
    category: 'Asian',
    rating: 4.9,
    time: 28,
    veg: false,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80',
    desc: '10-piece torch-seared salmon rolls, avocado, sesame ponzu, and pickled ginger.'
  },
  {
    id: 'dish-4',
    name: 'Smoked Paneer Tikka Dum Biryani',
    kitchen: 'Royal Deccan Spice',
    price: 15.50,
    category: 'Indian',
    rating: 4.7,
    time: 30,
    veg: true,
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
    desc: 'Aromatic long-grain basmati rice layered with char-grilled paneer, saffron, and mint raita.'
  },
  {
    id: 'dish-5',
    name: 'Crispy Chickpea & Avocado Harvest Bowl',
    kitchen: 'GreenPulse Kitchen',
    price: 13.75,
    category: 'Healthy',
    rating: 4.6,
    time: 18,
    veg: true,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    desc: 'Quinoa, roasted chickpeas, hass avocado, edamame, and lemon-tahini dressing.'
  },
  {
    id: 'dish-6',
    name: 'Belgian Dark Chocolate Lava Cake',
    kitchen: 'Velvet Patisserie',
    price: 9.50,
    category: 'Desserts',
    rating: 4.9,
    time: 15,
    veg: true,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=600&q=80',
    desc: 'Warm 70% dark chocolate fondant with a molten core and vanilla bean cream.'
  },
  {
    id: 'dish-7',
    name: 'Nashville Hot Chicken Brioche',
    kitchen: 'Obsidian Grill',
    price: 15.25,
    category: 'Burgers',
    rating: 4.7,
    time: 24,
    veg: false,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80',
    desc: 'Crispy cayenne-glazed chicken thigh, dill pickles, slaw, and toasted potato bun.'
  },
  {
    id: 'dish-8',
    name: 'Truffle Mushroom Rigatoni',
    kitchen: 'Ember & Stone',
    price: 17.25,
    category: 'Asian',
    rating: 4.8,
    time: 26,
    veg: true,
    image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=600&q=80',
    desc: 'Bronze-die rigatoni tossed with wild cremini mushrooms, parmesan, and roasted garlic cream.'
  }
];

const DEFAULT_DEMO_USER = {
  name: 'Alex Mercer',
  phone: '9876543210',
  email: 'alex@noirbites.com',
  password: 'Demo@123'
};

// ==================== APPLICATION STATE ====================
let state = {
  users: [],
  currentUser: null,
  menu: [],
  cart: [],
  activeOrder: null,
  history: [],
  selectedCategory: 'All',
  promoApplied: false,
  authMode: 'login'
};

let trackingInterval = null;

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  loadStateFromStorage();
  bindLocationSelector();
  updateAuthUI();
  renderMenu();
  renderStoredMenuList();
  renderCart();
  renderTrackingView();
  startTrackingLoop();
});

function loadStateFromStorage() {
  const storedUsers = localStorage.getItem(STORAGE_KEYS.USERS);
  if (storedUsers) {
    state.users = JSON.parse(storedUsers);
  } else {
    state.users = [DEFAULT_DEMO_USER];
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(state.users));
  }

  const storedSession = localStorage.getItem(STORAGE_KEYS.SESSION);
  state.currentUser = storedSession ? JSON.parse(storedSession) : null;

  const storedMenu = localStorage.getItem(STORAGE_KEYS.MENU);
  if (storedMenu) {
    state.menu = JSON.parse(storedMenu);
  } else {
    state.menu = [...DEFAULT_MENU];
    localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(state.menu));
  }

  const storedCart = localStorage.getItem(STORAGE_KEYS.CART);
  state.cart = storedCart ? JSON.parse(storedCart) : [];

  const storedActiveOrder = localStorage.getItem(STORAGE_KEYS.ACTIVE_ORDER);
  state.activeOrder = storedActiveOrder ? JSON.parse(storedActiveOrder) : null;

  const storedHistory = localStorage.getItem(STORAGE_KEYS.HISTORY);
  state.history = storedHistory ? JSON.parse(storedHistory) : [];

  const storedLocation = localStorage.getItem(STORAGE_KEYS.LOCATION);
  if (storedLocation) {
    const locSelect = document.getElementById('location-select');
    if (locSelect) locSelect.value = storedLocation;
  }
}

function bindLocationSelector() {
  const locSelect = document.getElementById('location-select');
  locSelect.addEventListener('change', (e) => {
    localStorage.setItem(STORAGE_KEYS.LOCATION, e.target.value);
    showToast(`Delivery location set to ${e.target.value}`, 'success');
  });
}

// ==================== TOAST HELPER ====================
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 250);
  }, 3000);
}

// ==================== VIEW NAVIGATION ====================
function switchView(viewName) {
  const views = ['menu', 'auth', 'add-food', 'tracking'];
  views.forEach((v) => {
    const el = document.getElementById(`view-${v}`);
    if (el) el.classList.toggle('hidden', v !== viewName);
  });

  document.querySelectorAll('.nav-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.view === viewName);
  });

  if (viewName === 'menu') renderMenu();
  if (viewName === 'add-food') renderStoredMenuList();
  if (viewName === 'tracking') renderTrackingView();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== AUTHENTICATION & SESSION ====================
function switchAuthMode(mode) {
  state.authMode = mode;
  const isSignup = mode === 'signup';

  document.getElementById('tab-login').classList.toggle('active', !isSignup);
  document.getElementById('tab-signup').classList.toggle('active', isSignup);

  document.getElementById('field-name').classList.toggle('hidden', !isSignup);
  document.getElementById('field-phone').classList.toggle('hidden', !isSignup);
  document.getElementById('field-confirm').classList.toggle('hidden', !isSignup);
  document.getElementById('strength-meter').classList.toggle('hidden', !isSignup);

  document.getElementById('auth-submit-btn').textContent = isSignup
    ? 'Create NoirBites Account'
    : 'Sign In to NoirBites';

  clearAuthErrors();
}

function clearAuthErrors() {
  ['name', 'phone', 'email', 'password', 'confirm'].forEach((field) => {
    const errEl = document.getElementById(`err-${field}`);
    if (errEl) errEl.textContent = '';
  });
  const globalErr = document.getElementById('auth-global-error');
  globalErr.textContent = '';
  globalErr.classList.add('hidden');
}

function togglePasswordVisibility(inputId) {
  const input = document.getElementById(inputId);
  input.type = input.type === 'password' ? 'text' : 'password';
}

function updatePasswordStrength() {
  const pw = document.getElementById('auth-password').value;
  const bar = document.getElementById('strength-bar');
  let score = 0;
  if (pw.length >= 6) score += 25;
  if (pw.length >= 8) score += 25;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 25;
  if (/[0-9!@#$%^&*]/.test(pw)) score += 25;

  bar.style.width = `${score}%`;
  if (score <= 25) bar.style.background = '#ef4444';
  else if (score <= 50) bar.style.background = '#f59e0b';
  else if (score <= 75) bar.style.background = '#38bdf8';
  else bar.style.background = '#10b981';
}

function fillDemoCredentials() {
  switchAuthMode('login');
  document.getElementById('auth-email').value = DEFAULT_DEMO_USER.email;
  document.getElementById('auth-password').value = DEFAULT_DEMO_USER.password;
  showToast('Demo credentials filled. Click Sign In.', 'info');
}

function handleAuthSubmit(e) {
  e.preventDefault();
  clearAuthErrors();

  const name = document.getElementById('auth-name').value.trim();
  const phone = document.getElementById('auth-phone').value.trim();
  const email = document.getElementById('auth-email').value.trim().toLowerCase();
  const password = document.getElementById('auth-password').value;
  const confirm = document.getElementById('auth-confirm').value;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\d{10}$/;
  let isValid = true;

  if (state.authMode === 'signup') {
    if (name.length < 2) {
      document.getElementById('err-name').textContent = 'Please enter your full name (at least 2 characters).';
      isValid = false;
    }
    if (!phoneRegex.test(phone)) {
      document.getElementById('err-phone').textContent = 'Enter a valid 10-digit mobile number.';
      isValid = false;
    }
  }

  if (!emailRegex.test(email)) {
    document.getElementById('err-email').textContent = 'Please enter a valid email address.';
    isValid = false;
  }

  if (password.length < 6) {
    document.getElementById('err-password').textContent = 'Password must be at least 6 characters long.';
    isValid = false;
  }

  if (state.authMode === 'signup' && password !== confirm) {
    document.getElementById('err-confirm').textContent = 'Passwords do not match.';
    isValid = false;
  }

  if (!isValid) return;

  if (state.authMode === 'signup') {
    const exists = state.users.some((u) => u.email === email);
    if (exists) {
      const globalErr = document.getElementById('auth-global-error');
      globalErr.textContent = 'An account with this email already exists. Please sign in instead.';
      globalErr.classList.remove('hidden');
      return;
    }

    const newUser = { name, phone, email, password };
    state.users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(state.users));
    setSession(newUser);
    showToast(`Welcome to NoirBites, ${newUser.name}!`, 'success');
    switchView('menu');
  } else {
    const matchedUser = state.users.find((u) => u.email === email && u.password === password);
    if (!matchedUser) {
      const globalErr = document.getElementById('auth-global-error');
      globalErr.textContent = 'Invalid email or password. Try the demo account or create a new account.';
      globalErr.classList.remove('hidden');
      return;
    }

    setSession(matchedUser);
    showToast(`Signed in as ${matchedUser.name}`, 'success');
    switchView('menu');
  }
}

function setSession(user) {
  const safeSession = { name: user.name, email: user.email, phone: user.phone };
  state.currentUser = safeSession;
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(safeSession));
  updateAuthUI();
}

function logoutUser() {
  state.currentUser = null;
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  updateAuthUI();
  showToast('You have been logged out.', 'info');
}

function updateAuthUI() {
  const guestBox = document.getElementById('auth-nav-guest');
  const userBox = document.getElementById('auth-nav-user');

  if (state.currentUser) {
    guestBox.classList.add('hidden');
    userBox.classList.remove('hidden');
    document.getElementById('user-display-name').textContent = state.currentUser.name.split(' ')[0];
    document.getElementById('user-avatar').textContent = state.currentUser.name.charAt(0).toUpperCase();
  } else {
    guestBox.classList.remove('hidden');
    userBox.classList.add('hidden');
  }
}

// ==================== MENU DISCOVERY, SEARCH & FILTERS ====================
function selectCategory(category) {
  state.selectedCategory = category;
  document.querySelectorAll('.cat-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.cat === category);
  });
  document.getElementById('menu-heading').textContent =
    category === 'All' ? 'Popular Dishes' : `${category} Selection`;
  renderMenu();
}

function renderMenu() {
  const query = document.getElementById('search-input').value.trim().toLowerCase();
  const vegOnly = document.getElementById('veg-only-toggle').checked;
  const sortBy = document.getElementById('sort-select').value;

  let filtered = state.menu.filter((item) => {
    const matchesCat = state.selectedCategory === 'All' || item.category === state.selectedCategory;
    const matchesVeg = !vegOnly || item.veg;
    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.kitchen.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);
    return matchesCat && matchesVeg && matchesSearch;
  });

  if (sortBy === 'rating') {
    filtered = filtered.filter((i) => i.rating >= 4.5).sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'time') {
    filtered.sort((a, b) => a.time - b.time);
  }

  document.getElementById('menu-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'dish' : 'dishes'}`;
  const grid = document.getElementById('menu-grid');

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="panel-card" style="grid-column: 1 / -1; text-align: center; padding: 36px;">
        <h3>No dishes match your filter</h3>
        <p class="muted-text mt-8">Try clearing your search or adding a new dish under "+ Add Food Item".</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const cartEntry = state.cart.find((c) => c.id === item.id);
      const qty = cartEntry ? cartEntry.qty : 0;

      return `
        <article class="food-card">
          <div class="food-img-wrap">
            <img src="${item.image}" alt="${escapeHtml(item.name)}" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80'" />
            <span class="diet-badge ${item.veg ? 'veg' : 'non-veg'}" title="${item.veg ? 'Vegetarian' : 'Non-Vegetarian'}"></span>
            <span class="rating-pill">★ ${item.rating.toFixed(1)}</span>
          </div>
          <div class="food-body">
            <div class="food-meta">
              <span>${escapeHtml(item.kitchen)}</span>
              <span>${item.time} mins</span>
            </div>
            <h3 class="food-title">${escapeHtml(item.name)}</h3>
            <p class="food-desc">${escapeHtml(item.desc)}</p>
            <div class="food-footer">
              <span class="food-price">$${item.price.toFixed(2)}</span>
              ${
                qty > 0
                  ? `
                <div class="qty-stepper">
                  <button onclick="updateCartQty('${item.id}', -1)">−</button>
                  <span>${qty}</span>
                  <button onclick="updateCartQty('${item.id}', 1)">+</button>
                </div>
              `
                  : `<button class="btn-primary-sm" onclick="addToCart('${item.id}')">+ Add</button>`
              }
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

// ==================== ADD FOOD ITEM & CRUD ====================
function setFoodPreset(url) {
  document.getElementById('food-image').value = url;
}

function handleAddFood(e) {
  e.preventDefault();

  ['food-name', 'food-kitchen', 'food-price', 'food-desc'].forEach((id) => {
    document.getElementById(`err-${id}`).textContent = '';
  });

  const name = document.getElementById('food-name').value.trim();
  const kitchen = document.getElementById('food-kitchen').value.trim();
  const price = parseFloat(document.getElementById('food-price').value);
  const category = document.getElementById('food-category').value;
  const time = parseInt(document.getElementById('food-time').value, 10) || 25;
  const image = document.getElementById('food-image').value.trim() || DEFAULT_MENU[0].image;
  const desc = document.getElementById('food-desc').value.trim();
  const veg = document.getElementById('food-veg').checked;

  let valid = true;
  if (!name) {
    document.getElementById('err-food-name').textContent = 'Dish name is required.';
    valid = false;
  }
  if (!kitchen) {
    document.getElementById('err-food-kitchen').textContent = 'Kitchen name is required.';
    valid = false;
  }
  if (isNaN(price) || price <= 0) {
    document.getElementById('err-food-price').textContent = 'Enter a valid price greater than $0.';
    valid = false;
  }
  if (!desc) {
    document.getElementById('err-food-desc').textContent = 'Please add a short dish description.';
    valid = false;
  }

  if (!valid) return;

  const newDish = {
    id: `dish-${Date.now()}`,
    name,
    kitchen,
    price,
    category,
    rating: 4.8,
    time,
    veg,
    image,
    desc
  };

  state.menu.unshift(newDish);
  localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(state.menu));

  document.getElementById('add-food-form').reset();
  document.getElementById('food-image').value = DEFAULT_MENU[1].image;
  document.getElementById('food-time').value = 25;

  renderMenu();
  renderStoredMenuList();
  showToast(`"${newDish.name}" added to menu and saved in Local Storage!`, 'success');
}

function deleteFoodItem(dishId) {
  state.menu = state.menu.filter((item) => item.id !== dishId);
  state.cart = state.cart.filter((item) => item.id !== dishId);
  localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(state.menu));
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
  renderMenu();
  renderStoredMenuList();
  renderCart();
  showToast('Dish removed from menu.', 'info');
}

function resetDefaultMenu() {
  state.menu = [...DEFAULT_MENU];
  localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(state.menu));
  renderMenu();
  renderStoredMenuList();
  showToast('Menu restored to default dishes.', 'success');
}

function renderStoredMenuList() {
  const container = document.getElementById('stored-items-list');
  container.innerHTML = state.menu
    .map(
      (item) => `
      <div class="stored-item">
        <div class="stored-item-left">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" />
          <div>
            <strong>${escapeHtml(item.name)}</strong>
            <span class="muted-text block">${escapeHtml(item.category)} • $${item.price.toFixed(2)}</span>
          </div>
        </div>
        <button class="btn-ghost-danger" onclick="deleteFoodItem('${item.id}')">Remove</button>
      </div>
    `
    )
    .join('');
}

// ==================== CART & BILLING ====================
function toggleCart(open) {
  document.getElementById('cart-drawer').classList.toggle('open', open);
  document.getElementById('cart-backdrop').classList.toggle('hidden', !open);
}

function addToCart(dishId) {
  const dish = state.menu.find((m) => m.id === dishId);
  if (!dish) return;

  const existing = state.cart.find((c) => c.id === dishId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      image: dish.image,
      qty: 1
    });
  }

  saveCart();
  renderMenu();
  renderCart();
  showToast(`Added "${dish.name}" to cart`, 'success');
}

function updateCartQty(dishId, delta) {
  const entry = state.cart.find((c) => c.id === dishId);
  if (!entry) return;

  entry.qty += delta;
  if (entry.qty <= 0) {
    state.cart = state.cart.filter((c) => c.id !== dishId);
  }

  saveCart();
  renderMenu();
  renderCart();
}

function saveCart() {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
}

function applyPromoCode() {
  const code = document.getElementById('promo-input').value.trim().toUpperCase();
  const statusEl = document.getElementById('promo-status');

  if (code === 'WELCOME20') {
    state.promoApplied = true;
    statusEl.style.color = '#10b981';
    statusEl.textContent = 'WELCOME20 applied: 20% off item subtotal!';
    showToast('20% promo discount applied!', 'success');
  } else {
    state.promoApplied = false;
    statusEl.style.color = '#ef4444';
    statusEl.textContent = 'Invalid promo code. Try WELCOME20.';
  }
  renderCart();
}

function calculateBill() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = subtotal === 0 || subtotal >= 35 ? 0 : 3.99;
  const tax = subtotal * 0.08;
  const discount = state.promoApplied ? subtotal * 0.2 : 0;
  const total = Math.max(0, subtotal + deliveryFee + tax - discount);
  return { subtotal, deliveryFee, tax, discount, total };
}

function renderCart() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cart-badge').textContent = totalQty;

  const container = document.getElementById('cart-items-container');
  const footer = document.getElementById('cart-footer');

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding: 48px 16px;">
        <h3>Your cart is empty</h3>
        <p class="muted-text mt-8">Add delicious dishes from the menu to get started.</p>
      </div>
    `;
    footer.classList.add('hidden');
    return;
  }

  footer.classList.remove('hidden');
  container.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item-card">
        <div style="display:flex; align-items:center; gap:10px;">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" />
          <div>
            <strong style="font-size:0.88rem;">${escapeHtml(item.name)}</strong>
            <span class="muted-text block">$${(item.price * item.qty).toFixed(2)}</span>
          </div>
        </div>
        <div class="qty-stepper">
          <button onclick="updateCartQty('${item.id}', -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateCartQty('${item.id}', 1)">+</button>
        </div>
      </div>
    `
    )
    .join('');

  const bill = calculateBill();
  document.getElementById('bill-subtotal').textContent = `$${bill.subtotal.toFixed(2)}`;
  document.getElementById('bill-delivery').textContent =
    bill.deliveryFee === 0 ? 'FREE' : `$${bill.deliveryFee.toFixed(2)}`;
  document.getElementById('bill-tax').textContent = `$${bill.tax.toFixed(2)}`;

  const discRow = document.getElementById('bill-discount-row');
  if (state.promoApplied && bill.discount > 0) {
    discRow.classList.remove('hidden');
    document.getElementById('bill-discount').textContent = `-$${bill.discount.toFixed(2)}`;
  } else {
    discRow.classList.add('hidden');
  }

  document.getElementById('bill-total').textContent = `$${bill.total.toFixed(2)}`;
}

// ==================== ORDER PLACEMENT & REALISTIC GPS TRACKING ====================
function placeOrder() {
  if (!state.currentUser) {
    toggleCart(false);
    showToast('Please sign in first to place your order.', 'info');
    switchView('auth');
    return;
  }

  if (state.cart.length === 0) return;

  const bill = calculateBill();
  const location = document.getElementById('location-select').value;
  const orderId = `NB-${Math.floor(10000 + Math.random() * 90000)}`;
  const pin = `${Math.floor(1000 + Math.random() * 9000)}`;

  const newOrder = {
    id: orderId,
    pin,
    customer: state.currentUser.name,
    location,
    items: [...state.cart],
    total: bill.total,
    stage: 0, // 0: Confirmed, 1: Preparing, 2: Out for Delivery, 3: Delivered
    progress: 0.08, // 0.0 to 1.0 along GPS route
    secondsRemaining: 24 * 60,
    placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };

  state.activeOrder = newOrder;
  state.cart = [];
  state.promoApplied = false;
  document.getElementById('promo-input').value = '';
  document.getElementById('promo-status').textContent = '';

  state.history.unshift({
    id: newOrder.id,
    total: newOrder.total,
    location: newOrder.location,
    placedAt: newOrder.placedAt,
    itemCount: newOrder.items.reduce((s, i) => s + i.qty, 0)
  });

  localStorage.setItem(STORAGE_KEYS.ACTIVE_ORDER, JSON.stringify(state.activeOrder));
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history));

  toggleCart(false);
  renderMenu();
  renderCart();
  renderTrackingView();
  switchView('tracking');
  showToast(`Order #${orderId} placed! Live GPS tracking active.`, 'success');
}

function startTrackingLoop() {
  if (trackingInterval) clearInterval(trackingInterval);

  trackingInterval = setInterval(() => {
    if (!state.activeOrder) return;

    const order = state.activeOrder;
    if (order.stage < 3) {
      if (order.secondsRemaining > 0) {
        order.secondsRemaining = Math.max(0, order.secondsRemaining - 4);
      }

      // Advance progress smoothly along route
      if (order.stage === 0) {
        order.progress = Math.min(0.2, order.progress + 0.02);
        if (order.progress >= 0.2) order.stage = 1;
      } else if (order.stage === 1) {
        order.progress = Math.min(0.45, order.progress + 0.03);
        if (order.progress >= 0.45) order.stage = 2;
      } else if (order.stage === 2) {
        order.progress = Math.min(1, order.progress + 0.06);
        if (order.progress >= 1) {
          order.stage = 3;
          order.secondsRemaining = 0;
        }
      }

      localStorage.setItem(STORAGE_KEYS.ACTIVE_ORDER, JSON.stringify(order));
      renderTrackingView();
    }
  }, 4000);
}

function advanceTrackingStage() {
  if (!state.activeOrder) return;
  const order = state.activeOrder;

  if (order.stage < 3) {
    order.stage += 1;
    const stageProgressMap = { 0: 0.08, 1: 0.35, 2: 0.72, 3: 1.0 };
    const stageEtaMap = { 0: 1440, 1: 960, 2: 480, 3: 0 };
    order.progress = stageProgressMap[order.stage];
    order.secondsRemaining = stageEtaMap[order.stage];

    localStorage.setItem(STORAGE_KEYS.ACTIVE_ORDER, JSON.stringify(order));
    renderTrackingView();
    showToast(`Order moved to Stage ${order.stage + 1}`, 'info');
  }
}

function renderTrackingView() {
  const dot = document.getElementById('active-order-dot');
  const emptyCard = document.getElementById('tracking-empty');
  const dashboard = document.getElementById('tracking-dashboard');

  renderOrderHistory();

  if (!state.activeOrder) {
    dot.classList.add('hidden');
    emptyCard.classList.remove('hidden');
    dashboard.classList.add('hidden');
    return;
  }

  dot.classList.toggle('hidden', state.activeOrder.stage === 3);
  emptyCard.classList.add('hidden');
  dashboard.classList.remove('hidden');

  const order = state.activeOrder;
  const stageLabels = [
    'ORDER CONFIRMED',
    'CHEF PREPARING',
    'OUT FOR DELIVERY',
    'DELIVERED'
  ];

  document.getElementById('track-status-pill').textContent = stageLabels[order.stage];
  document.getElementById('track-order-id').textContent = `Order #${order.id} • ${order.location}`;
  document.getElementById('track-pin').textContent = order.pin;

  const mins = String(Math.floor(order.secondsRemaining / 60)).padStart(2, '0');
  const secs = String(order.secondsRemaining % 60).padStart(2, '0');
  document.getElementById('track-eta-timer').textContent =
    order.stage === 3 ? 'ARRIVED' : `${mins}:${secs}`;

  // Update 4 timeline steps
  for (let i = 0; i < 4; i++) {
    const stepEl = document.getElementById(`step-${i}`);
    stepEl.classList.remove('active', 'done');
    if (i < order.stage) stepEl.classList.add('done');
    else if (i === order.stage) stepEl.classList.add('active');
  }

  // Update SVG courier position along polyline points
  const routePoints = [
    { x: 80, y: 210 },
    { x: 110, y: 140 },
    { x: 280, y: 140 },
    { x: 280, y: 60 },
    { x: 450, y: 60 },
    { x: 520, y: 60 }
  ];
  const coord = interpolatePolyline(routePoints, order.progress);
  const marker = document.getElementById('courier-marker');
  marker.setAttribute('transform', `translate(${coord.x.toFixed(1)}, ${coord.y.toFixed(1)})`);

  // Animate active path stroke
  const activePath = document.getElementById('route-active');
  const totalLen = activePath.getTotalLength();
  activePath.style.strokeDasharray = totalLen;
  activePath.style.strokeDashoffset = totalLen * (1 - order.progress);

  // Telemetry metrics
  const remainingKm = Math.max(0, (3.4 * (1 - order.progress))).toFixed(1);
  const speed = order.stage === 2 ? Math.floor(28 + Math.sin(order.progress * 20) * 6) : 0;
  document.getElementById('track-distance').textContent = `Distance: ${remainingKm} km`;
  document.getElementById('track-speed').textContent = `Speed: ${speed} km/h`;

  // Receipt
  document.getElementById('track-items-list').innerHTML = order.items
    .map(
      (item) => `
      <div class="receipt-row">
        <span>${item.qty}× ${escapeHtml(item.name)}</span>
        <span>$${(item.price * item.qty).toFixed(2)}</span>
      </div>
    `
    )
    .join('');
  document.getElementById('track-total-paid').textContent = `$${order.total.toFixed(2)}`;
}

function interpolatePolyline(points, t) {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (points.length - 1);
  const idx = Math.min(points.length - 2, Math.floor(scaled));
  const localT = scaled - idx;
  const p1 = points[idx];
  const p2 = points[idx + 1];
  return {
    x: p1.x + (p2.x - p1.x) * localT,
    y: p1.y + (p2.y - p1.y) * localT
  };
}

function sendCourierMessage(e) {
  e.preventDefault();
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;

  const chatBox = document.getElementById('chat-messages');
  const userMsg = document.createElement('div');
  userMsg.className = 'chat-msg user';
  userMsg.textContent = text;
  chatBox.appendChild(userMsg);
  input.value = '';

  setTimeout(() => {
    const reply = document.createElement('div');
    reply.className = 'chat-msg courier';
    reply.textContent = 'Got it! Will keep your PIN ready at dropoff.';
    chatBox.appendChild(reply);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 600);

  chatBox.scrollTop = chatBox.scrollHeight;
}

function renderOrderHistory() {
  const list = document.getElementById('order-history-list');
  if (!state.history || state.history.length === 0) {
    list.innerHTML = `<p class="muted-text">No past orders recorded yet.</p>`;
    return;
  }

  list.innerHTML = state.history
    .map(
      (h) => `
      <div class="history-card">
        <div class="space-between">
          <strong>#${h.id}</strong>
          <span style="color: var(--accent-amber); font-weight: 700;">$${h.total.toFixed(2)}</span>
        </div>
        <span class="muted-text block mt-8">${h.itemCount} items • ${escapeHtml(h.location)}</span>
        <span class="muted-text block" style="font-size:0.75rem;">Placed at ${h.placedAt}</span>
      </div>
    `
    )
    .join('');
}

// ==================== SECURITY HELPER ====================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}