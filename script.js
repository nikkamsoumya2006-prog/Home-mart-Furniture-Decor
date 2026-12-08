const CATEGORIES = [
  {
    name: "Living Room",
    icon: "🛋️",
    items: ["Sofas & Sectionals", "Coffee Tables", "TV Units", "Bookshelves", "Accent Chairs"]
  },
  {
    name: "Bedroom",
    icon: "🛏️",
    items: ["Beds & Headboards", "Wardrobes", "Nightstands", "Dressers", "Mattresses"]
  },
  {
    name: "Dining & Kitchen",
    icon: "🍽️",
    items: ["Dining Tables", "Dining Chairs", "Kitchen Islands", "Bar Stools", "Sideboards"]
  },
  {
    name: "Office & Decor",
    icon: "🪑",
    items: ["Desks & Workstations", "Office Chairs", "Rugs & Carpets", "Lamps & Lighting", "Wall Decor"]
  }
];

const DEFAULT_STATE = {
  user: {
    name: "Aarav Sharma",
    email: "aarav@homemart.in",
    address: "42 Residency Cross, Bengaluru, 560025"
  },
  products: [
    {
      id: 1,
      name: "Heritage Lounge Sectional",
      category: "Living Room",
      subType: "Sofas & Sectionals",
      price: 42999,
      material: "Fabric & Wood",
      color: "Cream Beige",
      brand: "HomeMart Heritage",
      dimensions: "240 cm W × 155 cm D × 82 cm H",
      icon: "🛋️",
      featured: true,
      description: "Spacious L-shaped sectional sofa built with kiln-dried hardwood and high-resilience foam.",
      reviews: [{ author: "Neha Kulkarni", rating: 5, comment: "Super comfortable and fits our living room beautifully." }]
    },
    {
      id: 2,
      name: "Teakwood Live-Edge Coffee Table",
      category: "Living Room",
      subType: "Coffee Tables",
      price: 11499,
      material: "Solid Teak Wood",
      color: "Warm Walnut",
      brand: "TimberCraft",
      dimensions: "120 cm W × 65 cm D × 42 cm H",
      icon: "🪵",
      featured: true,
      description: "Hand-finished solid teak coffee table with natural wood grain and lower magazine shelf.",
      reviews: [{ author: "Rohan Joshi", rating: 4, comment: "Solid build quality and warm finish." }]
    },
    {
      id: 3,
      name: "Nordic Platform King Bed",
      category: "Bedroom",
      subType: "Beds & Headboards",
      price: 34500,
      material: "Oak & Veneer",
      color: "Honey Oak",
      brand: "NordicNest",
      dimensions: "198 cm W × 210 cm D × 105 cm H",
      icon: "🛏️",
      featured: true,
      description: "Minimalist platform bed with upholstered headboard and sturdy slatted support.",
      reviews: [{ author: "Priya Nair", rating: 5, comment: "Zero squeaks and very easy assembly." }]
    },
    {
      id: 4,
      name: "6-Seater Solid Wood Dining Set",
      category: "Dining & Kitchen",
      subType: "Dining Tables",
      price: 38900,
      material: "Solid Teak Wood",
      color: "Espresso Brown",
      brand: "HomeMart Heritage",
      dimensions: "180 cm W × 95 cm D × 76 cm H",
      icon: "🍽️",
      featured: true,
      description: "Generous 6-seater dining table paired with contoured wooden chairs for family gatherings.",
      reviews: []
    },
    {
      id: 5,
      name: "Executive Study Desk & Lamp Set",
      category: "Office & Decor",
      subType: "Desks & Workstations",
      price: 16800,
      material: "Metal & Wood",
      color: "Warm Walnut",
      brand: "NordicNest",
      dimensions: "140 cm W × 70 cm D × 75 cm H",
      icon: "🖥️",
      featured: false,
      description: "Clean work desk with cable management tray and twin storage drawers.",
      reviews: []
    },
    {
      id: 6,
      name: "Brass Arc Floor Lamp",
      category: "Office & Decor",
      subType: "Lamps & Lighting",
      price: 6499,
      material: "Brass & Ceramic",
      color: "Antique Gold",
      brand: "LuminaHome",
      dimensions: "45 cm W × 45 cm D × 165 cm H",
      icon: "💡",
      featured: false,
      description: "Warm ambient lighting with brushed antique gold finish and linen drum shade.",
      reviews: []
    }
  ],
  cart: [{ productId: 2, qty: 1 }],
  wishlist: [1, 3],
  orders: [
    {
      id: "HM-8041",
      date: "2026-11-24",
      deliveryDate: "2026-12-05",
      total: 34500,
      stage: "Out for Delivery",
      items: ["Nordic Platform King Bed (×1)"]
    }
  ]
};

