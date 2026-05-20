import * as bootstrap from "bootstrap";
import { initCheckoutPage } from "./checkout.js";
window.bootstrap = bootstrap;

const ANTHROPIC_API_KEY = "YOUR_ANTHROPIC_API_KEY";

const sellers = [
  {
    id: "seller-1",
    name: "Arka Putra",
    joinDate: "Maret 2023",
    location: "Jakarta Selatan",
    rating: 4.9,
    reviews: 256,
    totalSales: 432,
    responseRate: "96%",
    responseTime: "1 jam",
    pricingPattern: "Stabil dan kompetitif",
    transactionHistory: "Lebih dari 400 transaksi sukses",
    activity: "Sering mengunggah stok baru dan respons cepat",
    trustScore: 88,
    trustLabel: "trusted",
    trustReason: "Penjual dengan rating tinggi, respons cepat, dan pola harga konsisten."
  }
];

function getMockProductImages(category, title, count = 3) {
  const images = {
    fashion: [
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1434389678369-18228b68a38f?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=2000&auto=format&fit=crop"
    ],
    electronics: [
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1526406915894-7bcd65f60845?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=2000&auto=format&fit=crop"
    ],
    accessories: [
      "https://images.unsplash.com/photo-1509941943102-10c232535736?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2000&auto=format&fit=crop"
    ],
    hobby: [
      "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516961642265-531546e84af2?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1543128639-4cb7e6eeef1b?q=80&w=2000&auto=format&fit=crop"
    ]
  };

  const list = [];
  const catImages = images[category] || images.fashion;
  for (let i = 0; i < count; i++) {
    // Generate some variability so the first image isn't always the same
    const seed = title.length + i;
    const imgUrl = catImages[seed % catImages.length];
    list.push(imgUrl);
  }
  return list;
}

const products = [
  {
    id: "p-1",
    title: "Jaket Denim Vintage",
    category: "fashion",
    price: 325000,
    condition: "like-new",
    trustScore: 92,
    sellerId: "seller-1",
    size: "M",
    images: getMockProductImages("fashion", "Jaket Denim Vintage", 3),
    description: "Jaket denim preloved original dengan jahitan rapi, cocok untuk tampilan jalanan modern. Kondisi hampir baru dan nyaman untuk semua musim."
  },
  {
    id: "p-2",
    title: "Sneakers Putih Classic",
    category: "fashion",
    price: 450000,
    condition: "good",
    trustScore: 78,
    sellerId: "seller-1",
    size: "42",
    images: getMockProductImages("fashion", "Sneakers Putih Classic", 3),
    description: "Sneakers putih klasik preloved dengan detail bersih dan belum pernah dipakai lama. Pilihan tepat untuk tampilan kasual dan gaya sehari-hari."
  },
  {
    id: "p-3",
    title: "Headphone Wireless",
    category: "electronics",
    price: 550000,
    condition: "good",
    trustScore: 65,
    sellerId: "seller-1",
    size: "One Size",
    images: getMockProductImages("electronics", "Headphone Wireless", 3),
    description: "Headphone wireless preloved dengan kualitas suara jernih, cocok untuk musik, game, dan produktivitas. Baterai tahan lama untuk pemakaian harian."
  },
  {
    id: "p-4",
    title: "Jam Tangan Analog",
    category: "accessories",
    price: 275000,
    condition: "fair",
    trustScore: 58,
    sellerId: "seller-1",
    size: "One Size",
    images: getMockProductImages("accessories", "Jam Tangan Analog", 3),
    description: "Jam tangan analog preloved dengan tali kulit dan tampilan minimalis. Cocok untuk gaya kasual maupun formal, dengan karakter vintage yang menarik."
  },
  {
    id: "p-5",
    title: "Kamera Instax Mini",
    category: "hobby",
    price: 625000,
    condition: "like-new",
    trustScore: 96,
    sellerId: "seller-1",
    size: "One Size",
    images: getMockProductImages("hobby", "Kamera Instax Mini", 3),
    description: "Kamera Instax Mini preloved, siap pakai, dengan casing bersih dan hasil cetak instan. Barang cocok untuk kolektor foto analog dan hadiah estetik."
  },
  {
    id: "p-6",
    title: "Tas Kulit Sling",
    category: "accessories",
    price: 290000,
    condition: "like-new",
    trustScore: 84,
    sellerId: "seller-1",
    size: "One Size",
    images: getMockProductImages("accessories", "Tas Kulit Sling", 3),
    description: "Tas kulit sling preloved dengan desain minimalis dan kompartemen rapi. Cocok untuk jalan-jalan dan keperluan harian."
  },
  {
    id: "p-7",
    title: "Kacamata Hitam Retro",
    category: "fashion",
    price: 185000,
    condition: "good",
    trustScore: 80,
    sellerId: "seller-1",
    size: "One Size",
    images: getMockProductImages("fashion", "Kacamata Hitam Retro", 3),
    description: "Kacamata hitam retro preloved dengan frame elegan dan lensa UV. Pilihan aksesori stylish untuk tampilan santai maupun formal."
  },
  {
    id: "p-8",
    title: "Speaker Bluetooth Portable",
    category: "electronics",
    price: 375000,
    condition: "good",
    trustScore: 70,
    sellerId: "seller-1",
    size: "One Size",
    images: getMockProductImages("electronics", "Speaker Bluetooth Portable", 3),
    description: "Speaker Bluetooth portable preloved dengan suara bertenaga dan baterai tahan lama. Cocok untuk piknik, rumah, dan kamar kos."
  },
  {
    id: "p-9",
    title: "Sweater Rajut Oversize",
    category: "fashion",
    price: 240000,
    condition: "like-new",
    trustScore: 89,
    sellerId: "seller-1",
    size: "L",
    images: getMockProductImages("fashion", "Sweater Rajut Oversize", 3),
    description: "Sweater rajut oversized preloved dalam kondisi halus, cocok untuk gaya streetwear dan layering musim dingin."
  },
  {
    id: "p-10",
    title: "Kamera Polaroid Mini",
    category: "hobby",
    price: 720000,
    condition: "like-new",
    trustScore: 93,
    sellerId: "seller-1",
    size: "One Size",
    images: getMockProductImages("hobby", "Kamera Polaroid Mini", 3),
    description: "Kamera polaroid mini preloved dalam kondisi prima, siap untuk kenangan instan dan koleksi kreatif."
  },
  {
    id: "p-11",
    title: "Jaket Bomber Army",
    category: "fashion",
    price: 385000,
    condition: "good",
    trustScore: 83,
    sellerId: "seller-1",
    size: "L",
    images: getMockProductImages("fashion", "Jaket Bomber Army", 3),
    description: "Jaket bomber army preloved dengan aksen zippers kuat dan bahan tebal. Cocok untuk gaya urban yang dinamis."
  },
  {
    id: "p-12",
    title: "Power Bank Slim 10000mAh",
    category: "electronics",
    price: 215000,
    condition: "good",
    trustScore: 77,
    sellerId: "seller-1",
    size: "One Size",
    images: getMockProductImages("electronics", "Power Bank Slim 10000mAh", 3),
    description: "Power bank slim 10000mAh preloved, mudah dibawa dan cocok untuk kebutuhan pengisian cepat saat begegian."
  },
  {
    id: "p-13",
    title: "Celana Chino Slim Fit",
    category: "fashion",
    price: 180000,
    condition: "good",
    trustScore: 82,
    sellerId: "seller-1",
    size: "32",
    images: getMockProductImages("fashion", "Celana Chino Slim Fit", 3),
    description: "Celana chino slim fit preloved dengan warna khaki solid, bahan melar yang nyaman untuk pemakaian sehari-hari."
  },
  {
    id: "p-14",
    title: "Keyboard Mechanical RGB",
    category: "electronics",
    price: 475000,
    condition: "like-new",
    trustScore: 90,
    sellerId: "seller-1",
    size: "One Size",
    images: getMockProductImages("electronics", "Keyboard Mechanical RGB", 3),
    description: "Keyboard mechanical RGB preloved dengan switch biru responsif, keycaps tebal dan mod pencahayaan penuh."
  },
  {
    id: "p-15",
    title: "Topi Baseball Corduroy",
    category: "accessories",
    price: 95000,
    condition: "good",
    trustScore: 75,
    sellerId: "seller-1",
    size: "One Size",
    images: getMockProductImages("accessories", "Topi Baseball Corduroy", 3),
    description: "Topi baseball bahan corduroy preloved dengan detail bordir rapi dan strap belakang yang dapat disesuaikan."
  },
  {
    id: "p-16",
    title: "Buku Novel Vintage",
    category: "hobby",
    price: 65000,
    condition: "fair",
    trustScore: 88,
    sellerId: "seller-1",
    size: "One Size",
    images: getMockProductImages("hobby", "Buku Novel Vintage", 3),
    description: "Buku novel klasik preloved edisi terbatas dengan halaman menguning estetik, sangat cocok untuk dibaca atau koleksi lemari."
  },
  {
    id: "p-17",
    title: "Sepatu Boots Kulit",
    category: "fashion",
    price: 680000,
    condition: "good",
    trustScore: 91,
    sellerId: "seller-1",
    size: "41",
    images: getMockProductImages("fashion", "Sepatu Boots Kulit", 3),
    description: "Sepatu boots bahan kulit asli preloved dengan outsole tebal, jahitan kuat, dan patina kulit yang estetik."
  },
  {
    id: "p-18",
    title: "Kabel Charger Type-C",
    category: "electronics",
    price: 45000,
    condition: "like-new",
    trustScore: 95,
    sellerId: "seller-1",
    size: "1.5 Meter",
    images: getMockProductImages("electronics", "Kabel Charger Type-C", 3),
    description: "Kabel charger fast charging Type-C preloved bersertifikat aman, berlapis nilon rajut tahan lama."
  }
];

