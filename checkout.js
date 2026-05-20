/**
 * checkout.js — Logika halaman pembayaran Scamora
 * Dipanggil hanya jika body memiliki class "page-checkout"
 */

import * as bootstrap from "bootstrap";

// ── Helpers ────────────────────────────────────────────────────────
function formatCurrency(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0
  }).format(amount);
}

function getCart() {
  try { return JSON.parse(localStorage.getItem("scamora_cart")) || []; }
  catch (e) { return []; }
}

function saveCart(cart) {
  try { localStorage.setItem("scamora_cart", JSON.stringify(cart)); }
  catch (e) { /* ignore */ }
}

function getProducts() {
  // Products data mirrored from main.js (shared source of truth via localStorage or inline)
  return JSON.parse(localStorage.getItem("scamora_products") || "null") || PRODUCTS_FALLBACK;
}

function getProductById(id) {
  return getProducts().find(p => p.id === id) || null;
}

function getTrustBand(score) {
  if (score >= 75) return { label: "Terpercaya", badge: "success" };
  if (score >= 45) return { label: "Sedang",     badge: "warning" };
  return               { label: "Berisiko",  badge: "danger"  };
}

// ── Fallback product data (same as main.js) ──────────────────────
const PRODUCTS_FALLBACK = [
  { id:"p-1",  title:"Jaket Denim Vintage",        price:325000, condition:"like-new", trustScore:92, sellerId:"seller-1", size:"M",        images:["https://images.unsplash.com/photo-1523381210363-3abefc6f8358?auto=format&fit=crop&w=900&q=80"] },
  { id:"p-2",  title:"Sneakers Putih Classic",     price:450000, condition:"good",     trustScore:78, sellerId:"seller-1", size:"42",       images:["https://images.unsplash.com/photo-1528701800489-2f8f01a8da73?auto=format&fit=crop&w=900&q=80"] },
  { id:"p-3",  title:"Headphone Wireless",         price:550000, condition:"good",     trustScore:65, sellerId:"seller-1", size:"One Size", images:["https://images.unsplash.com/photo-1518449033791-22a6b28eb8f3?auto=format&fit=crop&w=900&q=80"] },
  { id:"p-4",  title:"Jam Tangan Analog",          price:275000, condition:"fair",     trustScore:58, sellerId:"seller-1", size:"One Size", images:["https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80"] },
  { id:"p-5",  title:"Kamera Instax Mini",         price:625000, condition:"like-new", trustScore:96, sellerId:"seller-1", size:"One Size", images:["https://images.unsplash.com/photo-1511914265871-8e519e6200c0?auto=format&fit=crop&w=900&q=80"] },
  { id:"p-6",  title:"Tas Kulit Sling",            price:290000, condition:"like-new", trustScore:84, sellerId:"seller-1", size:"One Size", images:["https://images.unsplash.com/photo-1495121605193-b116b5b9c5f4?auto=format&fit=crop&w=900&q=80"] },
  { id:"p-7",  title:"Kacamata Hitam Retro",       price:185000, condition:"good",     trustScore:80, sellerId:"seller-1", size:"One Size", images:["https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80"] },
  { id:"p-8",  title:"Speaker Bluetooth Portable", price:375000, condition:"good",     trustScore:70, sellerId:"seller-1", size:"One Size", images:["https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=900&q=80"] },
  { id:"p-9",  title:"Sweater Rajut Oversize",     price:240000, condition:"like-new", trustScore:89, sellerId:"seller-1", size:"L",        images:["https://images.unsplash.com/photo-1520975906880-a9b2ecafa1a9?auto=format&fit=crop&w=900&q=80"] },
  { id:"p-10", title:"Kamera Polaroid Mini",       price:720000, condition:"like-new", trustScore:93, sellerId:"seller-1", size:"One Size", images:["https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80"] },
  { id:"p-11", title:"Jaket Bomber Army",          price:385000, condition:"good",     trustScore:83, sellerId:"seller-1", size:"L",        images:["https://images.unsplash.com/photo-1523381210363-3abefc6f8358?auto=format&fit=crop&w=900&q=80"] },
  { id:"p-12", title:"Power Bank Slim 10000mAh",  price:215000, condition:"good",     trustScore:77, sellerId:"seller-1", size:"One Size", images:["https://images.unsplash.com/photo-1555617117-08bda65dca53?auto=format&fit=crop&w=900&q=80"] },
];

// ── State ────────────────────────────────────────────────────────
let currentStep = 1;
let cartItems = [];
let cartTotal = 0;
let appliedPromo = null;

