
const categories = [
  ["🍎","Meva va sabzavot"],["🥛","Sut mahsulotlari"],["🥩","Go‘sht mahsulotlari"],
  ["🥖","Non va pishiriqlar"],["🥤","Ichimliklar"],["🍫","Shirinliklar"],
  ["🍚","Oziq-ovqat"],["🧴","Kosmetika"],["🧼","Gigiyena"],
  ["🧽","Uy-ro‘zg‘or"],["🍕","Muzlatilgan oziq-ovqat"],["☕","Choy va qahva"],
  ["🥫","Konservalar"],["🍪","Pechenye"],["🍼","Bolalar mahsulotlari"]
];

const names = [
  ["Coca-Cola 1L","Pepsi 1L","Fanta Orange","Sprite 1L","Nestlé Pure Life","Red Bull","Lipton Ice Tea","7UP"],
  ["Nescafé Classic","Jacobs Coffee","Lavazza Coffee","Ahmad Tea","Greenfield Tea","Lipton Tea","Tess Tea","Twinings Tea"],
  ["Oreo Original","KitKat Chocolate","Milka Alpine Milk","Snickers","Mars Chocolate","Twix","Kinder Bueno","Ferrero Rocher"],
  ["NIVEA Cream","Dove Shampoo","Head & Shoulders","Garnier Micellar","L'Oréal Shampoo","Pantene Shampoo","Rexona Deo","Garnier Cream"],
  ["Colgate Toothpaste","Oral-B Brush","Sensodyne Paste","Listerine Mouthwash","Gillette Razor","Palmolive Soap","Dove Soap","Fairy Dish Soap"],
  ["Barilla Pasta","Knorr Soup","Heinz Ketchup","Hellmann's Mayo","Kikkoman Soy Sauce","Mutti Tomato","Uncle Ben's Rice","Maggi Noodles"],
  ["Danone Yogurt","Activia Yogurt","Président Cheese","Philadelphia Cheese","Arla Milk","Anchor Butter","Alpro Milk","Valio Milk"],
  ["Lay's Chips","Pringles Original","Doritos Nachos","Cheetos","Ritz Crackers","Oreo Cookies","Belvita Biscuits","TUC Crackers"],
  ["Heinz Beans","Bonduelle Corn","Del Monte Peas","Rio Mare Tuna","Campbell Soup","Kühne Pickles","Barilla Pesto","Mutti Sauce"],
  ["Fairy Liquid","Ariel Detergent","Persil Powder","Finish Tablets","Vanish Stain Remover","Lenor Softener","Domestos Cleaner","Cif Cleaner"],
  ["Fresh Apple","Fresh Banana","Fresh Orange","Fresh Mango","Fresh Strawberry","Fresh Grapes","Fresh Tomato","Fresh Cucumber"],
  ["Fresh Bread","Croissant","Chocolate Cake","Muffin","Donut","Baguette","Cheese Bread","Cookies"],
  ["Frozen Pizza","Chicken Nuggets","French Fries","Frozen Vegetables","Ice Cream Vanilla","Ice Cream Chocolate","Fish Fingers","Frozen Berries"],
  ["Rice 1kg","Premium Flour","Olive Oil","Sunflower Oil","Sugar 1kg","Salt","Honey","Buckwheat"],
  ["Baby Shampoo","Baby Lotion","Baby Wipes","Baby Powder","Baby Soap","Baby Cream","Baby Food","Baby Diapers"]
];

const emojis = [
  ["🥤","🥤","🍊","🥤","💧","⚡","🧃","🥤"],
  ["☕","☕","☕","🍵","🍵","🍵","🍵","🍵"],
  ["🍪","🍫","🍫","🍫","🍫","🍫","🍬","🍬"],
  ["🧴","🧴","🧴","🧴","🧴","🧴","🧴","🧴"],
  ["🪥","🪥","🪥","🫧","🪒","🧼","🧼","🧽"],
  ["🍝","🥣","🍅","🥫","🥢","🍅","🍚","🍜"],
  ["🥛","🥛","🧀","🧀","🥛","🧈","🥛","🥛"],
  ["🥔","🥔","🌮","🧀","🍘","🍪","🍪","🍘"],
  ["🥫","🌽","🫛","🐟","🥣","🥒","🍅","🍅"],
  ["🧴","🧺","🧼","🫧","🧽","🌸","🧹","🧽"],
  ["🍎","🍌","🍊","🥭","🍓","🍇","🍅","🥒"],
  ["🍞","🥐","🍰","🧁","🍩","🥖","🧀","🍪"],
  ["🍕","🍗","🍟","🥦","🍨","🍦","🐟","🫐"],
  ["🍚","🌾","🫒","🌻","🍚","🧂","🍯","🌾"],
  ["🍼","🧴","🧻","🧴","🧼","🧴","🥣","🍼"]
];