const priceRanges = {
  "0-200": amount => amount <= 200000,
  "200-500": amount => amount > 200000 && amount <= 500000,
  "500-1000": amount => amount > 500000 && amount <= 1000000,
  "1000": amount => amount > 1000000
};

const trustBands = {
  trusted: { label: "Terpercaya", badge: "success", bar: "bg-success" },
  medium: { label: "Sedang", badge: "warning", bar: "bg-warning" },
  risky: { label: "Berisiko", badge: "danger", bar: "bg-danger" }
};

function formatCurrency(amount) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);
}

function getTrustBand(score) {
  if (score >= 75) return trustBands.trusted;
  if (score >= 45) return trustBands.medium;
  return trustBands.risky;
}

function evaluateSellerQuality(seller) {
  const ratingScore = (seller.rating / 5) * 30;
  const reviewScore = Math.min(seller.reviews, 300) / 300 * 20;
  const salesScore = Math.min(seller.totalSales, 500) / 500 * 15;
  const trustScore = seller.trustScore * 0.25;
  const responseRate = parseInt(seller.responseRate, 10) || 0;
  const responseRateScore = Math.min(responseRate, 100) / 100 * 5;
  const responseTimeScore = seller.responseTime.includes("jam") ? 5 : 3;

  let activityScore = 5;
  const activity = (seller.activity || "").toLowerCase();
  if (activity.includes("sering") || activity.includes("respons cepat") || activity.includes("stok baru") || activity.includes("aktif")) {
    activityScore = 10;
  } else if (activity.includes("jarang") || activity.includes("lambat") || activity.includes("tidak aktif")) {
    activityScore = 2;
  }

  const score = Math.min(100, Math.round(ratingScore + reviewScore + salesScore + trustScore + responseRateScore + responseTimeScore + activityScore));

  let label = "Perlu Waspada";
  let badge = "danger";
  if (score >= 80) {
    label = "Toko Sangat Terpercaya";
    badge = "success";
  } else if (score >= 60) {
    label = "Toko Terpercaya";
    badge = "success";
  } else if (score >= 45) {
    label = "Cukup Baik";
    badge = "warning";
  }

  const reasons = [
    `Rating rata-rata ${seller.rating} / 5.0`,
    `Ulasan ${seller.reviews} kali`,
    `Aktivitas toko: ${seller.activity}`,
    `Transaksi ${seller.totalSales} sukses`,
    `Respons ${seller.responseRate} dengan rata-rata ${seller.responseTime}`,
    `AI Trust Score ${seller.trustScore}`
  ];

  return { score, label, badge, reasons };
}

function getSellerById(id) {
  return sellers.find(seller => seller.id === id) || sellers[0];
}

function getProductById(id) {
  return products.find(product => product.id === id) || products[0];
}

function renderProductGrid(list, containerId = "productGrid", page = 1, pageSize = 15) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const paginationId = `${containerId}-pagination`;
  if (!list || !list.length) {
    container.innerHTML = "<div class='col-12'><div class='alert alert-secondary'>Tidak ada produk yang cocok dengan filter.</div></div>";
    const old = document.getElementById(paginationId);
    if (old) old.remove();
    return;
  }

  const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
  page = Math.min(Math.max(1, page || 1), totalPages);
  const start = (page - 1) * pageSize;
  const slice = list.slice(start, start + pageSize);

  const columnClass = 'col-6 col-sm-6 col-lg-4';
  container.innerHTML = slice.map(product => {
    const trust = getTrustBand(product.trustScore);
    const conditionLabel = product.condition === "like-new" ? "Hampir Baru" : product.condition === "good" ? "Bagus" : "Standar";
    return `
      <div class="${columnClass}">
        <div class="card product-card h-100 shadow-sm border-0 position-relative overflow-hidden">
          <div class="card-img-wrapper position-relative" style="height: 180px; overflow: hidden; background: linear-gradient(135deg, #eef2f6 0%, #e2e8f0 100%); display: flex; align-items: center; justify-content: center;">
            <img src="${product.images[0]}" class="card-img-top w-100 h-100" style="object-fit: cover;" alt="${product.title}" onerror="this.style.display='none'; this.nextElementSibling.classList.remove('d-none'); this.nextElementSibling.classList.add('d-flex');">
            <div class="image-fallback d-none flex-column align-items-center justify-content-center w-100 h-100 text-muted">
              <i class="bi bi-image fs-3 opacity-60"></i>
              <small class="mt-1 fw-semibold text-center px-2" style="font-size: 0.65rem; line-height: 1.2;">${product.title}</small>
            </div>
          </div>
          <div class="card-body d-flex flex-column">
            <span class="badge bg-info text-dark mb-3">${conditionLabel}</span>
            <h3 class="h6 fw-semibold">${product.title}</h3>
            <p class="text-primary fw-bold mb-3">${formatCurrency(product.price)}</p>
            <div class="mb-3">
              <small class="text-muted">AI Trust Score</small>
              <div class="progress" style="height: 10px;">
                <div class="progress-bar ${trust.bar}" role="progressbar" style="width: ${product.trustScore}%;" aria-valuenow="${product.trustScore}" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
            </div>
            <div class="mt-auto d-flex justify-content-between align-items-center">
              <span class="badge bg-${trust.badge} text-white">${trust.label}</span>
              <div class="d-flex gap-1 align-items-center">
                <button class="btn btn-sm btn-outline-danger btn-save-product position-relative" data-product-id="${product.id}" title="Simpan Produk" style="z-index: 2;">
                  <i class="bi bi-heart"></i>
                </button>
                <button class="btn btn-sm btn-outline-secondary btn-add-to-cart position-relative" data-product-id="${product.id}" title="Tambah ke Keranjang" style="z-index: 2;">
                  <i class="bi bi-cart-plus"></i>
                </button>
                <a class="btn btn-sm btn-outline-primary position-relative" href="${getPathPrefix()}detail.html?id=${product.id}" style="z-index: 2;">Detail</a>
              </div>
            </div>
          </div>
          <a href="${getPathPrefix()}detail.html?id=${product.id}" class="stretched-link"></a>
        </div>
      </div>
    `;
  }).join("");

  // Simpan state pagination
  window.__paginationStore = window.__paginationStore || {};
  window.__paginationStore[containerId] = { list, pageSize, totalPages, currentPage: page };

  // Render pagination
  let pagEl = document.getElementById(paginationId);
  if (!pagEl) {
    pagEl = document.createElement('div');
    pagEl.id = paginationId;
    pagEl.className = 'pagination-controls';
    container.insertAdjacentElement('afterend', pagEl);
  }

  pagEl.innerHTML = `
    <div class="d-flex justify-content-center align-items-center gap-3">
      <button class="btn btn-outline-secondary" data-container="${containerId}" data-page="${page - 1}" ${page <= 1 ? 'disabled' : ''}>‹ Prev</button>
      <div class="pagination-info">Halaman ${page} / ${totalPages} • ${list.length} item</div>
      <div class="d-flex align-items-center gap-2">
        <input type="number" min="1" max="${totalPages}" value="${page}" id="${paginationId}-input" style="width:72px;padding:.25rem .5rem;" />
        <button class="btn btn-outline-primary" data-goto="true" data-container="${containerId}" id="${paginationId}-goto">Go</button>
      </div>
      <button class="btn btn-outline-secondary" data-container="${containerId}" data-page="${page + 1}" ${page >= totalPages ? 'disabled' : ''}>Next ›</button>
    </div>
  `;
}