const PROMO_CODES = {
  SCAMORA10: { discount: 0.10, label: "Diskon 10%" },
  AMAN20:    { discount: 0.20, label: "Diskon 20%" },
  PRELOVED:  { discount: 0.05, label: "Diskon 5% Preloved" },
};

// ── Step Navigation ──────────────────────────────────────────────
function goToStep(n) {
  currentStep = n;
  document.querySelectorAll(".checkout-step-panel").forEach(el => el.classList.add("d-none"));
  const panels = { 1: "stepOrder", 2: "stepPayment", 3: "stepSuccess" };
  document.getElementById(panels[n])?.classList.remove("d-none");

  // Update step indicators
  for (let i = 1; i <= 3; i++) {
    const ind = document.getElementById(`step-indicator-${i}`);
    if (!ind) continue;
    ind.classList.remove("active", "done");
    if (i < n) ind.classList.add("done");
    else if (i === n) ind.classList.add("active");
  }
  for (let i = 1; i <= 2; i++) {
    const line = document.getElementById(`step-line-${i}`);
    if (!line) continue;
    line.classList.toggle("done", i < n);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ── Calculate Total ──────────────────────────────────────────────
function calcTotal(items) {
  let sub = 0;
  items.forEach(item => {
    const p = getProductById(item.productId);
    if (p) sub += p.price * item.quantity;
  });
  if (appliedPromo) sub = Math.round(sub * (1 - appliedPromo.discount));
  return sub;
}

// ── Render Step 1 ────────────────────────────────────────────────
function renderOrderStep() {
  const listEl   = document.getElementById("checkoutItemsList");
  const alertEl  = document.getElementById("checkoutTrustAlert");
  const cntEl    = document.getElementById("summaryItemCount");
  const subEl    = document.getElementById("summarySubtotal");
  const totalEl  = document.getElementById("summaryTotal");

  if (!listEl) return;

  cartItems = getCart();

  if (cartItems.length === 0) {
    listEl.innerHTML = `
      <div class="text-center py-4">
        <div class="text-muted mb-3" style="font-size:2.8rem;"><i class="bi bi-cart-x"></i></div>
        <p class="text-muted mb-3 small">Keranjang kosong.</p>
        <a href="products.html" class="btn btn-primary rounded-4 px-4 small">Lihat Produk</a>
      </div>`;
    if (cntEl) cntEl.textContent = "0";
    if (subEl) subEl.textContent = formatCurrency(0);
    if (totalEl) totalEl.textContent = formatCurrency(0);
    if (alertEl) alertEl.classList.add("d-none");
    return;
  }

  let sub = 0, hasLow = false, minScore = 100;
  let html = "";

  cartItems.forEach(item => {
    const p = getProductById(item.productId);
    if (!p) return;
    sub += p.price * item.quantity;
    const band = getTrustBand(p.trustScore);
    const condLabel = p.condition === "like-new" ? "Hampir Baru" : p.condition === "good" ? "Bagus" : "Standar";
    if (p.trustScore < 75) { hasLow = true; if (p.trustScore < minScore) minScore = p.trustScore; }
    html += `
      <div class="checkout-item">
        <div class="position-relative bg-light rounded-3 overflow-hidden" style="width: 80px; height: 80px; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
          <img src="${p.images[0]}" alt="${p.title}" class="w-100 h-100" style="object-fit: cover;" onerror="this.style.display='none'; this.nextElementSibling.classList.remove('d-none'); this.nextElementSibling.classList.add('d-flex');">
          <div class="image-fallback d-none flex-column align-items-center justify-content-center w-100 h-100 text-muted" style="background: linear-gradient(135deg, #eef2f6 0%, #e2e8f0 100%);">
            <i class="bi bi-image fs-5 opacity-60"></i>
          </div>
        </div>
        <div class="checkout-item-info">
          <div class="checkout-item-title">${p.title}</div>
          <div class="checkout-item-meta mb-1">Ukuran: ${p.size} &bull; ${condLabel}</div>
          <span class="badge bg-${band.badge}-subtle text-${band.badge}" style="font-size:0.72rem;">AI Trust ${p.trustScore}</span>
        </div>
        <div class="checkout-item-price">${formatCurrency(p.price)}</div>
      </div>`;
  });

  listEl.innerHTML = html;

  cartTotal = calcTotal(cartItems);
  const rawSub = sub;
  if (cntEl)   cntEl.textContent   = cartItems.length;
  if (subEl)   subEl.textContent   = formatCurrency(rawSub);
  if (totalEl) totalEl.textContent = formatCurrency(cartTotal);

  // AI Trust Alert
  if (alertEl) {
    alertEl.classList.remove("d-none", "safe", "warn");
    if (hasLow) {
      alertEl.classList.add("warn");
      alertEl.innerHTML = `
        <div class="d-flex gap-3 align-items-start">
          <i class="bi bi-exclamation-triangle-fill text-warning fs-4 flex-shrink-0"></i>
          <div>
            <h6 class="fw-bold mb-1" style="font-size:0.85rem;">AI Scamora: Perlu Diwaspadai</h6>
            <p class="mb-0 small">Terdapat item dengan AI Trust Score rendah (${minScore}). Disarankan menghubungi penjual sebelum melanjutkan pembayaran.</p>
          </div>
        </div>`;
    } else {
      alertEl.classList.add("safe");
      alertEl.innerHTML = `
        <div class="d-flex gap-3 align-items-start">
          <i class="bi bi-shield-fill-check text-success fs-4 flex-shrink-0"></i>
          <div>
            <h6 class="fw-bold mb-1" style="font-size:0.85rem;">AI Scamora: Semua Item Aman</h6>
            <p class="mb-0 small">Semua item berasal dari Penjual Terpercaya. Transaksi Anda dijamin aman oleh Scamora.</p>
          </div>
        </div>`;
    }
  }
}

// ── Render Payment Summary (Step 2) ─────────────────────────────
function renderPaymentSummary() {
  const el = document.getElementById("paymentSummaryItems");
  const totalEl = document.getElementById("paymentTotal");
  if (!el) return;

  let html = "";
  cartItems.forEach(item => {
    const p = getProductById(item.productId);
    if (!p) return;
    html += `
      <div class="payment-summary-item">
        <div class="position-relative bg-light rounded-3 overflow-hidden" style="width: 42px; height: 42px; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
          <img src="${p.images[0]}" alt="${p.title}" class="w-100 h-100" style="object-fit: cover;" onerror="this.style.display='none'; this.nextElementSibling.classList.remove('d-none'); this.nextElementSibling.classList.add('d-flex');">
          <div class="image-fallback d-none flex-column align-items-center justify-content-center w-100 h-100 text-muted" style="background: linear-gradient(135deg, #eef2f6 0%, #e2e8f0 100%);">
            <i class="bi bi-image fs-6 opacity-60"></i>
          </div>
        </div>
        <span class="payment-summary-item-name">${p.title}</span>
        <span class="payment-summary-item-price">${formatCurrency(p.price)}</span>
      </div>`;
  });
  el.innerHTML = html;
  if (totalEl) totalEl.textContent = formatCurrency(cartTotal);
}

// ── Render Success ───────────────────────────────────────────────
function renderSuccess(method) {
  const txId = "#TX-" + Math.floor(10000000 + Math.random() * 90000000);
  const el = {
    txId:   document.getElementById("receiptTxId"),
    method: document.getElementById("receiptMethod"),
    total:  document.getElementById("receiptTotal"),
    items:  document.getElementById("receiptItems"),
  };

  if (el.txId)   el.txId.textContent   = txId;
  if (el.method) el.method.textContent = method;
  if (el.total)  el.total.textContent  = formatCurrency(cartTotal);

  if (el.items) {
    let html = "";
    cartItems.forEach(item => {
      const p = getProductById(item.productId);
      if (!p) return;
      html += `
        <div class="receipt-item">
          <div class="position-relative bg-light rounded-3 overflow-hidden" style="width: 52px; height: 52px; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
            <img src="${p.images[0]}" alt="${p.title}" class="w-100 h-100" style="object-fit: cover;" onerror="this.style.display='none'; this.nextElementSibling.classList.remove('d-none'); this.nextElementSibling.classList.add('d-flex');">
            <div class="image-fallback d-none flex-column align-items-center justify-content-center w-100 h-100 text-muted" style="background: linear-gradient(135deg, #eef2f6 0%, #e2e8f0 100%);">
              <i class="bi bi-image fs-6 opacity-60"></i>
            </div>
          </div>
          <div>
            <div class="receipt-item-title">${p.title}</div>
            <div class="text-muted" style="font-size:0.78rem;">Ukuran: ${p.size}</div>
          </div>
          <div class="receipt-item-price">${formatCurrency(p.price)}</div>
        </div>`;
    });
    el.items.innerHTML = html;
  }

  // Clear cart
  saveCart([]);
}

// ── Get Selected Method Label ────────────────────────────────────
function getSelectedMethodLabel() {
  const pm = document.querySelector('input[name="paymentMethod"]:checked');
  if (!pm) return "Transfer Bank";

  if (pm.value === "transfer") {
    const bank = document.querySelector('input[name="bankChoice"]:checked');
    return "Transfer Bank " + (bank ? bank.value : "BCA");
  }
  if (pm.value === "ewallet") {
    const ew = document.querySelector('input[name="ewalletChoice"]:checked');
    return "E-Wallet " + (ew ? ew.value : "GoPay");
  }
  if (pm.value === "qris") return "QRIS";
  if (pm.value === "cod")  return "Bayar di Tempat (COD)";
  return "Transfer Bank";
}

// ── Show Validation Modal ─────────────────────────────────────────
function showValidationModal(message) {
  const msgEl = document.getElementById("validationModalMessage");
  if (msgEl) msgEl.textContent = message;

  const modalEl = document.getElementById("validationModal");
  if (modalEl) {
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  }
}

// ── Validate Shipping ────────────────────────────────────────────
function validateShipping() {
  const name    = document.getElementById("shipName")?.value.trim();
  const phone   = document.getElementById("shipPhone")?.value.trim();
  const address = document.getElementById("shipAddress")?.value.trim();
  const city    = document.getElementById("shipCity")?.value.trim();

  if (!name)    { showValidationModal("Nama lengkap wajib diisi."); return false; }
  if (!phone)   { showValidationModal("Nomor HP wajib diisi."); return false; }
  if (!address) { showValidationModal("Alamat pengiriman wajib diisi."); return false; }
  if (!city)    { showValidationModal("Kota wajib diisi."); return false; }
  return true;
}

// ── Payment Method Panel Toggle ──────────────────────────────────
function initPaymentMethodToggle() {
  const methods = ["transfer", "ewallet", "qris", "cod"];
  document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
    radio.addEventListener("change", () => {
      // Update card active state
      document.querySelectorAll(".payment-method-card").forEach(card => card.classList.remove("active"));
      radio.closest(".payment-method-card")?.classList.add("active");

      // Show correct detail panel
      methods.forEach(m => {
        const panel = document.getElementById(`pm-detail-${m}`);
        if (panel) panel.classList.toggle("d-none", m !== radio.value);
      });
    });
  });
}