const categoryNames = categories.map(c => c[1]);
const products = [];
let id = 1;

names.forEach((group, groupIndex) => {
  group.forEach((name, index) => {
    const discount = (id % 4 === 0);
    const price = 8000 + ((id * 7919) % 120000);
    products.push({
      id: id++,
      name,
      category: categoryNames[groupIndex],
      emoji: emojis[groupIndex][index],
      price,
      oldPrice: discount ? Math.round(price * 1.2) : null
    });
  });
});

const money = n => new Intl.NumberFormat("uz-UZ").format(n) + " so‘m";
const cart = [];
const favorites = new Set();

const categoryGrid = document.getElementById("categoryGrid");
const featured = document.getElementById("featuredProducts");
const discountGrid = document.getElementById("discountProducts");
const searchInput = document.getElementById("searchInput");
const panel = document.getElementById("sidePanel");
const overlay = document.getElementById("overlay");
const panelContent = document.getElementById("panelContent");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function renderCategories() {
  categoryGrid.innerHTML = categories.map(([emoji,name]) => `
    <button class="category-card" data-category="${name}">
      <span class="emoji">${emoji}</span>
      <h3>${name}</h3>
      <small>Mahsulotlarni ko‘rish →</small>
    </button>
  `).join("");

  categoryGrid.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", () => {
      searchInput.value = "";
      renderProducts(products.filter(p => p.category === button.dataset.category), featured);
      document.getElementById("products").scrollIntoView({behavior:"smooth"});
    });
  });
}

function productCard(p) {
  const active = favorites.has(p.id);
  return `
    <article class="product-card">
      <div class="product-image">
        <span class="product-emoji">${p.emoji}</span>
        ${p.oldPrice ? `<span class="discount-tag">CHEGIRMA</span>` : ""}
        <button class="favorite-btn ${active ? "active" : ""}" data-fav="${p.id}" aria-label="Sevimlilarga qo‘shish">${active ? "♥" : "♡"}</button>
      </div>
      <div class="product-info">
        <small>${p.category}</small>
        <h3>${p.name}</h3>
        <span class="product-price">${money(p.price)}</span>
        ${p.oldPrice ? `<span class="old-price">${money(p.oldPrice)}</span>` : ""}
        <button class="add-cart" data-cart="${p.id}">🛒 Savatchaga qo‘shish</button>
      </div>
    </article>
  `;
}

function renderProducts(list, target) {
  target.innerHTML = list.length ? list.map(productCard).join("") :
    `<p class="empty">Bu bo‘limda mahsulot topilmadi.</p>`;
}

function renderAll() {
  renderProducts(products.slice(0, 12), featured);
  renderProducts(products.filter(p => p.oldPrice).slice(0, 8), discountGrid);
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cartCount").textContent =
    cart.reduce((sum,item) => sum + item.quantity, 0);
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);
  if (existing) existing.quantity++;
  else cart.push({...product, quantity:1});
  updateCartCount();
  showToast(`${product.name} savatchaga qo‘shildi!`);
}

function toggleFavorite(productId) {
  if (favorites.has(productId)) favorites.delete(productId);
  else favorites.add(productId);
  showToast(favorites.has(productId) ? "Sevimlilarga qo‘shildi ♥" : "Sevimlilardan olib tashlandi");
  renderAll();
}

document.addEventListener("click", event => {
  const cartButton = event.target.closest("[data-cart]");
  const favoriteButton = event.target.closest("[data-fav]");
  if (cartButton) addToCart(Number(cartButton.dataset.cart));
  if (favoriteButton) toggleFavorite(Number(favoriteButton.dataset.fav));
});

function openPanel(title, content) {
  document.getElementById("panelTitle").textContent = title;
  panelContent.innerHTML = content;
  panel.classList.add("open");
  overlay.classList.add("show");
}

function closePanel() {
  panel.classList.remove("open");
  overlay.classList.remove("show");
}

document.getElementById("closePanel").addEventListener("click", closePanel);
overlay.addEventListener("click", closePanel);

function showCart() {
  const total = cart.reduce((sum,item) => sum + item.price * item.quantity, 0);
  const content = cart.length ? `
    ${cart.map(item => `
      <div class="panel-item">
        <span class="mini-emoji">${item.emoji}</span>
        <div><h4>${item.name}</h4><p>${money(item.price)} × ${item.quantity}</p></div>
        <button data-remove="${item.id}">✕</button>
      </div>
    `).join("")}
    <h3 style="margin-top:20px">Jami: ${money(total)}</h3>
    <button class="checkout-btn" id="checkoutBtn">Buyurtmani rasmiylashtirish</button>
  ` : `<p class="empty">Savatchangiz hozircha bo‘sh 🛒</p>`;
  openPanel("Savatcha", content);
}