// Delegated click handler for pagination buttons (works across re-renders)
function attachPaginationDelegation() {
  if (window.__paginationDelegationAttached) return;
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-container][data-page]');
    if (!btn) return;
    const containerId = btn.getAttribute('data-container');
    const page = parseInt(btn.getAttribute('data-page'), 10);
    if (!window.__paginationStore || !window.__paginationStore[containerId]) return;
    const store = window.__paginationStore[containerId];
    const list = store.list || [];
    const pageSize = store.pageSize || 15;
    const totalPages = store.totalPages || Math.max(1, Math.ceil(list.length / pageSize));
    if (page < 1 || page > totalPages) return;
    // re-render the requested page
    renderProductGrid(list, containerId, page, pageSize);
  });
  window.__paginationDelegationAttached = true;
}

// handle Go button for jump-to-page
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-goto][data-container]');
  if (!btn) return;
  const containerId = btn.getAttribute('data-container');
  const paginationId = `${containerId}-pagination`;
  const input = document.getElementById(`${paginationId}-input`);
  if (!input) return;
  const page = parseInt(input.value, 10) || 1;
  const store = window.__paginationStore && window.__paginationStore[containerId];
  if (!store) return;
  const totalPages = store.totalPages || Math.max(1, Math.ceil((store.list || []).length / store.pageSize));
  const target = Math.min(Math.max(1, page), totalPages);
  renderProductGrid(store.list, containerId, target, store.pageSize);
});

function getSelectValue(ids) {
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el) return el.value;
  }
  return "all";
}

function applyFilters() {
  const category = getSelectValue(["filterCategory", "filterCategoryMobile"]);
  const price = getSelectValue(["filterPrice", "filterPriceMobile"]);
  const condition = getSelectValue(["filterCondition", "filterConditionMobile"]);
  const trustLevel = getSelectValue(["filterTrust", "filterTrustMobile"]);

  const filtered = products.filter(item => {
    const matchesCategory = category === "all" || item.category === category;
    const matchesPrice = price === "all" || priceRanges[price](item.price);
    const matchesCondition = condition === "all" || item.condition === condition;
    const band = getTrustBand(item.trustScore);
    const matchesTrust = trustLevel === "all" || (trustLevel === "trusted" && band === trustBands.trusted) || (trustLevel === "medium" && band === trustBands.medium) || (trustLevel === "risky" && band === trustBands.risky);
    return matchesCategory && matchesPrice && matchesCondition && matchesTrust;
  });

  renderProductGrid(filtered);
}

function setMainImage(url) {
  const mainImage = document.getElementById("detailMainImage");
  if (mainImage) mainImage.src = url;
}

function displaySellerCard(seller) {
  const sellerName = document.getElementById("sellerName");
  const sellerLabel = document.getElementById("sellerLabel");
  const sellerSales = document.getElementById("sellerSales");
  const sellerResponse = document.getElementById("sellerResponse");
  const sellerTrustBar = document.getElementById("sellerTrustBar");
  const sellerTrustBadge = document.getElementById("sellerTrustBadge");
  const sellerQualityBadge = document.getElementById("sellerQualityBadge");
  const sellerQualitySummary = document.getElementById("sellerQualitySummary");
  const trust = getTrustBand(seller.trustScore);
  const quality = evaluateSellerQuality(seller);

  if (sellerName) sellerName.textContent = seller.name;
  if (sellerLabel) sellerLabel.textContent = "Penjual Terpercaya";
  if (sellerSales) sellerSales.textContent = `Total Penjualan: ${seller.totalSales}`;
  if (sellerResponse) sellerResponse.textContent = `Respons: ${seller.responseRate}`;
  if (sellerTrustBar) {
    sellerTrustBar.className = `progress-bar ${trust.bar}`;
    sellerTrustBar.style.width = `${seller.trustScore}%`;
  }
  if (sellerTrustBadge) {
    sellerTrustBadge.className = `badge bg-${trust.badge} mt-2`;
    sellerTrustBadge.textContent = trust.label;
  }
  if (sellerQualityBadge) {
    sellerQualityBadge.className = `badge bg-${quality.badge} text-white mb-3`;
    sellerQualityBadge.textContent = quality.label;
  }
  if (sellerQualitySummary) {
    sellerQualitySummary.textContent = `Skor penilaian: ${quality.score}/100 berdasarkan rating, ulasan, aktivitas toko, transaksi, respons, dan AI Trust Score.`;
  }
}

function appendChatMessage(author, text) {
  const container = document.getElementById("aiChatMessages");
  if (!container) return;
  const messageEl = document.createElement("div");
  messageEl.className = `chat-message ${author}`;
  const label = author === "ai" ? "AI" : "Anda";
  messageEl.innerHTML = `
    <div class="chat-avatar">${label}</div>
    <div class="chat-bubble">${text.replace(/\n/g, "<br>")}</div>
  `;
  container.appendChild(messageEl);
  container.scrollTop = container.scrollHeight;
}