let state = JSON.parse(localStorage.getItem("homeMartState")) || structuredClone(DEFAULT_STATE);
let selectedProductId = state.products[0].id;

function saveState() {
  localStorage.setItem("homeMartState", JSON.stringify(state));
}

function formatINR(num) {
  return "₹" + Number(num).toLocaleString("en-IN");
}

// Navigation
function navigateTo(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  const target = document.getElementById(`page-${pageId}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.page === pageId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
  renderAll();
}

document.querySelectorAll(".nav-link").forEach(btn => {
  btn.addEventListener("click", () => navigateTo(btn.dataset.page));
});

function filterByCategory(categoryName) {
  document.getElementById("filterCategory").value = categoryName;
  navigateTo("shop");
}

// Search
function handleSearch() {
  const q = document.getElementById("globalSearch").value.trim().toLowerCase();
  navigateTo("shop");
  renderCatalog(q);
}

document.getElementById("searchBtn").addEventListener("click", handleSearch);
document.getElementById("globalSearch").addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSearch();
});

// Product Card Builder
function createProductCard(prod) {
  const isWishlisted = state.wishlist.includes(prod.id);
  const avgRating = prod.reviews.length
    ? (prod.reviews.reduce((s, r) => s + Number(r.rating), 0) / prod.reviews.length).toFixed(1)
    : "4.8";

  return `
    <div class="product-card">
      <div>
        <div class="product-thumb">${prod.icon}</div>
        <div class="product-meta" style="margin-top:0.65rem;">${prod.category} · ★ ${avgRating}</div>
        <div class="product-title">${prod.name}</div>
        <div class="product-meta">${prod.material} · ${prod.color}</div>
        <div class="product-price" style="margin-top:0.35rem;">${formatINR(prod.price)}</div>
      </div>
      <div class="card-btns">
        <button class="btn btn-primary btn-sm" onclick="addToCart(${prod.id})">Add to Cart</button>
        <button class="btn btn-soft btn-sm" onclick="openProductDetail(${prod.id})">Details</button>
        <button class="btn btn-outline btn-sm" onclick="toggleWishlist(${prod.id})">${isWishlisted ? "♥ Saved" : "♡ Wishlist"}</button>
      </div>
    </div>
  `;
}

// Home Render
function renderHome() {
  document.getElementById("categorySubBar").innerHTML =
    `<button class="cat-chip" onclick="filterByCategory('ALL')">All Furniture</button>` +
    CATEGORIES.map(c => `<button class="cat-chip" onclick="filterByCategory('${c.name}')">${c.icon} ${c.name}</button>`).join("");

  document.getElementById("homeCategoryGrid").innerHTML = CATEGORIES.map(c => `
    <div class="cat-card">
      <h3>${c.icon} ${c.name}</h3>
      <ul>${c.items.map(i => `<li>${i}</li>`).join("")}</ul>
      <button class="btn btn-soft btn-sm" onclick="filterByCategory('${c.name}')">Browse ${c.name}</button>
    </div>
  `).join("");

  const featured = state.products.filter(p => p.featured);
  document.getElementById("featuredProductsGrid").innerHTML = featured.map(createProductCard).join("");
}

// Catalog Render + Filters
function renderCatalog(searchOverride = "") {
  const query = (searchOverride || document.getElementById("globalSearch").value).trim().toLowerCase();
  const cat = document.getElementById("filterCategory").value;
  const maxPrice = Number(document.getElementById("filterMaxPrice").value);
  const mat = document.getElementById("filterMaterial").value;
  const col = document.getElementById("filterColor").value;
  const brand = document.getElementById("filterBrand").value;

  document.getElementById("priceRangeLabel").textContent = formatINR(maxPrice);

  const filtered = state.products.filter(p => {
    const matchCat = cat === "ALL" || p.category === cat;
    const matchPrice = p.price <= maxPrice;
    const matchMat = mat === "ALL" || p.material === mat;
    const matchCol = col === "ALL" || p.color === col;
    const matchBrand = brand === "ALL" || p.brand === brand;
    const matchQuery = !query ||
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.material.toLowerCase().includes(query) ||
      p.subType.toLowerCase().includes(query);
    return matchCat && matchPrice && matchMat && matchCol && matchBrand && matchQuery;
  });

  document.getElementById("resultCountText").textContent = `${filtered.length} item(s) found`;
  document.getElementById("catalogProductsGrid").innerHTML = filtered.length
    ? filtered.map(createProductCard).join("")
    : `<div class="card"><p>No furniture items match your current filter selection.</p></div>`;
}

["filterCategory", "filterMaxPrice", "filterMaterial", "filterColor", "filterBrand"].forEach(id => {
  document.getElementById(id).addEventListener("input", () => renderCatalog());
});

document.getElementById("resetFiltersBtn").addEventListener("click", () => {
  document.getElementById("filterCategory").value = "ALL";
  document.getElementById("filterMaxPrice").value = 100000;
  document.getElementById("filterMaterial").value = "ALL";
  document.getElementById("filterColor").value = "ALL";
  document.getElementById("filterBrand").value = "ALL";
  document.getElementById("globalSearch").value = "";
  renderCatalog();
});

// Product Detail + Reviews + Related
function openProductDetail(id) {
  selectedProductId = id;
  navigateTo("detail");
}

function renderProductDetail() {
  const prod = state.products.find(p => p.id === selectedProductId) || state.products[0];
  document.getElementById("productDetailView").innerHTML = `
    <div class="detail-visual">${prod.icon}</div>
    <div>
      <span class="pill">${prod.category} · ${prod.subType}</span>
      <h2 style="font-size:2rem;margin:0.5rem 0;">${prod.name}</h2>
      <div class="product-price" style="font-size:1.35rem;">${formatINR(prod.price)}</div>
      <p style="margin-top:0.65rem;color:var(--muted);">${prod.description}</p>
      <div class="specs-list">
        <div><strong>Material:</strong> ${prod.material}</div>
        <div><strong>Color:</strong> ${prod.color}</div>
        <div><strong>Brand:</strong> ${prod.brand}</div>
        <div><strong>Dimensions:</strong> ${prod.dimensions}</div>
      </div>
      <div class="card-btns">
        <button class="btn btn-primary" onclick="addToCart(${prod.id})">Add to Cart</button>
        <button class="btn btn-outline" onclick="toggleWishlist(${prod.id})">Add to Wishlist</button>
      </div>
    </div>
  `;

  document.getElementById("reviewsList").innerHTML = prod.reviews.length
    ? prod.reviews.map(r => `
        <div class="order-box">
          <strong>${r.author}</strong> · <span>${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</span>
          <p style="margin-top:0.3rem;">${r.comment}</p>
        </div>
      `).join("")
    : `<p class="muted">No reviews yet. Be the first to review this piece.</p>`;

  const related = state.products.filter(p => p.id !== prod.id).slice(0, 3);
  document.getElementById("relatedProductsGrid").innerHTML = related.map(createProductCard).join("");
}

document.getElementById("reviewForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const prod = state.products.find(p => p.id === selectedProductId);
  prod.reviews.unshift({
    author: document.getElementById("reviewAuthor").value.trim(),
    rating: Number(document.getElementById("reviewRating").value),
    comment: document.getElementById("reviewText").value.trim()
  });
  saveState();
  e.target.reset();
  renderProductDetail();
});

// Cart & Wishlist
function addToCart(productId) {
  const item = state.cart.find(c => c.productId === productId);
  if (item) item.qty += 1;
  else state.cart.push({ productId, qty: 1 });
  saveState();
  updateCartBadge();
  alert("Added to HomeMart cart!");
}

function updateQty(productId, delta) {
  const item = state.cart.find(c => c.productId === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter(c => c.productId !== productId);
  saveState();
  renderCart();
  updateCartBadge();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(c => c.productId !== productId);
  saveState();
  renderCart();
  updateCartBadge();
}

function toggleWishlist(productId) {
  if (state.wishlist.includes(productId)) {
    state.wishlist = state.wishlist.filter(id => id !== productId);
  } else {
    state.wishlist.push(productId);
  }
  saveState();
  renderAll();
}

function updateCartBadge() {
  const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").textContent = count;
}

function getCartTotals() {
  let subtotal = 0;
  const detailed = state.cart.map(c => {
    const prod = state.products.find(p => p.id === c.productId);
    const lineTotal = (prod?.price || 0) * c.qty;
    subtotal += lineTotal;
    return { ...c, prod, lineTotal };
  }).filter(x => x.prod);

  const discount = subtotal >= 25000 ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;
  return { detailed, subtotal, discount, total };
}

function renderCart() {
  const { detailed, subtotal, discount, total } = getCartTotals();

  document.getElementById("cartItemsContainer").innerHTML = detailed.length
    ? detailed.map(item => `
        <div class="cart-item">
          <div>
            <strong>${item.prod.icon} ${item.prod.name}</strong>
            <div class="product-meta">${formatINR(item.prod.price)} each</div>
          </div>
          <div class="qty-controls">
            <button class="btn btn-soft btn-sm" onclick="updateQty(${item.productId}, -1)">-</button>
            <strong>${item.qty}</strong>
            <button class="btn btn-soft btn-sm" onclick="updateQty(${item.productId}, 1)">+</button>
          </div>
          <div><strong>${formatINR(item.lineTotal)}</strong></div>
          <button class="btn btn-outline btn-sm" onclick="removeFromCart(${item.productId})">Remove</button>
        </div>
      `).join("")
    : `<p class="muted">Your shopping cart is empty.</p>`;

  document.getElementById("cartSummaryContainer").innerHTML = `
    <h3>Order Summary</h3>
    <div class="summary-line"><span>Subtotal</span><span>${formatINR(subtotal)}</span></div>
    <div class="summary-line"><span>Seasonal Offer (10% ≥ ₹25k)</span><span>-${formatINR(discount)}</span></div>
    <div class="summary-line summary-total"><span>Total</span><span>${formatINR(total)}</span></div>
    <button class="btn btn-primary full-width" style="margin-top:1rem;" onclick="navigateTo('checkout')" ${!detailed.length ? "disabled" : ""}>
      Proceed to Checkout
    </button>
  `;
}

// Checkout
function renderCheckoutSummary() {
  const { detailed, subtotal, discount, total } = getCartTotals();
  document.getElementById("chkName").value = state.user.name;
  document.getElementById("chkAddress").value = state.user.address;

  document.getElementById("checkoutSummary").innerHTML = `
    <h3>Order Summary (${detailed.length} items)</h3>
    ${detailed.map(i => `<div class="summary-line"><span>${i.prod.name} × ${i.qty}</span><span>${formatINR(i.lineTotal)}</span></div>`).join("")}
    <div class="summary-line"><span>Subtotal</span><span>${formatINR(subtotal)}</span></div>
    <div class="summary-line"><span>Offer Discount</span><span>-${formatINR(discount)}</span></div>
    <div class="summary-line summary-total"><span>Payable Total</span><span>${formatINR(total)}</span></div>
  `;
}

document.getElementById("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const { detailed, total } = getCartTotals();
  if (!detailed.length) return;

  const extraFee = document.getElementById("chkDeliverySpeed").value.includes("999") ? 999 : 0;
  const newOrder = {
    id: "HM-" + Math.floor(1000 + Math.random() * 9000),
    date: new Date().toISOString().slice(0, 10),
    deliveryDate: document.getElementById("chkDeliveryDate").value || "2026-12-10",
    total: total + extraFee,
    stage: "Order Confirmed",
    items: detailed.map(i => `${i.prod.name} (×${i.qty})`)
  };

  state.user.address = `${document.getElementById("chkAddress").value}, ${document.getElementById("chkCity").value}, ${document.getElementById("chkZip").value}`;
  state.orders.unshift(newOrder);
  state.cart = [];
  saveState();
  updateCartBadge();
  alert(`Order ${newOrder.id} placed successfully!`);
  navigateTo("account");
});

// Account & Simulated Order Tracking
function advanceOrderTracking(orderId) {
  const stages = ["Order Confirmed", "Packed & Quality Checked", "Out for Delivery", "Delivered"];
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;
  const nextIdx = Math.min(stages.indexOf(order.stage) + 1, stages.length - 1);
  order.stage = stages[nextIdx];
  saveState();
  renderAccount();
}

function renderAccount() {
  document.getElementById("headerUserLabel").textContent = state.user.name.split(" ")[0];
  document.getElementById("accName").textContent = state.user.name;
  document.getElementById("accEmail").textContent = state.user.email;
  document.getElementById("accAddress").textContent = state.user.address;

  const wishItems = state.products.filter(p => state.wishlist.includes(p.id));
  document.getElementById("wishlistCount").textContent = wishItems.length;
  document.getElementById("wishlistContainer").innerHTML = wishItems.length
    ? wishItems.map(w => `
        <div class="cart-item">
          <span>${w.icon} <strong>${w.name}</strong> (${formatINR(w.price)})</span>
          <button class="btn btn-primary btn-sm" onclick="addToCart(${w.id})">Add to Cart</button>
        </div>
      `).join("")
    : `<p class="muted">No saved items in wishlist.</p>`;

  document.getElementById("ordersContainer").innerHTML = state.orders.map(o => `
    <div class="order-box">
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
        <strong>Order #${o.id}</strong>
        <span class="pill">Status: ${o.stage}</span>
      </div>
      <p class="muted" style="margin-top:0.35rem;">Ordered: ${o.date} · Scheduled Delivery: ${o.deliveryDate} · Total: <strong>${formatINR(o.total)}</strong></p>
      <p style="font-size:0.88rem;margin-top:0.25rem;">Items: ${o.items.join(", ")}</p>
      ${o.stage !== "Delivered" ? `<button class="btn btn-soft btn-sm" style="margin-top:0.5rem;" onclick="advanceOrderTracking('${o.id}')">Simulate Next Tracking Step →</button>` : ""}
    </div>
  `).join("");
}

// Auth Page
document.getElementById("showLoginTab").addEventListener("click", () => {
  document.getElementById("loginPageForm").classList.remove("hidden");
  document.getElementById("registerPageForm").classList.add("hidden");
});

document.getElementById("showRegisterTab").addEventListener("click", () => {
  document.getElementById("registerPageForm").classList.remove("hidden");
  document.getElementById("loginPageForm").classList.add("hidden");
});

document.getElementById("loginPageForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("authLoginEmail").value.trim();
  state.user.email = email;
  state.user.name = email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
  saveState();
  const fb = document.getElementById("authFeedback");
  fb.textContent = `Signed in as ${state.user.name} (${state.user.email}).`;
  fb.classList.remove("hidden");
  renderAccount();
});

document.getElementById("registerPageForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.user.name = document.getElementById("authRegName").value.trim();
  state.user.email = document.getElementById("authRegEmail").value.trim();
  saveState();
  const fb = document.getElementById("authFeedback");
  fb.textContent = `Account registered for ${state.user.name}!`;
  fb.classList.remove("hidden");
  renderAccount();
});

// Contact Form
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const status = document.getElementById("contactStatus");
  status.textContent = "Thank you for contacting HomeMart! Our showroom team will reply shortly.";
  status.classList.remove("hidden");
  e.target.reset();
});

function renderAll() {
  updateCartBadge();
  renderHome();
  renderCatalog();
  renderProductDetail();
  renderCart();
  renderCheckoutSummary();
  renderAccount();
}

renderAll();