const SELLER_PHONE = "0550 112 271"; // Өзүңүздүн WhatsApp/телефон номериңизди жазыңыз (996...)
const GOOGLE_SHEETS_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbyktVviTCQZcmg-CmJ0H21zNAg7WlYaDMxtANC1HEdJWVLrX25dbs5fvJAZ3EvjMshc/exec"; // Google Apps Script Web App URL дарегин коюңуз

const PRODUCTS = [
  // Суусундуктар
  { id: "cola", name: "Кола", price: 80, category: "drinks", catLabel: "Суусундуктар", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGkmZDExyDJFedvb063po6jy-QbMr2jnUNY_SGZx9xAEFg6yjkZfU3M2rm_kwCggitGi-gJjAANxQaC18u-8_sHyVf2mPEdwSKzGLR-w&s=10" },
  { id: "water", name: "Суу", price: 50, category: "drinks", catLabel: "Суусундуктар", img: "https://cdn.hswstatic.com/gif/bottled-water-5.jpg" },
  { id: "sparkling", name: "Газдалган суу", price: 60, category: "drinks", catLabel: "Суусундуктар", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_qDQEtDbccsEGUWn0ut4u0lRNba2gofAgpE-LINMFng&s" },
  { id: "juice", name: "Шире", price: 40, category: "drinks", catLabel: "Суусундуктар", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8AVOWOX3LYlNS1JXoiBHnJNYLF5_JfqJla0aeObQCRA&s=10" },
  { id: "tea", name: "Чай", price: 30, category: "drinks", catLabel: "Суусундуктар", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3xeBQWXmWAoXinjsqUvQ0_4kTlKRPJSnwXQemHV0EYA&s=10" },

  // Тез-татым
  { id: "pirozhki", name: "Пирашки", price: 30, category: "fastfood", catLabel: "Тез-татым", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGa9EZTvmHYxtwiin_CXWvHGNaV5zY7Rc3I7ACTGyvqQ&s=10" },
  { id: "bun", name: "Булочка", price: 50, category: "fastfood", catLabel: "Тез-татым", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwdw13w3Og0iIFpfMPNx8cTqTQAcfzkABEIuvD7WE2vg&s" },
  { id: "burger", name: "Бургер", price: 300, category: "fastfood", catLabel: "Тез-татым", img: "https://img.magnific.com/free-psd/delicious-fast-food-burger-with-melted-cheese-fresh-vegetables_84443-66341.jpg?semt=ais_hybrid&w=740&q=80" },
  { id: "pizza", name: "Пицца (кусок)", price: 60, category: "fastfood", catLabel: "Тез-татым", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShFvwmkeXepvSFVvLrUR9ivBQbARHVDEeGwvLn-dV0pQ&s=10" },
  { id: "samsa", name: "Самса", price: 80, category: "fastfood", catLabel: "Тез-татым", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMUqw7KzbB3gk0lKDcaGGXmUNMTw0PGvgTMqfxHQdTaw&s=10" },

  // Конц товарлар
  { id: "notebook", name: "Дептер", price: 30, category: "stationery", catLabel: "Конц товарлар", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS86v_LnRKAckzP_G0HKU_j3d4FNQ9T5e2nDeUQKfrYEA&s=10" },
  { id: "pen", name: "Ручка", price: 20, category: "stationery", catLabel: "Конц товарлар", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRozVaZBjUvg-RO28pDLUZ66_9sIoh7mawQ6OMzNqvhRA&s=10" },
  { id: "notepad", name: "Блокнот", price: 100, category: "stationery", catLabel: "Конц товарлар", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLHL-Z7o0ZP_Y3TiOnENnVKWCmb4BFPXAVzQTCE5iHYQ&s=10 "},
  { id: "a4", name: "Лист А4", price: 3, category: "stationery", catLabel: "Конц товарлар", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdrp9N-O4lP08kxw6TbT4ImvX-BMKHf9ZJEG0ai99d6Q&s=10" },
  { id: "zamaska", name: "Замаска", price: 50, category: "stationery", catLabel: "Конц товарлар", img: "https://content.etilize.com/Out-of-Package/11961076.jpg" },

  // Конспект / Реферат (баасы телефон аркылуу келишилет)
  { id: "konspekt", name: "Конспект / План / Реферат", price: 0, negotiable: true, category: "notes", catLabel: "Конспект / Реферат", img: "https://www.qualitylogoproducts.com/office-items/notebook-pen-set-hq.jpg" }
];

let activeCategory = "all";
const cart = new Map();

const catalogGrid = document.getElementById("catalogGrid");
const cartDrawer = document.getElementById("cartDrawer");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const statusMsg = document.getElementById("statusMsg");

function formatPrice(item) {
  return item.negotiable ? "Баасы келишим боюнча" : `${item.price} сом`;
}

function renderCatalog() {
  const list = activeCategory === "all"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory);

  catalogGrid.innerHTML = list.map((item) => `
    <article class="card">
      <img src="${item.img}" alt="${item.name}" loading="lazy" />
      <div class="card-body">
        <span class="card-cat">${item.catLabel}</span>
        <h3 class="card-title">${item.name}</h3>
        <div class="card-price">${formatPrice(item)}</div>
        <button class="add-btn" onclick="addToCart('${item.id}')" type="button">Себетке кошуу</button>
      </div>
    </article>
  `).join("");
}

window.addToCart = function(id) {
  const prod = PRODUCTS.find((p) => p.id === id);
  if (!prod) return;
  const current = cart.get(id) || { ...prod, qty: 0 };
  current.qty += 1;
  cart.set(id, current);
  renderCart();
};

window.changeQty = function(id, delta) {
  const current = cart.get(id);
  if (!current) return;
  current.qty += delta;
  if (current.qty <= 0) cart.delete(id);
  renderCart();
};

function renderCart() {
  const items = Array.from(cart.values());
  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);
  const totalSom = items.reduce((sum, i) => sum + (i.negotiable ? 0 : i.price * i.qty), 0);
  const hasNegotiable = items.some((i) => i.negotiable);

  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = hasNegotiable ? `${totalSom} сом + келишим баа` : `${totalSom} сом`;

  if (!items.length) {
    cartItemsEl.innerHTML = `<li>Себет бош.</li>`;
    return;
  }

  cartItemsEl.innerHTML = items.map((i) => `
    <li class="cart-item">
      <div>
        <strong>${i.name}</strong><br />
        <small>${formatPrice(i)} × ${i.qty}</small>
      </div>
      <div>
        <button type="button" onclick="changeQty('${i.id}', -1)">-</button>
        <button type="button" onclick="changeQty('${i.id}', 1)">+</button>
      </div>
    </li>
  `).join("");
}

document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderCatalog();
  });
});

document.getElementById("openCartBtn").addEventListener("click", () => cartDrawer.classList.remove("hidden"));
document.getElementById("closeCartBtn").addEventListener("click", () => cartDrawer.classList.add("hidden"));

function buildOrderPayload() {
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const note = document.getElementById("orderNote").value.trim();
  const items = Array.from(cart.values());
  const totalSom = items.reduce((sum, i) => sum + (i.negotiable ? 0 : i.price * i.qty), 0);
  const hasNegotiable = items.some((i) => i.negotiable);

  const linesText = items.map((i) =>
    `- ${i.name} (${i.qty} шт): ${i.negotiable ? "баасы келишилет" : `${i.price * i.qty} сом`}`
  ).join("\n");

const summaryText = [
    "Жаңы заказ (№70 Кесиптик Лицей):",
    `Кардар ${name}`,
    `Телефон ${phone}`,
    "Товарлар",
    linesText,
    `Сумма ${hasNegotiable ? `${totalSom} сом + келишим баа` : `${totalSom} сом`}`,
    note ? `Эскертүү/Тема: ${note}` : ""
  ].filter(Boolean).join("\n");

  return { name, phone, note, items, totalSom, hasNegotiable, summaryText };
}

document.getElementById("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (cart.size === 0) {
    statusMsg.textContent = "Алгач себетке товар кошуңуз.";
    return;
  }
  const payload = buildOrderPayload();
  const url = `https://wa.me/${SELLER_PHONE}?text=${encodeURIComponent(payload.summaryText)}`;
  window.open(url, "_blank", "noopener");
  statusMsg.textContent = "WhatsApp ачылды — заказды жөнөтүү баскычын басыңыз.";
});

document.getElementById("sendSheetsBtn").addEventListener("click", async () => {
  if (cart.size === 0) {
    statusMsg.textContent = "Алгач себетке товар кошуңуз.";
    return;
  }
  if (!GOOGLE_SHEETS_WEBHOOK_URL) {
    statusMsg.textContent = "script.js ичине GOOGLE_SHEETS_WEBHOOK_URL шилтемесин коюңуз.";
    return;
  }
  const payload = buildOrderPayload();
  try {
    await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        createdAt: new Date().toISOString(),
        customerName: payload.name,
        customerPhone: payload.phone,
        note: payload.note,
        totalSom: payload.totalSom,
        hasNegotiable: payload.hasNegotiable,
        itemsText: payload.summaryText
      })
    });
    statusMsg.textContent = "Заказ Google Таблицага жөнөтүлдү!";
  } catch (err) {
    statusMsg.textContent = "Таблицага жөнөтүүдө ката кетти.";
  }
});

renderCatalog();
renderCart();