function getChatbotResponse(seller, product, userInput) {
  if (!seller) {
    return "Informasi penjual tidak tersedia untuk analisis keamanan.";
  }

  const quality = evaluateSellerQuality(seller);
  const question = (userInput || "").trim().toLowerCase();
  const sellerProducts = products.filter(p => p.sellerId === seller.id);
  const categories = [...new Set(sellerProducts.map(p => p.category))];
  const categoryText = categories.length ? categories.join(", ") : "beragam kategori";
  const sampleTitles = sellerProducts.slice(0, 5).map(p => p.title).join(", ");
  const productCount = sellerProducts.length;
  const allProductTitles = sellerProducts.map(p => `${p.title} (${p.category}, ${formatCurrency(p.price)})`).join("\n");
  const categoryLabels = categories.map(c => c.toLowerCase());
  const categoryQuery = categoryLabels.find(cat => question.includes(cat));
  const categoryProducts = categoryQuery ? sellerProducts.filter(p => p.category.toLowerCase() === categoryQuery) : [];
  const categoryProductList = categoryProducts.length
    ? categoryProducts.map(p => `- ${p.title} (${formatCurrency(p.price)}, AI ${p.trustScore})`).join("\n")
    : "";

  const greetingKeywords = ["halo", "hai", "hallo", "hey", "selamat", "pagi", "siang", "sore", "malam"];
  const isGreeting = greetingKeywords.some(term => question.includes(term));
  const listKeywords = ["apa saja", "menjual apa", "produk apa", "ada apa", "list", "daftar produk", "jual apa", "apa yang dijual", "semua produk", "lengkap"];
  const categoryRequestKeywords = ["kategori", "fashion", "electronics", "accessories", "hobby"];
  const infoKeywords = ["rating", "ulasan", "kepercayaan", "trust", "skor", "score", "aktivitas", "lokasi", "bergabung", "harga", "kondisi"];

  const safeTemplates = [
    `Berdasarkan data, toko ini aman. Rating tinggi, respons cepat, dan AI Trust Score yang kuat.`,
    `Toko ini menunjukkan performa baik. Keamanan dan reputasi penjual tampak positif.`,
    `Analisis menunjukkan risiko rendah. Penjual konsisten dengan rating dan aktivitas yang baik.`
  ];
  const cautionTemplates = [
    `Toko ini cukup aman, tetapi ada beberapa hal yang perlu diawasi. Periksa ulasan terbaru sebelum checkout.`,
    `Ada indikasi risiko kecil. Pastikan detail produk dan reputasi penjual sudah sesuai sebelum membeli.`,
    `Saya merekomendasikan hati-hati: cek review dan komunikasi dengan penjual terlebih dahulu.`
  ];
  const dangerTemplates = [
    `Peringatan: toko ini berisiko. Skor keamanan rendah dan beberapa indikator menunjukkan potensi masalah.`,
    `Hati-hati: toko ini memiliki performa kurang stabil. Disarankan cari alternatif lain.`,
    `Tidak direkomendasikan saat ini. Analisis menunjukkan adanya risiko penipuan.`
  ];

  const selectedMessage = quality.badge === "success"
    ? safeTemplates[Math.floor(Math.random() * safeTemplates.length)]
    : quality.badge === "warning"
      ? cautionTemplates[Math.floor(Math.random() * cautionTemplates.length)]
      : dangerTemplates[Math.floor(Math.random() * dangerTemplates.length)];

  const reasons = quality.reasons.join(" | ");

  if (isGreeting && !infoKeywords.some(term => question.includes(term)) && !listKeywords.some(term => question.includes(term))) {
    return `Halo! Saya Chatbot Keamanan Scamora. Saya bisa bantu beri info produk yang dijual, rating seller, aktivitas toko, dan apakah toko ini aman.`;
  }

  if (question.includes("kategori") && categoryQuery && !listKeywords.some(term => question.includes(term))) {
    return `Toko ini memiliki kategori ${categoryQuery}. Produk di kategori ini:\n${categoryProductList}`;
  }

  if (categoryQuery && listKeywords.some(term => question.includes(term))) {
    return `Toko ini memiliki ${categoryProducts.length} produk kategori ${categoryQuery}:\n${categoryProductList}`;
  }

  if (question.includes("semua produk") || question.includes("daftar lengkap") || (listKeywords.some(term => question.includes(term)) && question.includes("lengkap"))) {
    return `Toko ini punya ${productCount} produk dalam kategori ${categoryText}:\n${allProductTitles}`;
  }

  if (listKeywords.some(term => question.includes(term))) {
    return `Toko ini memiliki ${productCount} produk di kategori ${categoryText}. Contoh item: ${sampleTitles}. Rating seller ${seller.rating}/5 dengan ${seller.reviews} ulasan, AI Trust Score ${seller.trustScore}.`;
  }

  if (question.includes("harga") || question.includes("berapa")) {
    if (product) {
      return `Harga produk ini adalah ${formatCurrency(product.price)}. Seller rating ${seller.rating}/5 dengan ${seller.reviews} ulasan, dan AI Trust Score ${seller.trustScore}.`;
    }
    return `Harga produk tersedia di halaman detail. Toko ini juga punya rating ${seller.rating}/5 dan trust score ${seller.trustScore}.`;
  }

  if (question.includes("kondisi") || question.includes("bekas") || question.includes("like-new") || question.includes("bagus") || question.includes("standar")) {
    if (product) {
      const conditionLabel = product.condition === "like-new" ? "Hampir baru" : product.condition === "good" ? "Bagus" : "Standar";
      return `Produk ini dalam kondisi ${conditionLabel}. Toko biasanya menjual barang dengan kualitas yang konsisten dan aktivitas penjual cukup aktif.`;
    }
    return `Toko ini menawarkan barang dalam kondisi baik, termasuk kategori hampir baru dan bagus.`;
  }

  if (question.includes("penjual") || question.includes("seller") || question.includes("lokasi") || question.includes("bergabung")) {
    return `Penjual ${seller.name} berada di ${seller.location} dan bergabung sejak ${seller.joinDate}. Rating ${seller.rating}/5.0 dengan ${seller.reviews} ulasan, serta aktivitas toko: ${seller.activity}.`;
  }

  if (question.includes("aktivitas") || question.includes("aktif") || question.includes("sering") || question.includes("stok baru") || question.includes("update")) {
    return `Aktivitas toko: ${seller.activity}. Ini termasuk faktor penting dalam penilaian AI, bersama rating dan ulasan.`;
  }

  if (question.includes("ulasan") || question.includes("rating") || question.includes("penilaian") || question.includes("feedback")) {
    return `Rating seller ${seller.rating}/5 dengan ${seller.reviews} ulasan. AI Trust Score ${seller.trustScore}, skornya ${quality.score}/100.`;
  }

  if (question.includes("trust") || question.includes("kepercayaan") || question.includes("skor") || question.includes("score")) {
    return `AI Trust Score seller adalah ${seller.trustScore}. Skor kualitas keseluruhan: ${quality.score}/100, berdasar rating, ulasan, aktivitas, transaksi, dan respons.`;
  }

  if (question.includes("aman") || question.includes("keamanan") || question.includes("risiko") || question.includes("scam") || question.includes("penipuan") || question.includes("waspada")) {
    return `${selectedMessage} Skor keseluruhan: ${quality.score}/100. ${reasons ? `Alasan: ${reasons}` : ""}`;
  }

  return `Saya bisa membantu dengan informasi toko ini: produk yang dijual, rating seller, aktivitas toko, dan keamanan. Misalnya, coba tanya "jual apa saja" atau "rating seller".`;
}

function initDetailChat(seller, product) {
  const sendButton = document.getElementById("aiChatSend");
  const chatInput = document.getElementById("aiChatInput");
  const chatMessages = document.getElementById("aiChatMessages");
  if (!sendButton || !chatInput || !chatMessages) return;

  chatMessages.innerHTML = "";
  appendChatMessage("ai", "Halo! Saya Chatbot Keamanan Scamora. Tanyakan tentang produk, rating, aktivitas toko, atau keamanan. Saya akan menjawab dengan detail yang relevan.");
  setTimeout(() => {
    appendChatMessage("ai", getChatbotResponse(seller, product, "cek keamanan"));
  }, 400);

  function postChat() {
    const message = chatInput.value.trim();
    if (!message) return;
    appendChatMessage("user", message);
    chatInput.value = "";
    setTimeout(() => {
      appendChatMessage("ai", getChatbotResponse(seller, product, message));
    }, 500);
  }

  sendButton.addEventListener("click", postChat);
  chatInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      postChat();
    }
  });
}