// ── Promo Code ────────────────────────────────────────────────────
function initPromo() {
  const btn = document.getElementById("applyPromoBtn");
  const msg = document.getElementById("promoMsg");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const code = document.getElementById("promoInput")?.value.trim().toUpperCase();
    if (!code) return;
    const promo = PROMO_CODES[code];
    if (promo) {
      appliedPromo = promo;
      cartTotal = calcTotal(cartItems);
      document.getElementById("summaryTotal").textContent = formatCurrency(cartTotal);
      if (msg) {
        msg.className = "mt-1 small promo-success";
        msg.textContent = `✓ Kode berhasil! ${promo.label} diterapkan.`;
      }
    } else {
      appliedPromo = null;
      if (msg) {
        msg.className = "mt-1 small promo-error";
        msg.textContent = "Kode promo tidak valid atau sudah kadaluarsa.";
      }
    }
  });
}

// ── Payment Page Boot ─────────────────────────────────────────────
function initCheckoutPage() {
  if (!document.body.classList.contains("page-checkout")) return;

  renderOrderStep();
  initPaymentMethodToggle();
  initPromo();
  goToStep(1);

  // Step 1 → Step 2
  document.getElementById("btnProceedPayment")?.addEventListener("click", () => {
    if (cartItems.length === 0) {
      alert("Keranjang Anda kosong. Silakan tambahkan produk terlebih dahulu.");
      return;
    }
    if (!validateShipping()) return;
    renderPaymentSummary();
    goToStep(2);
  });

  // Step 2 → Step 3
  document.getElementById("btnConfirmPayment")?.addEventListener("click", () => {
    const method = getSelectedMethodLabel();

    // Simulate short processing animation
    const btn = document.getElementById("btnConfirmPayment");
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status"></span>Memproses...`;

    setTimeout(() => {
      renderSuccess(method);
      goToStep(3);
    }, 1800);
  });

  // Step 2 → Step 1 (back)
  document.getElementById("btnBackToOrder")?.addEventListener("click", () => {
    goToStep(1);
  });
}

export { initCheckoutPage };
