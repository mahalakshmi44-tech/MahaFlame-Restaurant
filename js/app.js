/**
 * MahaFlame Restaurant - Vanilla JavaScript Application
 * Built with HTML5, CSS3, JavaScript (ES6+), and Bootstrap 5
 */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    cart: 'Maha_Flame_cart',
    reservations: 'Maha_Flame_reservations',
    profiles: 'Maha_Flame_profiles'
  };

  const CATEGORIES = [
    'All',
    'South Indian',
    'North Indian',
    'Chinese',
    'Pizza',
    'Desserts'
  ];

  const DEFAULT_AVATAR = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200';

  // Application State
  const state = {
    activeTab: 'home',
    cartItems: loadFromStorage(STORAGE_KEYS.cart, []),
    reservations: loadFromStorage(STORAGE_KEYS.reservations, []),
    guestProfiles: loadFromStorage(STORAGE_KEYS.profiles, INITIAL_GUEST_PROFILES.slice()),
    currentReview: 0,
    searchTerm: '',
    selectedCategory: 'All',
    profileSearch: '',
    profileFavFilter: 'All',
    uploadedAvatar: null,
    checkoutStep: 'cart',
    checkoutData: {
      fullName: '',
      phone: '',
      tableNumber: 'Table 12 (Heritage Room)',
      billRef: ''
    }
  };

  let cartOffcanvas = null;
  let toastInstance = null;

  // Helpers
  function loadFromStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function saveToStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn('Could not save to localStorage:', err);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    const toastEl = document.getElementById('mf-toast');
    const toastBody = document.getElementById('mf-toast-body');
    if (!toastEl || !toastBody) return;
    toastBody.textContent = message;
    if (!toastInstance) {
      toastInstance = new bootstrap.Toast(toastEl, { delay: 2600 });
    }
    toastInstance.show();
  }

  function isItemInCart(itemId) {
    return state.cartItems.some((entry) => entry.menuItem.id === itemId);
  }

  function getTotalCartCount() {
    return state.cartItems.reduce((sum, entry) => sum + entry.quantity, 0);
  }

  function getCartSubtotal() {
    return state.cartItems.reduce((sum, entry) => sum + entry.menuItem.price * entry.quantity, 0);
  }

  // Navigation
  function setActiveTab(tab) {
    state.activeTab = tab;

    document.querySelectorAll('.view-section').forEach((section) => {
      section.classList.toggle('active', section.dataset.view === tab);
    });

    document.querySelectorAll('[data-nav-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.navTab === tab);
    });

    const fab = document.getElementById('persistent-reservation-fab');
    if (fab) {
      fab.classList.toggle('d-none', tab === 'book');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Cart Actions
  function toggleCartItem(itemId) {
    const menuItem = MENU_ITEMS.find((item) => item.id === itemId);
    if (!menuItem) return;

    const existingIndex = state.cartItems.findIndex((entry) => entry.menuItem.id === itemId);
    if (existingIndex >= 0) {
      state.cartItems.splice(existingIndex, 1);
      showToast(menuItem.name + ' removed from basket.');
    } else {
      state.cartItems.push({ menuItem, quantity: 1 });
      showToast(menuItem.name + ' added to basket!');
    }

    saveToStorage(STORAGE_KEYS.cart, state.cartItems);
    syncCartDependentUI();
  }

  function updateQuantity(itemId, delta) {
    state.cartItems = state.cartItems
      .map((entry) => {
        if (entry.menuItem.id === itemId) {
          return { menuItem: entry.menuItem, quantity: entry.quantity + delta };
        }
        return entry;
      })
      .filter((entry) => entry.quantity > 0);

    saveToStorage(STORAGE_KEYS.cart, state.cartItems);
    syncCartDependentUI();
  }

  function removeCartItem(itemId) {
    state.cartItems = state.cartItems.filter((entry) => entry.menuItem.id !== itemId);
    saveToStorage(STORAGE_KEYS.cart, state.cartItems);
    syncCartDependentUI();
  }

  function clearCart() {
    state.cartItems = [];
    saveToStorage(STORAGE_KEYS.cart, state.cartItems);
    syncCartDependentUI();
  }

  function syncCartDependentUI() {
    updateCartBadge();
    renderSignatures();
    renderMenuItems();
    renderCartDrawer();
  }

  function updateCartBadge() {
    const badge = document.getElementById('cart-count-badge');
    if (!badge) return;
    const count = getTotalCartCount();
    badge.textContent = String(count);
    badge.classList.toggle('d-none', count === 0);
  }

  // Render: Home - Chef's Signatures
  function renderSignatures() {
    const grid = document.getElementById('signatures-grid');
    if (!grid) return;

    const items = MENU_ITEMS.slice(1, 4);
    grid.innerHTML = items.map((item) => {
      const added = isItemInCart(item.id);
      return (
        '<div class="col-12 col-md-4">' +
          '<article class="signature-card h-100 d-flex flex-column justify-content-between" id="signature-' + item.id + '">' +
            '<div>' +
              '<div class="signature-img-wrap mb-4">' +
                '<img src="' + item.image + '" alt="' + escapeHtml(item.name) + '" loading="lazy" />' +
                '<span class="diet-badge-floating">' +
                  '<span class="diet-dot ' + (item.isVeg ? 'veg' : 'nonveg') + '"></span>' +
                  (item.isVeg ? 'Veg' : 'Non-Veg') +
                '</span>' +
              '</div>' +
              '<h4 class="font-serif h3 text-white fw-medium mb-2">' + escapeHtml(item.name) + '</h4>' +
              '<p class="text-muted-mf small mb-0 lh-base">' + escapeHtml(item.description) + '</p>' +
            '</div>' +
            '<div class="d-flex justify-content-between align-items-center mt-4 pt-3 border-top border-mf">' +
              '<span class="text-gold font-serif h3 fw-semibold mb-0">&#8377;' + item.price + '</span>' +
              '<button type="button" class="btn-add-chip d-inline-flex align-items-center gap-1 ' + (added ? 'added' : '') + '" data-cart-toggle="' + item.id + '" id="add-signature-' + item.id + '">' +
                '<i class="bi ' + (added ? 'bi-check2' : 'bi-plus-lg') + '"></i>' +
                '<span>' + (added ? 'Added' : 'Add') + '</span>' +
              '</button>' +
            '</div>' +
          '</article>' +
        '</div>'
      );
    }).join('');
  }

  // Render: Home - Reviews Slider
  function renderReview() {
    const container = document.getElementById('review-card-container');
    if (!container) return;

    const review = CUSTOMER_REVIEWS[state.currentReview];
    const starsHtml = new Array(review.rating).fill('<i class="bi bi-star-fill text-gold small"></i>').join('');

    container.innerHTML =
      '<div class="glass-card rounded-4 p-4 p-md-5 position-relative w-100 fade-in border-gold-soft">' +
        '<i class="bi bi-quote position-absolute top-0 end-0 me-4 mt-2 text-gold opacity-25" style="font-size: 4rem; pointer-events: none;"></i>' +
        '<div class="d-flex gap-1 mb-4">' + starsHtml + '</div>' +
        '<p class="font-serif fst-italic text-white fs-4 lh-base mb-4">"' + escapeHtml(review.text) + '"</p>' +
        '<div class="d-flex align-items-center gap-3">' +
          '<div class="review-avatar">' + escapeHtml(review.author.charAt(0)) + '</div>' +
          '<div>' +
            '<h5 class="text-xxs fw-bold text-gold text-uppercase tracking-widest mb-1">' + escapeHtml(review.author) + '</h5>' +
            '<p class="text-muted-mf small mb-0">' + escapeHtml(review.role) + '</p>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // Render: Home - Favorite Dish Dropdown in VIP Creator
  function renderFavDishOptions() {
    const select = document.getElementById('profile-fav-dish');
    if (!select) return;

    select.innerHTML = MENU_ITEMS.map((item) =>
      '<option value="' + escapeHtml(item.name) + '">' + escapeHtml(item.name) + ' (' + escapeHtml(item.category) + ')</option>'
    ).join('');
  }

  // Render: Menu - Category Chips
  function renderMenuCategories() {
    const container = document.getElementById('menu-categories-scroll');
    if (!container) return;

    container.innerHTML = CATEGORIES.map((cat) => {
      const active = state.selectedCategory === cat;
      const slug = cat.toLowerCase().replace(/\s+/g, '-');
      return (
        '<button type="button" class="category-chip ' + (active ? 'active' : '') + '" data-category="' + escapeHtml(cat) + '" id="category-chip-' + slug + '">' +
          escapeHtml(cat) +
        '</button>'
      );
    }).join('');
  }

  // Render: Menu - Dishes Sections
  function renderMenuItems() {
    const query = state.searchTerm.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
      const matchesCategory = state.selectedCategory === 'All' || item.category === state.selectedCategory;
      return matchesSearch && matchesCategory;
    });

    const favorites = filtered.filter((item) =>
      item.id === 'mutton-biryani' || item.id === 'veg-fried-rice' || item.id === 'margherita-pizza'
    );
    const mains = filtered.filter((item) =>
      item.category !== 'Desserts' &&
      item.id !== 'mutton-biryani' &&
      item.id !== 'veg-fried-rice' &&
      item.id !== 'margherita-pizza'
    );
    const desserts = filtered.filter((item) => item.category === 'Desserts');

    const favSection = document.getElementById('favorites-section');
    const favGrid = document.getElementById('favorites-grid');
    if (favSection && favGrid) {
      favSection.classList.toggle('d-none', favorites.length === 0);
      favGrid.innerHTML = favorites.map((item) => {
        const added = isItemInCart(item.id);
        return (
          '<div class="col-12 col-md-6 col-lg-4">' +
            '<article class="favorite-card" id="favorite-card-' + item.id + '">' +
              '<div class="favorite-card-bg" style="background-image: url(\'' + item.image + '\')"></div>' +
              '<div class="favorite-card-overlay"></div>' +
              '<span class="position-absolute top-0 end-0 m-3 badge rounded-pill px-3 py-2 text-micro fw-bold ' + (item.isVeg ? 'diet-pill-veg' : 'diet-pill-nonveg') + '">' +
                (item.isVeg ? 'VEG' : 'NON-VEG') +
              '</span>' +
              '<div class="position-absolute bottom-0 start-0 end-0 p-4 z-1">' +
                (item.tag ? '<p class="text-gold text-xxs fw-bold text-uppercase tracking-wide-xs mb-1">' + escapeHtml(item.tag) + '</p>' : '') +
                '<h3 class="font-serif h3 text-white fw-medium mb-2">' + escapeHtml(item.name) + '</h3>' +
                '<p class="text-muted-mf small line-clamp-2 mb-3">' + escapeHtml(item.description) + '</p>' +
                '<div class="d-flex justify-content-between align-items-center pt-1">' +
                  '<span class="font-serif h3 fw-semibold text-gold mb-0">&#8377;' + item.price + '</span>' +
                  '<button type="button" class="btn rounded-pill px-4 py-2 ' + (added ? 'btn-gold opacity-75' : 'btn-gold') + '" data-cart-toggle="' + item.id + '" id="add-favorite-btn-' + item.id + '">' +
                    (added ? 'Added' : 'Add') +
                  '</button>' +
                '</div>' +
              '</div>' +
            '</article>' +
          '</div>'
        );
      }).join('');
    }

    const mainsSection = document.getElementById('mains-section');
    const mainsList = document.getElementById('mains-list');
    if (mainsSection && mainsList) {
      mainsSection.classList.toggle('d-none', mains.length === 0);
      mainsList.innerHTML = mains.map((item) => {
        const added = isItemInCart(item.id);
        return (
          '<article class="main-menu-row d-flex flex-column flex-sm-row gap-3" id="main-item-' + item.id + '">' +
            '<div class="main-menu-thumb">' +
              '<img src="' + item.image + '" alt="' + escapeHtml(item.name) + '" loading="lazy" />' +
            '</div>' +
            '<div class="flex-grow-1 d-flex flex-column justify-content-between">' +
              '<div>' +
                '<div class="d-flex justify-content-between align-items-start gap-2">' +
                  '<h4 class="font-serif h4 text-white fw-medium mb-1">' + escapeHtml(item.name) + '</h4>' +
                  '<span class="text-gold font-serif h5 fw-semibold flex-shrink-0 mb-0">&#8377;' + item.price + '</span>' +
                '</div>' +
                '<p class="text-muted-mf small line-clamp-1 mb-0">' + escapeHtml(item.description) + '</p>' +
              '</div>' +
              '<div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top border-mf">' +
                '<span class="d-inline-flex align-items-center gap-2 text-xxs fw-bold text-uppercase tracking-wide-xs text-muted-mf">' +
                  '<span class="diet-dot ' + (item.isVeg ? 'veg' : 'nonveg') + '"></span>' +
                  (item.isVeg ? 'VEG' : 'NON-VEG') +
                '</span>' +
                '<button type="button" class="btn-add-chip ' + (added ? 'added' : '') + '" data-cart-toggle="' + item.id + '" id="add-main-btn-' + item.id + '">' +
                  (added ? 'Added' : 'Add') +
                '</button>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    }

    const dessertsSection = document.getElementById('desserts-section');
    const dessertsGrid = document.getElementById('desserts-grid');
    if (dessertsSection && dessertsGrid) {
      dessertsSection.classList.toggle('d-none', desserts.length === 0);
      dessertsGrid.innerHTML = desserts.map((item) => {
        const added = isItemInCart(item.id);
        return (
          '<div class="col-12 col-sm-6">' +
            '<article class="dessert-card h-100" id="dessert-card-' + item.id + '">' +
              '<div class="ratio ratio-16x9 position-relative overflow-hidden">' +
                '<img src="' + item.image + '" alt="' + escapeHtml(item.name) + '" class="dessert-img" loading="lazy" />' +
                '<span class="position-absolute top-0 end-0 m-3 badge rounded-pill px-3 py-2 text-micro fw-bold diet-pill-veg" style="width: auto; height: auto; left: auto; bottom: auto;">VEG</span>' +
              '</div>' +
              '<div class="p-4 d-flex flex-column justify-content-between">' +
                '<div>' +
                  '<h4 class="font-serif h5 text-white fw-medium mb-1">' + escapeHtml(item.name) + '</h4>' +
                  '<p class="text-muted-mf small line-clamp-1 mb-0">' + escapeHtml(item.description) + '</p>' +
                '</div>' +
                '<div class="d-flex justify-content-between align-items-center pt-3 mt-3 border-top border-mf">' +
                  '<span class="text-gold font-serif h5 fw-semibold mb-0">&#8377;' + item.price + '</span>' +
                  '<button type="button" class="btn-add-circle ' + (added ? 'added' : '') + '" data-cart-toggle="' + item.id + '" aria-label="Toggle ' + escapeHtml(item.name) + '" id="add-dessert-btn-' + item.id + '">' +
                    '<i class="bi ' + (added ? 'bi-check2' : 'bi-plus-lg') + '"></i>' +
                  '</button>' +
                '</div>' +
              '</div>' +
            '</article>' +
          '</div>'
        );
      }).join('');
    }

    const emptyMsg = document.getElementById('menu-empty-state');
    if (emptyMsg) {
      emptyMsg.classList.toggle('d-none', filtered.length > 0);
    }
  }

  // Render: Info - Services
  function renderServices() {
    const grid = document.getElementById('services-grid');
    if (!grid) return;

    grid.innerHTML = RESTAURANT_SERVICES.map((service) =>
      '<div class="col-6 col-sm-4">' +
        '<div class="service-item d-flex flex-column align-items-start gap-2">' +
          '<span class="service-icon-box">' + service.icon + '</span>' +
          '<span class="text-xxs fw-bold text-uppercase tracking-wide-xs text-white">' + escapeHtml(service.label) + '</span>' +
        '</div>' +
      '</div>'
    ).join('');
  }

  // Render: Info - Guest Profile Filters & Directory
  function renderGuestDirectory() {
    const filterContainer = document.getElementById('guest-fav-filters');
    const grid = document.getElementById('guest-profiles-grid');
    if (!filterContainer || !grid) return;

    const uniqueDishes = ['All'];
    state.guestProfiles.forEach((profile) => {
      if (!uniqueDishes.includes(profile.favoriteDish)) {
        uniqueDishes.push(profile.favoriteDish);
      }
    });

    if (!uniqueDishes.includes(state.profileFavFilter)) {
      state.profileFavFilter = 'All';
    }

    filterContainer.innerHTML =
      '<span class="text-muted-mf text-xxs fw-bold text-uppercase tracking-wide-xs flex-shrink-0">Favorite:</span>' +
      uniqueDishes.map((dish) =>
        '<button type="button" class="category-chip py-1 px-3 ' + (state.profileFavFilter === dish ? 'active' : '') + '" data-guest-filter="' + escapeHtml(dish) + '">' +
          escapeHtml(dish) +
        '</button>'
      ).join('');

    const q = state.profileSearch.trim().toLowerCase();
    const filtered = state.guestProfiles.filter((profile) => {
      const matchesSearch = profile.name.toLowerCase().includes(q) || profile.bio.toLowerCase().includes(q);
      const matchesFav = state.profileFavFilter === 'All' || profile.favoriteDish === state.profileFavFilter;
      return matchesSearch && matchesFav;
    });

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="col-12 text-center py-5 text-muted-mf small">' +
          'No VIP profiles match your search criteria. Be the first to create one!' +
        '</div>';
      return;
    }

    grid.innerHTML = filtered.map((profile) =>
      '<div class="col-12 col-md-6 col-lg-4">' +
        '<article class="guest-card h-100 d-flex flex-column justify-content-between" id="guest-card-' + escapeHtml(profile.id) + '">' +
          '<div>' +
            '<i class="bi bi-stars text-gold opacity-50 position-absolute top-0 end-0 m-3"></i>' +
            '<div class="d-flex gap-3 align-items-start">' +
              '<div class="guest-avatar">' +
                '<img src="' + escapeHtml(profile.avatar) + '" alt="' + escapeHtml(profile.name) + '" referrerpolicy="no-referrer" />' +
              '</div>' +
              '<div>' +
                '<h4 class="font-serif h5 text-white fw-medium mb-1">' + escapeHtml(profile.name) + '</h4>' +
                '<span class="dish-tag-pill">' + escapeHtml(profile.favoriteDish) + '</span>' +
              '</div>' +
            '</div>' +
            '<p class="text-muted-mf small fst-italic lh-base mt-3 mb-0">"' + escapeHtml(profile.bio) + '"</p>' +
          '</div>' +
          '<div class="d-flex justify-content-between align-items-center border-top border-mf pt-3 mt-4 text-micro text-subtle-mf text-uppercase fw-bold tracking-wide-xs">' +
            '<span class="d-inline-flex align-items-center gap-1 text-gold"><i class="bi bi-star-fill"></i> VIP Member</span>' +
            '<span>Joined ' + escapeHtml(profile.joinedDate) + '</span>' +
          '</div>' +
        '</article>' +
      '</div>'
    ).join('');
  }

  // Render: Info - FAQ Accordion (Bootstrap 5)
  function renderFaqs() {
    const accordion = document.getElementById('faq-accordion');
    if (!accordion) return;

    accordion.innerHTML = FREQUENTLY_ASKED_QUESTIONS.map((faq, idx) =>
      '<div class="accordion-item" id="faq-item-' + idx + '">' +
        '<h3 class="accordion-header">' +
          '<button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq-collapse-' + idx + '" aria-expanded="false" aria-controls="faq-collapse-' + idx + '">' +
            escapeHtml(faq.question) +
          '</button>' +
        '</h3>' +
        '<div id="faq-collapse-' + idx + '" class="accordion-collapse collapse" data-bs-parent="#faq-accordion">' +
          '<div class="accordion-body">' + escapeHtml(faq.answer) + '</div>' +
        '</div>' +
      '</div>'
    ).join('');
  }

  // Render: Cart Offcanvas Drawer
  function renderCartDrawer() {
    const titleEl = document.getElementById('cart-drawer-title');
    const bodyEl = document.getElementById('cart-drawer-body');
    const footerEl = document.getElementById('cart-drawer-footer');
    const closeBtn = document.getElementById('cart-drawer-close');
    if (!titleEl || !bodyEl || !footerEl || !closeBtn) return;

    const subtotal = getCartSubtotal();
    const gst = Math.round(subtotal * 0.05);
    const grandTotal = subtotal + gst;

    closeBtn.classList.toggle('d-none', state.checkoutStep === 'success');

    if (state.checkoutStep === 'cart') {
      titleEl.innerHTML = '<i class="bi bi-receipt me-2"></i>Your Order';

      if (state.cartItems.length === 0) {
        bodyEl.innerHTML =
          '<div class="d-flex flex-column align-items-center justify-content-center text-center py-5 text-muted-mf h-100">' +
            '<div class="rounded-circle p-3 mb-3 border border-gold-soft" style="background: rgba(242,202,80,0.06);">' +
              '<i class="bi bi-receipt fs-3 text-gold"></i>' +
            '</div>' +
            '<p class="small fw-semibold mb-1 text-white">Your dining basket is currently empty.</p>' +
            '<p class="small text-muted-mf mb-0">Explore our majestic menu to add signature culinary delights.</p>' +
          '</div>';
        footerEl.classList.add('d-none');
      } else {
        bodyEl.innerHTML = '<div class="d-flex flex-column gap-3">' +
          state.cartItems.map((entry) =>
            '<div class="cart-item-row d-flex align-items-center gap-3" id="cart-row-' + entry.menuItem.id + '">' +
              '<img src="' + entry.menuItem.image + '" alt="' + escapeHtml(entry.menuItem.name) + '" class="cart-item-thumb" />' +
              '<div class="flex-grow-1 overflow-hidden">' +
                '<h6 class="font-serif text-white fw-semibold text-truncate mb-0">' + escapeHtml(entry.menuItem.name) + '</h6>' +
                '<span class="text-gold small fw-semibold">&#8377;' + entry.menuItem.price + '</span>' +
              '</div>' +
              '<div class="qty-control">' +
                '<button type="button" class="qty-btn" data-qty-change="-1" data-item-id="' + entry.menuItem.id + '" aria-label="Decrease quantity"><i class="bi bi-dash"></i></button>' +
                '<span class="small fw-bold text-white px-1">' + entry.quantity + '</span>' +
                '<button type="button" class="qty-btn" data-qty-change="1" data-item-id="' + entry.menuItem.id + '" aria-label="Increase quantity"><i class="bi bi-plus"></i></button>' +
              '</div>' +
              '<button type="button" class="btn btn-link text-subtle-mf p-1" data-remove-item="' + entry.menuItem.id + '" aria-label="Remove item">' +
                '<i class="bi bi-trash3"></i>' +
              '</button>' +
            '</div>'
          ).join('') +
        '</div>';

        footerEl.classList.remove('d-none');
        footerEl.innerHTML =
          '<div class="d-flex justify-content-between align-items-center mb-3">' +
            '<span class="text-xxs text-muted-mf text-uppercase fw-bold tracking-wide-xs">Total Bill:</span>' +
            '<span class="text-gold font-serif h3 fw-semibold mb-0">&#8377;' + subtotal + '</span>' +
          '</div>' +
          '<button type="button" class="btn btn-gold w-100 py-3 rounded-3" id="proceed-checkout-btn">Proceed to Checkout</button>';
      }
      return;
    }

    if (state.checkoutStep === 'details') {
      titleEl.innerHTML = '<i class="bi bi-receipt me-2"></i>Billing Summary';
      footerEl.classList.add('d-none');

      bodyEl.innerHTML =
        '<form id="checkout-form" class="d-flex flex-column gap-4 fade-in">' +
          '<div>' +
            '<label class="form-label text-xxs fw-bold text-gold text-uppercase tracking-widest">Full Name *</label>' +
            '<input type="text" class="form-control mf-input-box" id="checkout-name" placeholder="John Doe" required value="' + escapeHtml(state.checkoutData.fullName) + '" />' +
          '</div>' +
          '<div>' +
            '<label class="form-label text-xxs fw-bold text-gold text-uppercase tracking-widest">Contact Phone *</label>' +
            '<input type="tel" class="form-control mf-input-box" id="checkout-phone" placeholder="+91 98765 43210" required value="' + escapeHtml(state.checkoutData.phone) + '" />' +
          '</div>' +
          '<div>' +
            '<label class="form-label text-xxs fw-bold text-gold text-uppercase tracking-widest">Dining Table / Delivery Location</label>' +
            '<select class="form-select mf-input-box" id="checkout-table">' +
              '<option value="Table 12 (Heritage Room)">Table 12 (Heritage Room)</option>' +
              '<option value="Table 04 (Main Hall Window)">Table 04 (Main Hall Window)</option>' +
              '<option value="Table 21 (Private Lounge)">Table 21 (Private Lounge)</option>' +
              '<option value="Express Home Delivery (7km Chennai Radius)">Express Home Delivery</option>' +
            '</select>' +
          '</div>' +
          '<div class="p-3 rounded-3 bg-surface-card border border-mf small">' +
            '<div class="d-flex justify-content-between text-muted-mf mb-2"><span>Subtotal:</span><span>&#8377;' + subtotal + '</span></div>' +
            '<div class="d-flex justify-content-between text-muted-mf mb-2"><span>GST &amp; Service Charge (5%):</span><span>&#8377;' + gst + '</span></div>' +
            '<div class="d-flex justify-content-between fw-bold text-white fs-6 border-top border-mf pt-2"><span>Grand Total:</span><span class="text-gold">&#8377;' + grandTotal + '</span></div>' +
          '</div>' +
          '<div class="d-flex gap-3">' +
            '<button type="button" class="btn btn-outline-light flex-fill py-3 rounded-3 text-xxs fw-bold text-uppercase tracking-wide-xs" id="checkout-back-btn">Back</button>' +
            '<button type="submit" class="btn btn-gold flex-fill py-3 rounded-3">Confirm Order</button>' +
          '</div>' +
        '</form>';

      const tableSelect = document.getElementById('checkout-table');
      if (tableSelect) tableSelect.value = state.checkoutData.tableNumber;
      return;
    }

    if (state.checkoutStep === 'success') {
      titleEl.innerHTML = '<i class="bi bi-check-circle me-2"></i>Order Confirmed!';
      footerEl.classList.add('d-none');

      const itemsSummary = state.cartItems.map((entry) =>
        '<div class="d-flex justify-content-between text-white small mb-1">' +
          '<span>' + escapeHtml(entry.menuItem.name) + ' &times; ' + entry.quantity + '</span>' +
          '<span>&#8377;' + (entry.menuItem.price * entry.quantity) + '</span>' +
        '</div>'
      ).join('');

      bodyEl.innerHTML =
        '<div class="text-center py-4 fade-in" id="order-success-screen">' +
          '<div class="rounded-circle p-3 d-inline-flex align-items-center justify-content-center mb-3 border border-gold-soft" style="background: rgba(242,202,80,0.12);">' +
            '<i class="bi bi-check-circle-fill text-gold display-5"></i>' +
          '</div>' +
          '<h4 class="font-serif text-white fw-medium mb-2">Order Placed Successfully!</h4>' +
          '<p class="text-muted-mf small mb-4">Thank you for dining at MahaFlame. Your kitchen ticket has been dispatched immediately.</p>' +
          '<div class="receipt-card p-4 text-start mb-4">' +
            '<h6 class="font-serif text-gold text-uppercase tracking-widest border-bottom border-mf pb-2 mb-3">Digital Receipt</h6>' +
            '<div class="small mb-3">' +
              '<div class="d-flex justify-content-between text-muted-mf mb-1"><span>Guest Name:</span><span class="text-white fw-semibold">' + escapeHtml(state.checkoutData.fullName) + '</span></div>' +
              '<div class="d-flex justify-content-between text-muted-mf mb-1"><span>Destination:</span><span class="text-white fw-semibold">' + escapeHtml(state.checkoutData.tableNumber) + '</span></div>' +
              '<div class="d-flex justify-content-between text-muted-mf"><span>Bill Reference:</span><span class="text-gold fw-bold">' + escapeHtml(state.checkoutData.billRef) + '</span></div>' +
            '</div>' +
            '<div class="border-top border-mf pt-3 mb-3">' + itemsSummary + '</div>' +
            '<div class="border-top border-mf pt-3 d-flex justify-content-between fw-bold">' +
              '<span class="text-white">Amount Settled:</span>' +
              '<span class="text-gold">&#8377;' + grandTotal + '</span>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="btn btn-gold w-100 py-3 rounded-3" id="checkout-done-btn">Done</button>' +
        '</div>';
    }
  }

  // Event Binding
  function bindEvents() {
    // Global click delegation
    document.addEventListener('click', (e) => {
      const navBtn = e.target.closest('[data-nav-tab]');
      if (navBtn) {
        setActiveTab(navBtn.dataset.navTab);
        return;
      }

      const cartToggleBtn = e.target.closest('[data-cart-toggle]');
      if (cartToggleBtn) {
        toggleCartItem(cartToggleBtn.dataset.cartToggle);
        return;
      }

      const categoryBtn = e.target.closest('[data-category]');
      if (categoryBtn) {
        state.selectedCategory = categoryBtn.dataset.category;
        renderMenuCategories();
        renderMenuItems();
        return;
      }

      const guestFilterBtn = e.target.closest('[data-guest-filter]');
      if (guestFilterBtn) {
        state.profileFavFilter = guestFilterBtn.dataset.guestFilter;
        renderGuestDirectory();
        return;
      }

      const qtyBtn = e.target.closest('[data-qty-change]');
      if (qtyBtn) {
        updateQuantity(qtyBtn.dataset.itemId, Number(qtyBtn.dataset.qtyChange));
        return;
      }

      const removeBtn = e.target.closest('[data-remove-item]');
      if (removeBtn) {
        removeCartItem(removeBtn.dataset.removeItem);
        return;
      }

      if (e.target.closest('#proceed-checkout-btn')) {
        state.checkoutStep = 'details';
        renderCartDrawer();
        return;
      }

      if (e.target.closest('#checkout-back-btn')) {
        state.checkoutStep = 'cart';
        renderCartDrawer();
        return;
      }

      if (e.target.closest('#checkout-done-btn')) {
        state.checkoutStep = 'cart';
        state.checkoutData = { fullName: '', phone: '', tableNumber: 'Table 12 (Heritage Room)', billRef: '' };
        clearCart();
        if (cartOffcanvas) cartOffcanvas.hide();
        return;
      }

      if (e.target.closest('#open-maps-btn')) {
        showToast('Opening maps location for MahaFlame Anna Nagar, Chennai.');
        return;
      }

      if (e.target.closest('#get-directions-btn')) {
        showToast('Directions set to 42, 2nd Avenue, Anna Nagar West, Chennai.');
      }
    });

    // Global form submit delegation (handles dynamically rendered checkout form)
    document.addEventListener('submit', (e) => {
      if (e.target.id === 'checkout-form') {
        e.preventDefault();
        const nameInput = document.getElementById('checkout-name');
        const phoneInput = document.getElementById('checkout-phone');
        const tableInput = document.getElementById('checkout-table');

        if (!nameInput.value.trim() || !phoneInput.value.trim()) {
          showToast('Please fill out all billing credentials.');
          return;
        }

        state.checkoutData = {
          fullName: nameInput.value.trim(),
          phone: phoneInput.value.trim(),
          tableNumber: tableInput.value,
          billRef: '#MF-' + Math.floor(1000 + Math.random() * 9000)
        };
        state.checkoutStep = 'success';
        renderCartDrawer();
      }
    });

    // Review slider controls
    const prevReviewBtn = document.getElementById('prev-review-btn');
    const nextReviewBtn = document.getElementById('next-review-btn');
    if (prevReviewBtn) {
      prevReviewBtn.addEventListener('click', () => {
        state.currentReview = (state.currentReview - 1 + CUSTOMER_REVIEWS.length) % CUSTOMER_REVIEWS.length;
        renderReview();
      });
    }
    if (nextReviewBtn) {
      nextReviewBtn.addEventListener('click', () => {
        state.currentReview = (state.currentReview + 1) % CUSTOMER_REVIEWS.length;
        renderReview();
      });
    }

    // Menu Search
    const menuSearchInput = document.getElementById('menu-search-input');
    if (menuSearchInput) {
      menuSearchInput.addEventListener('input', (e) => {
        state.searchTerm = e.target.value;
        renderMenuItems();
      });
    }

    // Guest Directory Search
    const guestSearchInput = document.getElementById('guest-search-input');
    if (guestSearchInput) {
      guestSearchInput.addEventListener('input', (e) => {
        state.profileSearch = e.target.value;
        renderGuestDirectory();
      });
    }

    // Newsletter Form
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        newsletterForm.reset();
        showToast('Subscribed to the MahaFlame Circle Newsletter!');
      });
    }

    // VIP Profile Creator toggle
    const createProfileBtn = document.getElementById('create-vip-profile-btn');
    const cancelProfileBtn = document.getElementById('cancel-vip-profile-btn');
    const profileCard = document.getElementById('profile-uploader-card');
    const profileForm = document.getElementById('profile-uploader-form');
    const profileSuccess = document.getElementById('profile-success-msg');

    if (createProfileBtn && profileCard) {
      createProfileBtn.addEventListener('click', () => {
        createProfileBtn.classList.add('d-none');
        profileCard.classList.remove('d-none');
      });
    }

    if (cancelProfileBtn && profileCard && createProfileBtn) {
      cancelProfileBtn.addEventListener('click', () => {
        profileCard.classList.add('d-none');
        createProfileBtn.classList.remove('d-none');
      });
    }

    // Profile Avatar Upload Preview
    const avatarInput = document.getElementById('profile-avatar-input');
    const avatarPreview = document.getElementById('profile-avatar-preview');
    if (avatarInput && avatarPreview) {
      avatarInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (file.size > 2 * 1024 * 1024) {
          showToast('File size exceeds 2MB. Please upload a smaller image.');
          avatarInput.value = '';
          return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
          state.uploadedAvatar = reader.result;
          avatarPreview.innerHTML = '<img src="' + reader.result + '" alt="Preview" />';
        };
        reader.readAsDataURL(file);
      });
    }

    // Profile Submit
    if (profileForm && profileSuccess && profileCard && createProfileBtn) {
      profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('profile-name').value.trim();
        const email = document.getElementById('profile-email').value.trim();
        const favDish = document.getElementById('profile-fav-dish').value;
        const bio = document.getElementById('profile-bio').value.trim();

        if (!name || !email || !bio) {
          showToast('Please fill out all required fields.');
          return;
        }

        const newProfile = {
          id: 'guest-' + Date.now(),
          name,
          email,
          bio,
          favoriteDish: favDish,
          avatar: state.uploadedAvatar || DEFAULT_AVATAR,
          joinedDate: new Date().toISOString().split('T')[0]
        };

        state.guestProfiles.unshift(newProfile);
        saveToStorage(STORAGE_KEYS.profiles, state.guestProfiles);
        renderGuestDirectory();

        profileForm.reset();
        state.uploadedAvatar = null;
        if (avatarPreview) {
          avatarPreview.innerHTML = '<i class="bi bi-person fs-3 text-muted-mf"></i>';
        }
        profileForm.classList.add('d-none');
        profileSuccess.classList.remove('d-none');

        setTimeout(() => {
          profileSuccess.classList.add('d-none');
          profileForm.classList.remove('d-none');
          profileCard.classList.add('d-none');
          createProfileBtn.classList.remove('d-none');
        }, 2800);
      });
    }

    // Reservation Form
    const bookingForm = document.getElementById('booking-form');
    const bookingSuccess = document.getElementById('booking-success-message');
    const bookAnotherBtn = document.getElementById('book-another-btn');

    if (bookingForm && bookingSuccess) {
      bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('book-name').value.trim();
        const phone = document.getElementById('book-phone').value.trim();
        const date = document.getElementById('book-date').value;
        const time = document.getElementById('book-time').value;
        const guests = document.getElementById('book-guests').value;
        const specialRequest = document.getElementById('book-request').value.trim();

        if (!name || !phone || !date || !time) {
          showToast('Please fill in all required reservation fields.');
          return;
        }

        const reservation = {
          id: 'res-' + Date.now(),
          name,
          phone,
          date,
          time,
          guests,
          specialRequest,
          status: 'confirmed'
        };

        state.reservations.unshift(reservation);
        saveToStorage(STORAGE_KEYS.reservations, state.reservations);

        bookingForm.reset();
        bookingForm.classList.add('d-none');
        bookingSuccess.classList.remove('d-none');
        showToast('Table reserved for ' + name + '!');
      });
    }

    if (bookAnotherBtn && bookingForm && bookingSuccess) {
      bookAnotherBtn.addEventListener('click', () => {
        bookingSuccess.classList.add('d-none');
        bookingForm.classList.remove('d-none');
      });
    }

    // Cart Offcanvas Trigger
    const cartEl = document.getElementById('cart-offcanvas');
    const cartTrigger = document.getElementById('cart-trigger-header');
    if (cartEl) {
      cartOffcanvas = new bootstrap.Offcanvas(cartEl);
      if (cartTrigger) {
        cartTrigger.addEventListener('click', () => {
          renderCartDrawer();
          cartOffcanvas.show();
        });
      }
      cartEl.addEventListener('hidden.bs.offcanvas', () => {
        if (state.checkoutStep === 'success') {
          state.checkoutStep = 'cart';
          clearCart();
        }
      });
    }
  }

  // Initialization
  document.addEventListener('DOMContentLoaded', () => {
    renderSignatures();
    renderReview();
    renderFavDishOptions();
    renderMenuCategories();
    renderMenuItems();
    renderServices();
    renderGuestDirectory();
    renderFaqs();
    updateCartBadge();
    renderCartDrawer();
    bindEvents();
  });
})();