function renderProductDetail(product) {
  const title = document.getElementById("detailTitle");
  const price = document.getElementById("detailPrice");
  const condition = document.getElementById("detailCondition");
  const trustLabel = document.getElementById("detailTrustLabel");
  const description = document.getElementById("detailDescription");
  const size = document.getElementById("detailSize");
  const trustBar = document.getElementById("detailTrustBar");
  const trustText = document.getElementById("detailTrustText");

  if (!product) {
    if (title) title.textContent = "Produk tidak ditemukan";
    if (price) price.textContent = "";
    if (condition) condition.textContent = "";
    if (trustLabel) {
      trustLabel.textContent = "Tidak tersedia";
      trustLabel.className = "badge bg-secondary text-white ms-2";
    }
    if (description) description.textContent = "Maaf, produk yang Anda cari tidak tersedia atau ID produk tidak valid.";
    return;
  }

  const band = getTrustBand(product.trustScore);
  const conditionText = product.condition === "like-new" ? "Hampir Baru" : product.condition === "good" ? "Bagus" : "Standar";

  if (title) title.textContent = product.title;
  if (price) price.textContent = formatCurrency(product.price);
  if (condition) condition.textContent = conditionText;
  if (trustLabel) {
    trustLabel.textContent = band.label;
    trustLabel.className = `badge bg-${band.badge} text-white ms-2`;
  }
  if (description) description.textContent = product.description;
  if (size) size.textContent = product.size;
  if (trustBar) {
    trustBar.className = `progress-bar ${band.bar}`;
    trustBar.style.width = `${product.trustScore}%`;
  }
  if (trustText) trustText.textContent = `Skor AI ${product.trustScore} • ${band.label}`;

  const carouselInner = document.getElementById("detailCarouselInner");
  if (carouselInner) {
    if (product.images && product.images.length) {
      carouselInner.innerHTML = product.images.map((src, index) => `
        <div class="carousel-item ${index === 0 ? 'active' : ''} h-100" style="min-height: 350px;">
          <div class="d-flex align-items-center justify-content-center h-100 bg-light p-3" style="min-height: 350px; position: relative;">
            <img src="${src}" class="img-fluid rounded-4" style="max-height: 320px; object-fit: contain; z-index: 2;" alt="${product.title} - Slide ${index + 1}" onerror="this.style.display='none'; this.nextElementSibling.classList.remove('d-none'); this.nextElementSibling.classList.add('d-flex');">
            <div class="image-fallback d-none flex-column align-items-center justify-content-center w-100 h-100 text-muted position-absolute inset-0" style="min-height: 320px; background: linear-gradient(135deg, #eef2f6 0%, #e2e8f0 100%);">
              <i class="bi bi-image fs-1 opacity-60"></i>
              <span class="small mt-2 fw-medium">Gambar Produk Tidak Tersedia</span>
            </div>
          </div>
        </div>
      `).join("");
    } else {
      carouselInner.innerHTML = `
        <div class="carousel-item active h-100">
          <div class="d-flex align-items-center justify-content-center h-100 bg-light p-3" style="min-height: 350px; position: relative;">
            <div class="image-fallback d-flex flex-column align-items-center justify-content-center w-100 h-100 text-muted position-absolute inset-0" style="min-height: 320px; background: linear-gradient(135deg, #eef2f6 0%, #e2e8f0 100%);">
              <i class="bi bi-image fs-1 opacity-60"></i>
              <span class="small mt-2 fw-medium">Gambar Produk Tidak Tersedia</span>
            </div>
          </div>
        </div>`;
    }
  }

  // Setup thumbnail indicators that sync with Carousel slide Index
  const thumbs = document.getElementById("detailThumbs");
  if (thumbs) {
    thumbs.innerHTML = product.images.map((src, index) => `
      <img src="${src}" alt="Thumbnail" class="rounded-3 border thumbnail-indicator ${index === 0 ? 'active' : ''}" style="width: 60px; height: 60px; object-fit: cover; cursor: pointer; transition: all 0.2s ease;" onclick="
        const carousel = bootstrap.Carousel.getOrCreateInstance(document.getElementById('detailCarousel'));
        carousel.to(${index});
        document.querySelectorAll('.thumbnail-indicator').forEach((el, idx) => el.classList.toggle('active', idx === ${index}));
      ">
    `).join("");

    // Listen to carousel slide event to keep thumbnails in sync when slide buttons are clicked
    const detailCarouselEl = document.getElementById('detailCarousel');
    if (detailCarouselEl) {
      detailCarouselEl.addEventListener('slide.bs.carousel', event => {
        document.querySelectorAll('.thumbnail-indicator').forEach((el, idx) => el.classList.toggle('active', idx === event.to));
      });
    }
  }
}

function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

function renderSellerProducts(sellerId) {
  const container = document.getElementById("sellerProducts");
  if (!container) return;
  const sellerItems = products.filter(product => product.sellerId === sellerId);
  // reuse product grid renderer with pagination (15 per page)
  renderProductGrid(sellerItems, 'sellerProducts', 1, 15);
}

function renderSellerProfile(seller) {
  if (!seller) return;
  const profileName = document.getElementById("sellerProfileName");
  const profileMeta = document.getElementById("sellerProfileMeta");
  const rating = document.getElementById("sellerRating");
  const history = document.getElementById("sellerHistory");
  const pricing = document.getElementById("sellerPricing");
  const activity = document.getElementById("sellerActivity");
  const gaugeValue = document.getElementById("gaugeValue");
  const gaugeBadge = document.getElementById("sellerGaugeBadge");
  const qualityBadge = document.getElementById("sellerQualityBadge");
  const qualitySummary = document.getElementById("sellerQualitySummary");
  const qualityList = document.getElementById("sellerQualityList");
  const trust = getTrustBand(seller.trustScore);
  const quality = evaluateSellerQuality(seller);

  if (profileName) profileName.textContent = seller.name;
  if (profileMeta) profileMeta.textContent = `${seller.location} • Bergabung ${seller.joinDate}`;
  if (rating) rating.textContent = `${seller.rating} / 5.0`;
  if (history) history.textContent = `${seller.totalSales} transaksi`;
  if (pricing) pricing.textContent = seller.pricingPattern;
  if (activity) activity.textContent = seller.activity;
  if (gaugeValue) gaugeValue.textContent = seller.trustScore;
  if (gaugeBadge) {
    gaugeBadge.className = `badge rounded-pill py-2 px-3 bg-${trust.badge} text-white`;
    gaugeBadge.textContent = trust.label;
  }
  if (qualityBadge) {
    qualityBadge.className = `badge rounded-pill py-2 px-3 bg-${quality.badge} text-white`;
    qualityBadge.textContent = quality.label;
  }
  if (qualitySummary) {
    qualitySummary.textContent = `Skor kualitas penjual: ${quality.score}/100 berdasarkan rating, ulasan, aktivitas toko, transaksi, respons, dan AI Trust Score.`;
  }
  if (qualityList) {
    qualityList.innerHTML = quality.reasons.map(reason => `<li>${reason}</li>`).join("");
  }
}

function renderSearchFilters() {
  const activeFilters = document.getElementById("activeFilters");
  if (!activeFilters) return;

  const text = document.getElementById("searchInput")?.value.trim();
  const category = getSelectValue(["searchCategory"]);
  const trust = getSelectValue(["searchTrust"]);
  const chips = [];

  if (text) chips.push(`<span class="filter-chip">Hasil untuk "${text}"</span>`);
  if (category && category !== "all") chips.push(`<span class="filter-chip">Kategori: ${category}</span>`);
  if (trust && trust !== "all") chips.push(`<span class="filter-chip">Trust: ${trust}</span>`);

  activeFilters.innerHTML = chips.join("") || "<div class='text-muted'>Tidak ada filter aktif.</div>";
}

function applySearch() {
  const query = document.getElementById("searchInput")?.value.trim().toLowerCase() || "";
  const category = getSelectValue(["searchCategory"]);
  const trustLevel = getSelectValue(["searchTrust"]);

  const filtered = products.filter(item => {
    const matchesText = !query || [item.title, item.category, item.description].some(value => value.toLowerCase().includes(query));
    const matchesCategory = category === "all" || item.category === category;
    const band = getTrustBand(item.trustScore);
    const matchesTrust = trustLevel === "all" || (trustLevel === "trusted" && band === trustBands.trusted) || (trustLevel === "medium" && band === trustBands.medium) || (trustLevel === "risky" && band === trustBands.risky);
    return matchesText && matchesCategory && matchesTrust;
  });

  renderProductGrid(filtered, "searchGrid");
  renderSearchFilters();
}

function clearSearch() {
  const searchInput = document.getElementById("searchInput");
  const searchCategory = document.getElementById("searchCategory");
  const searchTrust = document.getElementById("searchTrust");

  if (searchInput) searchInput.value = "";
  if (searchCategory) searchCategory.value = "all";
  if (searchTrust) searchTrust.value = "all";
  applySearch();
}

function initProductsPage() {
  renderProductGrid(products);

  const applyFilterBtn = document.getElementById("applyFilterBtn");
  const applyFilterMobileBtn = document.getElementById("applyFilterMobileBtn");
  const filterCanvasEl = document.getElementById("filterCanvas");
  const filterCanvas = filterCanvasEl ? new bootstrap.Offcanvas(filterCanvasEl) : null;

  if (applyFilterBtn) applyFilterBtn.addEventListener("click", applyFilters);
  if (applyFilterMobileBtn) applyFilterMobileBtn.addEventListener("click", () => {
    applyFilters();
    if (filterCanvas) filterCanvas.hide();
  });
}

function initSearchPage() {
  renderProductGrid(products, "searchGrid");
  renderSearchFilters();

  const applySearchBtn = document.getElementById("applySearchBtn");
  const clearFiltersBtn = document.getElementById("clearFilters");
  const searchInput = document.getElementById("searchInput");

  if (applySearchBtn) applySearchBtn.addEventListener("click", applySearch);
  if (clearFiltersBtn) clearFiltersBtn.addEventListener("click", clearSearch);
  if (searchInput) searchInput.addEventListener("keyup", event => {
    if (event.key === "Enter") applySearch();
  });
}

