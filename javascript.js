
const WHATSAPP = "201091066142";
const VODAFONE_CASH = "01091066142";

const products = [
  {
    id: 1,
    name: "إكلير",
    description: "لوتس - كيندر - كراميل - نوتيلا - شوكولاتة",
    price: 35,
    unit: "القطعة",
    category: "eclair",
    image: "aklyr.jpeg",
    emoji: "🍫"
  },
  {
    id: 2,
    name: "بروفترول",
    description: "طبق لذيذ يحتوي على 18 قطعة",
    price: 250,
    unit: "الطبق",
    category: "other",
    image: "brufitrul.jpeg",
    emoji: "🍮"
  },
  {
    id: 3,
    name: "سينابون",
    description: "سينابون طازة ولذيذة، بطعم غني ومحلي بجودة عالية",
    price: 100,
    unit: "الطلب",
    category: "cinnamon",
    image: "sanabun.jpeg",
    emoji: "🥮"
  },
  {
    id: 5,
    name: "بسكوت بالبندق",
    description: "نصف كيلو من بسكوت البندق",
    price: 400,
    unit: "نصف كيلو",
    category: "other",
    image: "biskut bunduq.jpeg",
    emoji: "🍪"
  },
  {
    id: 6,
    name: "ميني إكلير",
    description: "ميني إكلير طازة",
    price: 400,
    unit: "الكيلو",
    category: "eclair",
    image: "aklyr.jpeg",
    emoji: "🍩"
  },
  {
    id: 7,
    name: "كحك",
    description: "اسألينا عن الأنواع والأسعار المتاحة",
    price: null,
    unit: "حسب الطلب",
    category: "other",
    image: "kahak.jpeg",
    emoji: "🍪"
  },
];

let cart = [];

try {
  const savedCart = JSON.parse(localStorage.getItem("lollySweetCart") || "[]");
  if (Array.isArray(savedCart)) {
    cart = savedCart.filter(item =>
      products.some(product => product.id === item.id) &&
      ![4, 8].includes(item.id)
    );
  }
  localStorage.setItem("lollySweetCart", JSON.stringify(cart));
} catch (error) {
  localStorage.removeItem("lollySweetCart");
}

function formatPrice(price) {
  return Number(price).toLocaleString("en-US") + " جنيه";
}

function renderProducts(category = "all") {
  const container = document.getElementById("products");

  const filtered = products.filter(product =>
    category === "all" || product.category === category
  );

  container.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image">
        ${
          product.image
            ? `<img src="${product.image}" alt="${product.name}"
                onerror="this.outerHTML='<span class=product-emoji>${product.emoji}</span>'">`
            : `<span class="product-emoji">${product.emoji}</span>`
        }
      </div>

      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>

        <div class="product-bottom">
          <span class="price">
            ${product.price === null
              ? "اسأل عن السعر"
              : formatPrice(product.price)}
          </span>

          <button class="add-btn" onclick="addToCart(${product.id})">
            + أضف
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function filterProducts(category, button) {
  document.querySelectorAll(".category").forEach(btn =>
    btn.classList.remove("active")
  );

  button.classList.add("active");
  renderProducts(category);
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  alert("تمت إضافة " + product.name + " للسلة ❤️");
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  updateCart();
}

function getTotal() {
  return cart.reduce((total, item) =>
    total + (item.price || 0) * item.quantity, 0
  );
}

function hasUnknownPrice() {
  return cart.some(item => item.price === null);
}

function updateCart() {
  localStorage.setItem("lollySweetCart", JSON.stringify(cart));
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cartCount").textContent = count;

  const container = document.getElementById("cartItems");

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <div style="font-size:50px">🛒</div>
        <p>السلة لسه فاضية، اختار حلوياتك الأول ❤️</p>
      </div>
    `;
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <p>
            ${item.price === null
              ? "السعر يحدد عند التأكيد"
              : formatPrice(item.price * item.quantity)}
          </p>
        </div>

        <div class="quantity">
          <button onclick="changeQuantity(${item.id},-1)">−</button>
          <strong>${item.quantity}</strong>
          <button onclick="changeQuantity(${item.id},1)">+</button>
        </div>
      </div>
    `).join("");
  }

  const totalText = formatPrice(getTotal());

  document.getElementById("cartTotal").textContent =
    hasUnknownPrice()
      ? totalText + " + أسعار تُحدد عند التأكيد"
      : totalText;
}