document.getElementById("cartBtn").addEventListener("click", showCart);

document.getElementById("favoritesBtn").addEventListener("click", () => {
  const list = products.filter(p => favorites.has(p.id));
  openPanel("Sevimlilar", list.length ? list.map(p => `
    <div class="panel-item">
      <span class="mini-emoji">${p.emoji}</span>
      <div><h4>${p.name}</h4><p>${money(p.price)}</p></div>
      <button data-remove-fav="${p.id}">✕</button>
    </div>`).join("") : `<p class="empty">Hozircha sevimli mahsulot yo‘q ♡</p>`);
});

document.addEventListener("click", event => {
  const remove = event.target.closest("[data-remove]");
  const removeFav = event.target.closest("[data-remove-fav]");
  if (remove) {
    const index = cart.findIndex(p => p.id === Number(remove.dataset.remove));
    if (index !== -1) cart.splice(index,1);
    updateCartCount();
    showCart();
  }
  if (removeFav) {
    favorites.delete(Number(removeFav.dataset.removeFav));
    toggleFavoriteRender();
    document.getElementById("favoritesBtn").click();
  }
});

function toggleFavoriteRender() {
  renderAll();
}

function searchProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const result = products.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query)
  );
  renderProducts(result, featured);
  document.getElementById("products").scrollIntoView({behavior:"smooth"});
}

document.getElementById("searchBtn").addEventListener("click", searchProducts);
searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") searchProducts();
});

document.getElementById("prevProduct").addEventListener("click", () => {
  featured.scrollBy({left:-300,behavior:"smooth"});
});
document.getElementById("nextProduct").addEventListener("click", () => {
  featured.scrollBy({left:300,behavior:"smooth"});
});

// Savatchadagi buyurtma demo shaklida ishlaydi.
document.addEventListener("click", event => {
  if (event.target.id === "checkoutBtn") {
    if (!cart.length) return;
    openPanel("Buyurtma", `
      <p style="color:#748198;line-height:1.7;font-size:13px;margin-bottom:20px">
        Buyurtmangizni rasmiylashtirish uchun ma’lumotlaringizni kiriting.
      </p>
      <form id="checkoutForm">
        <input name="customer" placeholder="Ism va familiya" required style="width:100%;padding:13px;margin-bottom:12px;border:1px solid #dfe6f0;border-radius:8px">
        <input name="phone" type="tel" placeholder="Telefon raqami" required style="width:100%;padding:13px;margin-bottom:12px;border:1px solid #dfe6f0;border-radius:8px">
        <textarea name="address" placeholder="Yetkazib berish manzili" required style="width:100%;padding:13px;min-height:90px;border:1px solid #dfe6f0;border-radius:8px"></textarea>
        <button class="checkout-btn" type="submit">Buyurtmani yuborish</button>
      </form>
    `);
  }
});

document.addEventListener("submit", event => {
  if (event.target.id === "checkoutForm") {
    event.preventDefault();
    const data = new FormData(event.target);
    const customer = data.get("customer");
    const phone = data.get("phone");
    const address = data.get("address");
    const order = cart.map(p => `${p.name} — ${p.quantity} dona`).join("\n");
    const total = cart.reduce((sum,p) => sum + p.price*p.quantity,0);
    const message = `GLOBAL MART BUYURTMASI\nIsm: ${customer}\nTelefon: ${phone}\nManzil: ${address}\n\n${order}\nJami: ${money(total)}`;
    const url = "https://wa.me/998939020444?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
    showToast("Buyurtma xabari tayyorlandi!");
  }

  if (event.target.id === "newsletterForm") {
    event.preventDefault();
    showToast("Rahmat! Obunangiz qabul qilindi.");
    event.target.reset();
  }
});

// Mahsulotlar karuseli avtomatik siljiydi.
let carouselTimer = setInterval(() => {
  if (featured.scrollWidth > featured.clientWidth + 5) {
    const end = featured.scrollLeft + featured.clientWidth >= featured.scrollWidth - 5;
    featured.scrollTo({left:end ? 0 : featured.scrollLeft + 250,behavior:"smooth"});
  }
}, 3500);

featured.addEventListener("mouseenter", () => clearInterval(carouselTimer));
featured.addEventListener("mouseleave", () => {
  clearInterval(carouselTimer);
  carouselTimer = setInterval(() => {
    const end = featured.scrollLeft + featured.clientWidth >= featured.scrollWidth - 5;
    featured.scrollTo({left:end ? 0 : featured.scrollLeft + 250,behavior:"smooth"});
  },3500);
});

renderCategories();
renderAll();