function initDetailPage() {
  const productId = getQueryParam("id");
  const product = productId ? getProductById(productId) : null;
  renderProductDetail(product);
  if (product) {
    const seller = getSellerById(product.sellerId);
    displaySellerCard(seller);
    initDetailChat(seller, product);

    const btnAddToCart = document.getElementById("btnAddToCart");
    const btnBuyNow = document.getElementById("btnBuyNow");
    const btnSaveDetail = document.getElementById("btnSaveDetail");
    
    if (btnSaveDetail) {
      btnSaveDetail.addEventListener("click", () => {
        addToSaved(product.id);
      });
    }
    if (btnAddToCart) {
      btnAddToCart.addEventListener("click", () => {
        addToCart(product.id);
      });
    }
    if (btnBuyNow) {
      btnBuyNow.addEventListener("click", () => {
        addToCart(product.id, false);
        const cartOffcanvasEl = document.getElementById('cartOffcanvas');
        if (cartOffcanvasEl) {
          const bsOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(cartOffcanvasEl);
          bsOffcanvas.show();
        }
      });
    }
  }
}

function initSellerPage() {
  const seller = sellers[0];
  renderSellerProfile(seller);
  renderSellerProducts(seller.id);
}

function initApp() {
  // Sync products data with localStorage so other pages like checkout.html are dynamically updated too
  localStorage.setItem("scamora_products", JSON.stringify(products));

  const bodyClass = document.body.className;
  if (bodyClass.includes("page-products")) {
    initProductsPage();
  } else if (bodyClass.includes("page-search")) {
    initSearchPage();
  } else if (bodyClass.includes("page-detail")) {
    initDetailPage();
  } else if (bodyClass.includes("page-seller")) {
    initSellerPage();
  }
}

function showPageLoader() {
  const loader = document.getElementById("pageLoader");
  if (!loader) return;
  // mark page as exiting to trigger CSS exit animation
  document.body.classList.add('exiting');
  loader.classList.remove("loaded");
  loader.classList.add("visible");
}

function hidePageLoader() {
  const loader = document.getElementById("pageLoader");
  if (!loader) return;
  loader.classList.add("loaded");
  setTimeout(() => {
    loader.remove();
    document.body.classList.remove("loading");
    // remove exiting state and add entering for smooth fade-in
    document.body.classList.remove('exiting');
    document.body.classList.add('entering');
    setTimeout(() => document.body.classList.remove('entering'), 350);
  }, 700);
}

function attachPageTransitions() {
  document.body.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (!link || !link.href) return;

    // Normalize pathnames: treat '/' and '/index.html' as identical
    const normalizePath = path => path.replace(/\/index\.html$/, '/');
    const linkPath = normalizePath(link.pathname);
    const currentPath = normalizePath(window.location.pathname);

    const sameOrigin = link.origin === window.location.origin;
    const isNavigation = sameOrigin && linkPath !== currentPath && !link.target && !link.hasAttribute("download");

    if (isNavigation) {
      showPageLoader();
    }
  });

  window.addEventListener("beforeunload", () => {
    showPageLoader();
  });
}

function attachHeaderScrollHandler() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const check = () => {
    if (window.scrollY > 16) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  check();
  window.addEventListener('scroll', check, { passive: true });
}

// --- SHOPPING CART SYSTEM ---

function getPathPrefix() {
  return window.location.pathname.includes('/pages/') ? '' : 'pages/';
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem('scamora_cart')) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem('scamora_cart', JSON.stringify(cart));
  } catch (e) {
    // ignore
  }
}

function showToast(message, type = 'success') {
  let toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toastContainer';
    toastContainer.className = 'position-fixed bottom-0 end-0 p-3';
    toastContainer.style.zIndex = '3000';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = `toast align-items-center text-white border-0 show mb-2 shadow`;
  toast.role = 'alert';
  toast.ariaLive = 'assertive';
  toast.ariaAtomic = 'true';
  toast.style.borderRadius = '16px';
  toast.style.backdropFilter = 'blur(12px)';
  toast.style.background = type === 'success' ? 'rgba(13, 110, 253, 0.95)' : 'rgba(220, 53, 69, 0.95)';

  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body d-flex align-items-center py-2 px-3">
        <i class="bi bi-${type === 'success' ? 'check-circle-fill' : 'exclamation-triangle-fill'} me-2 fs-5"></i>
        <span class="small fw-medium">${message}</span>
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>
  `;

  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.classList.remove('show');
    toast.classList.add('fade');
    setTimeout(() => toast.remove(), 500);
  }, 3000);
}

function updateCartBadge() {
  const badgeEl = document.getElementById('cartBadge');
  if (!badgeEl) return;
  const cart = getCart();
  const count = cart.length;

  if (count > 0) {
    badgeEl.textContent = count;
    badgeEl.classList.remove('d-none');
  } else {
    badgeEl.classList.add('d-none');
  }
}

function addToCart(productId, showCart = true) {
  const product = getProductById(productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => item.productId === productId);

  if (existing) {
    showToast('Item sudah ada di keranjang.', 'error');
  } else {
    cart.push({ productId, quantity: 1 });
    saveCart(cart);
    updateCartBadge();
    renderCart();
    showToast(`Berhasil menambahkan "${product.title}" ke keranjang.`, 'success');
  }

  if (showCart) {
    const cartOffcanvasEl = document.getElementById('cartOffcanvas');
    if (cartOffcanvasEl) {
      const bsOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(cartOffcanvasEl);
      bsOffcanvas.show();
    }
  }
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.productId !== productId);
  saveCart(cart);
  updateCartBadge();
  renderCart();
  showToast('Item telah dihapus dari keranjang.', 'success');
}

function renderCart() {
  const listEl = document.getElementById('cartItemsList');
  const subtotalEl = document.getElementById('cartSubtotal');
  const trustSummaryEl = document.getElementById('cartTrustSummary');
  if (!listEl || !subtotalEl || !trustSummaryEl) return;

  const cart = getCart();
  if (cart.length === 0) {
    const pPrefix = getPathPrefix();
    listEl.innerHTML = `
      <div class="text-center py-5">
        <div class="text-muted mb-3" style="font-size: 3rem;"><i class="bi bi-cart-x"></i></div>
        <p class="text-muted mb-4 small">Keranjang Anda masih kosong.</p>
        <a href="${pPrefix}products.html" class="btn btn-primary px-4 py-2 rounded-4 small" data-bs-dismiss="offcanvas">Mulai Belanja</a>
      </div>
    `;
    subtotalEl.textContent = formatCurrency(0);
    trustSummaryEl.className = 'd-none';
    return;
  }

  let subtotal = 0;
  let hasLowTrust = false;
  let lowTrustScore = 100;
  let itemsHtml = '';

  cart.forEach(item => {
    const product = getProductById(item.productId);
    if (!product) return;

    subtotal += product.price * item.quantity;
    const band = getTrustBand(product.trustScore);
    const seller = getSellerById(product.sellerId);

    if (product.trustScore < 75) {
      hasLowTrust = true;
      if (product.trustScore < lowTrustScore) {
        lowTrustScore = product.trustScore;
      }
    }

    itemsHtml += `
      <div class="cart-item-card d-flex gap-3 mb-3 p-3 rounded-4 bg-white border border-1 shadow-sm transition-all" style="position: relative;">
        <div class="position-relative bg-light rounded-3 overflow-hidden" style="width: 80px; height: 80px; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
          <img src="${product.images[0]}" alt="${product.title}" class="w-100 h-100" style="object-fit: cover;" onerror="this.style.display='none'; this.nextElementSibling.classList.remove('d-none'); this.nextElementSibling.classList.add('d-flex');">
          <div class="image-fallback d-none flex-column align-items-center justify-content-center w-100 h-100 text-muted" style="background: linear-gradient(135deg, #eef2f6 0%, #e2e8f0 100%);">
            <i class="bi bi-image fs-5 opacity-60"></i>
          </div>
        </div>
        <div class="flex-grow-1 d-flex flex-column justify-content-between min-w-0">
          <div>
            <h6 class="fw-semibold text-dark mb-1 text-truncate" style="font-size: 0.95rem;">${product.title}</h6>
            <div class="d-flex align-items-center gap-2 mb-1" style="font-size: 0.8rem;">
              <span class="text-muted text-truncate">Seller: <strong>${seller.name}</strong></span>
              <span class="badge bg-${band.badge}-subtle text-${band.badge} font-monospace" style="font-size: 0.75rem; padding: 2px 6px;">AI: ${product.trustScore}</span>
            </div>
            <div class="text-muted small" style="font-size: 0.8rem;">Ukuran: ${product.size}</div>
          </div>
          <div class="d-flex justify-content-between align-items-end mt-1">
            <span class="fw-bold text-primary" style="font-size: 0.95rem;">${formatCurrency(product.price)}</span>
            <button class="btn btn-link text-danger p-0 border-0 btn-remove-cart" data-product-id="${product.id}" title="Hapus" style="font-size: 1.1rem; line-height: 1; z-index: 2; position: relative;">
              <i class="bi bi-trash3"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  });

  listEl.innerHTML = itemsHtml;
  subtotalEl.textContent = formatCurrency(subtotal);

  trustSummaryEl.className = 'p-3 mx-3 my-2 rounded-4 border border-1';
  if (hasLowTrust) {
    trustSummaryEl.classList.add('border-warning', 'bg-warning-subtle');
    trustSummaryEl.classList.remove('border-success', 'bg-success-subtle');
    trustSummaryEl.innerHTML = `
      <div class="d-flex gap-2">
        <div class="text-warning fs-4"><i class="bi bi-exclamation-triangle-fill"></i></div>
        <div>
          <h6 class="fw-bold text-warning-emphasis mb-1" style="font-size: 0.85rem;">Analisis AI Scamora: Butuh Waspada</h6>
          <p class="text-warning-emphasis mb-0" style="font-size: 0.78rem; line-height: 1.4;">
            Terdapat item dengan AI Trust Score rendah (${lowTrustScore}). Disarankan berkomunikasi dengan penjual terlebih dahulu via Chat sebelum melakukan checkout.
          </p>
        </div>
      </div>
    `;
  } else {
    trustSummaryEl.classList.add('border-success', 'bg-success-subtle');
    trustSummaryEl.classList.remove('border-warning', 'bg-warning-subtle');
    trustSummaryEl.innerHTML = `
      <div class="d-flex gap-2">
        <div class="text-success fs-4"><i class="bi bi-shield-fill-check"></i></div>
        <div>
          <h6 class="fw-bold text-success-emphasis mb-1" style="font-size: 0.85rem;">Analisis AI Scamora: Sangat Aman</h6>
          <p class="text-success-emphasis mb-0" style="font-size: 0.78rem; line-height: 1.4;">
            Semua item di keranjang Anda berasal dari Penjual Terpercaya (Trusted Sellers). Transaksi dijamin aman oleh sistem Scamora.
          </p>
        </div>
      </div>
    `;
  }
}