function openCart() {
  document.getElementById("cartOverlay").classList.add("show");
}

function hideCart() {
  document.getElementById("cartOverlay").classList.remove("show");
}

function closeCart(event) {
  if (event.target.id === "cartOverlay") hideCart();
}

function showCheckout() {
  if (cart.length === 0) {
    alert("السلة فاضية! اختار منتجات الأول ❤️");
    return;
  }

  hideCart();
  document.getElementById("checkoutOverlay").classList.add("show");
}

function hideCheckout() {
  document.getElementById("checkoutOverlay").classList.remove("show");
}

function copyNumber() {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(VODAFONE_CASH)
      .then(() => alert("تم نسخ رقم فودافون كاش ❤️"))
      .catch(() => alert("رقم فودافون كاش: " + VODAFONE_CASH));
  } else {
    alert("رقم فودافون كاش: " + VODAFONE_CASH);
  }
}

document.querySelectorAll("button, a").forEach(element => {
  element.addEventListener("pointerdown", () => {
    element.style.transform = "scale(.96)";
  });
  element.addEventListener("pointerup", () => {
    element.style.transform = "";
  });
  element.addEventListener("pointerleave", () => {
    element.style.transform = "";
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});

document.getElementById("checkoutForm").addEventListener("submit", function(e) {
  e.preventDefault();

  if (cart.length === 0) {
    alert("السلة فاضية");
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const payment = document.getElementById("paymentMethod").value;
  const notes = document.getElementById("customerNotes").value.trim();

  if (!name || !phone || !address) {
    alert("من فضلك اكتب بياناتك كاملة");
    return;
  }

  const phoneDigits = phone.replace(/[\s\-+]/g, "");

  if (!/^01[0125]\d{8}$/.test(phoneDigits)) {
    alert("من فضلك اكتب رقم موبايل مصري صحيح");
    return;
  }

  const orderLines = cart.map((item, index) => {
    const subtotal = item.price === null
      ? "السعر يحدد مع المحل"
      : formatPrice(item.price * item.quantity);

    return `${index + 1}- ${item.name}
الكمية: ${item.quantity} ${item.unit}
السعر: ${subtotal}`;
  });

  let message = `
🍰 *طلب جديد من Lolly Sweet*

👤 الاسم: ${name}
📱 رقم الهاتف: ${phone}
📍 العنوان: ${address}

🛒 *تفاصيل الطلب:*

${orderLines.join("\n\n")}

💰 الإجمالي المبدئي: ${formatPrice(getTotal())}
${hasUnknownPrice() ? "⚠️ توجد منتجات تحتاج تأكيد السعر من المحل.\n" : ""}
💳 طريقة الدفع: ${payment}

${payment === "فودافون كاش"
  ? `📱 رقم التحويل: ${VODAFONE_CASH}
يرجى تحويل المبلغ بعد تأكيد الإجمالي مع المحل، وإرسال صورة التحويل.`
  : "الدفع عند الاستلام."}

📝 ملاحظات: ${notes || "لا يوجد"}

شكراً لاختيارك Lolly Sweet ❤️
`;

  const url = "https://wa.me/" + WHATSAPP +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");

  hideCheckout();
});

// عرض المنتجات عند فتح التطبيق
renderProducts();
updateCart();

// تشغيل التطبيق بدون إنترنت بعد أول زيارة
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch(error => console.log("SW error:", error));
  });
}

let installPrompt = null;
const installAppButton = document.getElementById("installAppButton");

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  if (installAppButton) installAppButton.hidden = false;
});

if (installAppButton) {
  installAppButton.addEventListener("click", async () => {
    if (!installPrompt) return;

    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    installAppButton.hidden = true;
  });
}

window.addEventListener("appinstalled", () => {
  if (installAppButton) installAppButton.hidden = true;
  alert("تم تثبيت Lolly Sweet على جهازك ❤️");
});
