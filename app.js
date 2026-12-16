const PRODUCTS = [
  {
    id: 1,
    title: "Tree Signs – Premium Abstract Art Print",
    category: "Bestsellers",
    price: 2249,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80",
    description: "Blending rich tones of gold and silver, Tree Signs adds modern architectural elegance to living rooms and studios."
  },
  {
    id: 2,
    title: "Shrinathji Darshan – Sage Pichwai",
    category: "Pichwai Art",
    price: 30000,
    badge: "Handpainted",
    image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=800&q=80",
    description: "Original hand-painted Pichwai artwork on cloth celebrating heritage Indian devotion and fine brushwork."
  },
  {
    id: 3,
    title: "Vermilion Dusk – Royal Atelier Floating Canvas",
    category: "Royal Atelier",
    price: 21499,
    badge: "Luxury",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=800&q=80",
    description: "Museum-grade floating canvas edition framed in bespoke luxury finishes for statement living rooms."
  },
  {
    id: 4,
    title: "Heritage Classical Portrait – Framed Print",
    category: "Bestsellers",
    price: 2499,
    badge: "Classic",
    image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&w=800&q=80",
    description: "Timeless heritage reprint on 300 GSM archival matte paper with handcrafted wooden or metal framing."
  },
  {
    id: 5,
    title: "Vintage Illustrations – Set of 3",
    category: "Sets",
    price: 7874,
    badge: "Gallery Set",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80",
    description: "Curated trio of framed vintage artworks designed for effortless gallery wall styling above sofas and beds."
  },
  {
    id: 6,
    title: "Modern Pop Minimalist Print",
    category: "Pop Culture",
    price: 3499,
    badge: "Under ₹5,000",
    image: "https://images.unsplash.com/photo-1549887534-1541e9326642?auto=format&fit=crop&w=800&q=80",
    description: "Playful pop-culture statement print that breaks wall art stereotypes with wit and charm."
  },
  {
    id: 7,
    title: "Waves & Accents – Modern Abstract",
    category: "Abstracts",
    price: 3499,
    badge: "New",
    image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&w=800&q=80",
    description: "Contemporary organic forms in warm earthy neutrals, crafted for modern Indian apartments."
  },
  {
    id: 8,
    title: "Rose Safari – Royal Atelier Floating Canvas",
    category: "Royal Atelier",
    price: 21499,
    badge: "Luxury",
    image: "https://images.unsplash.com/photo-1582561424760-0321d75e81fa?auto=format&fit=crop&w=800&q=80",
    description: "Statement floating canvas crafted for luxury residences, boutique hotels, and executive lounges."
  }
];

const ANNOUNCEMENTS = [
  "Flat 20% off on orders above ₹9,999 – use code SALE20",
  "Pay online & save 5% · COD available across India",
  "Free shipping across India · Delivered in 7–10 days · 10-year warranty"
];

let annIndex = 0;
let activeCategory = "All";
let cart = [];
let activeModalProduct = null;

const formatINR = (n) => "Rs. " + n.toLocaleString("en-IN");

function renderAnnouncement() {
  const el = document.getElementById("announcementText");
  if (el) el.textContent = ANNOUNCEMENTS[annIndex];
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const list =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-media">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <span class="badge">${p.badge}</span>
        </div>
        <div class="product-body">
          <span class="product-cat">${p.category}</span>
          <h3 class="product-title">${p.title}</h3>
          <div class="product-footer">
            <span class="price">${formatINR(p.price)}</span>
            <button class="card-btn" onclick="openQuickView(${p.id})">Quick View</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

window.filterCategory = function (cat, btn) {
  activeCategory = cat;
  document.querySelectorAll(".pill").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderProducts();
};

window.openQuickView = function (id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  activeModalProduct = p;
  document.getElementById("modalImg").src = p.image;
  document.getElementById("modalCat").textContent = p.category;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalPrice").textContent = formatINR(p.price);
  document.getElementById("modalDesc").textContent = p.description;
  document.getElementById("quickViewBackdrop").classList.add("open");
};

window.closeQuickView = function () {
  document.getElementById("quickViewBackdrop").classList.remove("open");
};

window.addToCartFromModal = function () {
  if (!activeModalProduct) return;
  const size = document.getElementById("modalSize").value;
  const frame = document.getElementById("modalFrame").value;
  cart.push({ ...activeModalProduct, variant: `${size} · ${frame}` });
  updateCartUI();
  closeQuickView();
  openCart();
};

window.openCart = function () {
  document.getElementById("cartBackdrop").classList.add("open");
};

window.closeCart = function () {
  document.getElementById("cartBackdrop").classList.remove("open");
};

window.removeFromCart = function (idx) {
  cart.splice(idx, 1);
  updateCartUI();
};

function updateCartUI() {
  document.getElementById("cartCount").textContent = cart.length;
  const container = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");

  if (cart.length === 0) {
    container.innerHTML = `<p style="color:#6b6560;font-size:14px;padding:24px 0;">Your cart is empty. Click Quick View on any artwork to preview framing options.</p>`;
    totalEl.textContent = "Rs. 0";
    return;
  }

  let total = 0;
  container.innerHTML = cart
    .map((item, idx) => {
      total += item.price;
      return `
        <div class="drawer-item">
          <img src="${item.image}" alt="${item.title}" />
          <div style="flex:1">
            <div style="font-size:13.5px;font-weight:600">${item.title}</div>
            <div style="font-size:12px;color:#6b6560">${item.variant}</div>
            <div style="font-size:13px;font-weight:700;margin-top:4px">${formatINR(item.price)}</div>
          </div>
          <button onclick="removeFromCart(${idx})" style="border:none;background:none;cursor:pointer;color:#8e402b;font-size:12px">Remove</button>
        </div>
      `;
    })
    .join("");

  totalEl.textContent = formatINR(total);
}

document.addEventListener("DOMContentLoaded", () => {
  renderAnnouncement();
  setInterval(() => {
    annIndex = (annIndex + 1) % ANNOUNCEMENTS.length;
    renderAnnouncement();
  }, 4000);
  renderProducts();
  updateCartUI();
});