function checkout() {
  const cart = getCart();
  if (cart.length === 0) {
    showToast('Keranjang Anda kosong.', 'error');
    return;
  }
  // Tutup keranjang lalu arahkan ke halaman pembayaran
  const cartOffcanvasEl = document.getElementById('cartOffcanvas');
  if (cartOffcanvasEl) {
    const bsOffcanvas = bootstrap.Offcanvas.getInstance(cartOffcanvasEl);
    if (bsOffcanvas) bsOffcanvas.hide();
  }
  // Redirect (path relatif tergantung halaman saat ini)
  const isInPages = window.location.pathname.includes('/pages/');
  const checkoutUrl = isInPages ? 'checkout.html' : 'pages/checkout.html';
  window.location.href = checkoutUrl;
}

function injectCartHtml() {
  if (document.getElementById('cartOffcanvas')) return;

  const div = document.createElement('div');
  div.innerHTML = `
    <!-- Shopping Cart Offcanvas -->
    <div class="offcanvas offcanvas-end border-0" tabindex="-1" id="cartOffcanvas" aria-labelledby="cartOffcanvasLabel" style="width: 450px; max-width: 100%; background: rgba(255, 255, 255, 0.85); backdrop-filter: blur(20px); box-shadow: -10px 0 30px rgba(15, 23, 42, 0.05); z-index: 1050;">
      <div class="offcanvas-header border-bottom py-3">
        <h5 class="offcanvas-title fw-bold text-dark d-flex align-items-center" id="cartOffcanvasLabel">
          <i class="bi bi-bag-check-fill text-primary me-2"></i>Keranjang Belanja
        </h5>
        <button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>
      <div class="offcanvas-body d-flex flex-column p-0">
        <!-- Cart Items -->
        <div id="cartItemsList" class="flex-grow-1 overflow-y-auto p-3"></div>
        
        <!-- AI Trust Analysis Alert Box -->
        <div id="cartTrustSummary" class="p-3 mx-3 my-2 rounded-4 border border-1"></div>
        
        <!-- Summary & Action -->
        <div class="p-3 border-top bg-white mt-auto">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="text-muted fw-semibold">Subtotal</span>
            <span id="cartSubtotal" class="h5 mb-0 fw-bold text-primary">Rp 0</span>
          </div>
          <button id="checkoutBtn" class="btn btn-primary w-100 py-3 rounded-4 fw-semibold shadow-sm transition-all">
            <i class="bi bi-credit-card-2-front-fill me-2"></i>Lanjut ke Pembayaran
          </button>
        </div>
      </div>
    </div>

    <!-- Checkout Success Modal -->
    <div class="modal fade" id="checkoutSuccessModal" tabindex="-1" aria-labelledby="checkoutSuccessModalLabel" aria-hidden="true" style="z-index: 1060;">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 rounded-5 shadow-lg overflow-hidden">
          <div class="modal-body text-center p-5 position-relative">
            <div class="modal-success-icon bg-success-subtle text-success mx-auto rounded-circle d-flex align-items-center justify-content-center mb-4" style="width: 80px; height: 80px; font-size: 2.5rem;">
              <i class="bi bi-shield-check-fill"></i>
            </div>
            <h4 class="fw-bold mb-2">Transaksi Aman & Berhasil!</h4>
            <p class="text-muted mb-4 small">AI Scamora telah memverifikasi pembayaran Anda dan mendeteksi bahwa dana Anda ditahan dengan aman di sistem rekening bersama kami.</p>
            
            <div class="p-3 bg-light rounded-4 text-start mb-4">
              <div class="d-flex justify-content-between mb-2">
                <span class="text-muted small">No. Transaksi</span>
                <span class="fw-semibold small" id="receiptTxId">#TX-12345678</span>
              </div>
              <div class="d-flex justify-content-between mb-2">
                <span class="text-muted small">Status Penjual</span>
                <span class="badge bg-success-subtle text-success small" id="receiptSellerStatus">Terverifikasi AI</span>
              </div>
              <div class="d-flex justify-content-between border-top pt-2">
                <span class="fw-semibold small">Total Pembayaran</span>
                <span class="fw-bold text-primary small" id="receiptTotal">Rp 0</span>
              </div>
            </div>
            
            <div class="d-grid gap-2">
              <button type="button" class="btn btn-primary py-2.5 rounded-4 fw-semibold" data-bs-dismiss="modal">Selesai</button>
              <a href="index.html" class="btn btn-outline-secondary py-2.5 rounded-4 fw-semibold" id="receiptHomeBtn">Kembali ke Beranda</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Saved Products Offcanvas -->
    <div class="offcanvas offcanvas-end border-0" tabindex="-1" id="savedOffcanvas" aria-labelledby="savedOffcanvasLabel" style="width: 450px; max-width: 100%; background: rgba(255, 255, 255, 0.85); backdrop-filter: blur(20px); box-shadow: -10px 0 30px rgba(15, 23, 42, 0.05); z-index: 1050;">
      <div class="offcanvas-header border-bottom py-3">
        <h5 class="offcanvas-title fw-bold text-dark d-flex align-items-center" id="savedOffcanvasLabel">
          <i class="bi bi-heart-fill text-danger me-2"></i>Produk Disimpan
        </h5>
        <button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>
      <div class="offcanvas-body d-flex flex-column p-0">
        <!-- Saved Items -->
        <div id="savedItemsList" class="flex-grow-1 overflow-y-auto p-3"></div>
      </div>
    </div>
  `;

  while (div.firstChild) {
    document.body.appendChild(div.firstChild);
  }
}

function initCart() {
  injectCartHtml();
  updateCartBadge();
  
  // Remove data-bs-toggle to prevent bootstrap data-api from double-toggling
  document.querySelectorAll('[data-bs-target="#cartOffcanvas"], [data-bs-target="#savedOffcanvas"]').forEach(btn => {
    btn.removeAttribute('data-bs-toggle');
  });

  const receiptHomeBtn = document.getElementById('receiptHomeBtn');
  if (receiptHomeBtn) {
    receiptHomeBtn.href = getPathPrefix() === 'pages/' ? 'index.html' : '../index.html';
  }

  const cartItemsList = document.getElementById('cartItemsList');
  if (cartItemsList) {
    cartItemsList.addEventListener('click', e => {
      const btn = e.target.closest('.btn-remove-cart');
      if (btn) {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.getAttribute('data-product-id');
        removeFromCart(id);
      }
    });
  }

  const checkoutBtn = document.getElementById('checkoutBtn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', checkout);
  }

  const cartOffcanvasEl = document.getElementById('cartOffcanvas');
  if (cartOffcanvasEl) {
    cartOffcanvasEl.addEventListener('show.bs.offcanvas', () => {
      renderCart();
    });
  }
  
  const savedOffcanvasEl = document.getElementById('savedOffcanvas');
  if (savedOffcanvasEl) {
    savedOffcanvasEl.addEventListener('show.bs.offcanvas', () => {
      renderSaved();
    });
  }

  // Saved items list delegation
  const savedItemsList = document.getElementById('savedItemsList');
  if (savedItemsList) {
    savedItemsList.addEventListener('click', e => {
      const btnRemove = e.target.closest('.btn-remove-saved');
      if (btnRemove) {
        e.preventDefault();
        e.stopPropagation();
        const id = btnRemove.getAttribute('data-product-id');
        removeFromSaved(id);
      }
      
      const btnBuy = e.target.closest('.btn-buy-direct');
      if (btnBuy) {
        e.preventDefault();
        e.stopPropagation();
        const id = btnBuy.getAttribute('data-product-id');
        buyDirectly(id);
      }
    });
  }

  // Quick add to cart & save delegation
  document.addEventListener('click', e => {
    const btnCart = e.target.closest('.btn-add-to-cart');
    if (btnCart) {
      e.preventDefault();
      e.stopPropagation();
      const productId = btnCart.getAttribute('data-product-id');
      addToCart(productId);
    }
    
    const btnSave = e.target.closest('.btn-save-product');
    if (btnSave) {
      e.preventDefault();
      e.stopPropagation();
      const productId = btnSave.getAttribute('data-product-id');
      addToSaved(productId);
    }
    
    // Explicit toggle for offcanvas to ensure cross-page compatibility
    const btnCartToggle = e.target.closest('[data-bs-target="#cartOffcanvas"]');
    if (btnCartToggle) {
      e.preventDefault();
      e.stopPropagation();
      const cartOffcanvasEl = document.getElementById('cartOffcanvas');
      if (cartOffcanvasEl) bootstrap.Offcanvas.getOrCreateInstance(cartOffcanvasEl).toggle();
    }
    
    const btnSavedToggle = e.target.closest('[data-bs-target="#savedOffcanvas"]');
    if (btnSavedToggle) {
      e.preventDefault();
      e.stopPropagation();
      const savedOffcanvasEl = document.getElementById('savedOffcanvas');
      if (savedOffcanvasEl) bootstrap.Offcanvas.getOrCreateInstance(savedOffcanvasEl).toggle();
    }
  });
  
  updateSavedBadge();
}

// --- SAVED PRODUCTS LOGIC ---
function getSaved() {
  try { return JSON.parse(localStorage.getItem('scamora_saved')) || []; }
  catch(e) { return []; }
}
function saveSaved(saved) {
  try { localStorage.setItem('scamora_saved', JSON.stringify(saved)); } catch(e){}
}
function updateSavedBadge() {
  const saved = getSaved();
  const badges = document.querySelectorAll('#savedBadge');
  badges.forEach(b => {
    if(saved.length > 0) {
      b.textContent = saved.length;
      b.classList.remove('d-none');
    } else {
      b.classList.add('d-none');
    }
  });
}
function addToSaved(productId) {
  let saved = getSaved();
  const existing = saved.find(item => item.productId === productId);
  if(!existing) {
    saved.push({ productId });
    saveSaved(saved);
    updateSavedBadge();
    renderSaved();
    const product = getProductById(productId);
    showToast(`Berhasil menyimpan "${product.title}".`, 'success');
  } else {
    showToast(`Produk sudah ada di daftar simpan.`, 'info');
  }
}
function removeFromSaved(productId) {
  let saved = getSaved();
  saved = saved.filter(item => item.productId !== productId);
  saveSaved(saved);
  updateSavedBadge();
  renderSaved();
  showToast('Item dihapus dari daftar simpan.', 'success');
}
function buyDirectly(productId) {
  localStorage.setItem('scamora_cart', JSON.stringify([{ productId, quantity: 1 }]));
  const savedOffcanvasEl = document.getElementById('savedOffcanvas');
  if (savedOffcanvasEl) {
    const bsOffcanvas = bootstrap.Offcanvas.getInstance(savedOffcanvasEl);
    if (bsOffcanvas) bsOffcanvas.hide();
  }
  const isInPages = window.location.pathname.includes('/pages/');
  window.location.href = isInPages ? 'checkout.html' : 'pages/checkout.html';
}
function renderSaved() {
  const listEl = document.getElementById('savedItemsList');
  if(!listEl) return;
  const saved = getSaved();
  if(saved.length === 0) {
    const pPrefix = getPathPrefix();
    listEl.innerHTML = `
      <div class="text-center py-5">
        <div class="text-muted mb-3" style="font-size: 3rem;"><i class="bi bi-heartbreak"></i></div>
        <p class="text-muted mb-4 small">Belum ada produk yang disimpan.</p>
        <a href="${pPrefix}products.html" class="btn btn-primary px-4 py-2 rounded-4 small" data-bs-dismiss="offcanvas">Cari Produk</a>
      </div>
    `;
    return;
  }
  let itemsHtml = '';
  saved.forEach(item => {
    const product = getProductById(item.productId);
    if(!product) return;
    itemsHtml += `
      <div class="card mb-3 border-0 shadow-sm rounded-4 overflow-hidden">
        <div class="row g-0">
          <div class="col-4 bg-light">
            <img src="${product.images[0]}" class="img-fluid w-100 h-100" style="object-fit: cover; min-height: 100px;" alt="${product.title}">
          </div>
          <div class="col-8">
            <div class="card-body p-3 position-relative d-flex flex-column h-100">
              <button class="btn-remove-saved position-absolute top-0 end-0 m-2 bg-white border-0 text-muted shadow-sm rounded-circle d-flex align-items-center justify-content-center" data-product-id="${product.id}" style="width: 24px; height: 24px; z-index: 5;" aria-label="Hapus">
                <i class="bi bi-x"></i>
              </button>
              <h6 class="card-title fw-semibold mb-1" style="font-size: 0.85rem; padding-right: 1.5rem;">${product.title}</h6>
              <p class="text-primary fw-bold mb-2" style="font-size: 0.9rem;">${formatCurrency(product.price)}</p>
              <button class="btn btn-sm btn-primary w-100 mt-auto rounded-pill btn-buy-direct" data-product-id="${product.id}">
                Beli Langsung
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  });
  listEl.innerHTML = itemsHtml;
}

window.addEventListener("DOMContentLoaded", () => {
  initApp();
  hidePageLoader();
  attachPageTransitions();
  attachHeaderScrollHandler();
  attachPaginationDelegation();
  initSmoothNavbar();
  initCart();
  initCheckoutPage();
});

function initSmoothNavbar() {
  const navCollapse = document.getElementById('navMenu');
  if (!navCollapse) return;

  navCollapse.addEventListener('show.bs.collapse', () => {
    navCollapse.classList.add('transitioning-in');
    navCollapse.classList.remove('transitioning-out');
  });

  navCollapse.addEventListener('shown.bs.collapse', () => {
    navCollapse.classList.remove('transitioning-in');
  });

  navCollapse.addEventListener('hide.bs.collapse', () => {
    navCollapse.classList.add('transitioning-out');
    navCollapse.classList.remove('transitioning-in');
  });

  navCollapse.addEventListener('hidden.bs.collapse', () => {
    navCollapse.classList.remove('transitioning-out');
  });
}