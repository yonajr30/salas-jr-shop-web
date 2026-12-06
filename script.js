/* =========================================================
   Salas JR Shop — Lógica de la web
   ========================================================= */

document.documentElement.classList.add("js");

/* ---------------------------------------------------------
   CONFIGURACIÓN — cambia aquí tu número de WhatsApp
   Formato: código de país + número, SIN "+", SIN espacios.
   Ejemplo Venezuela: 584141234567
   --------------------------------------------------------- */
const CONFIG = {
  whatsapp: "584265709091", // WhatsApp de Salas JR Shop (+58 426 570 9091)
  currency: "$",
  shopName: "Salas JR Shop",
};

/* Iconos de línea (dorados) para cada prenda */
const ICONS = {
  camisa: `<svg class="product-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 12 9 19l7 12 6-3v25h20V28l6 3 7-12-14-7-6 5-6-5Z"/><path d="M32 22v27"/></svg>`,
  franela: `<svg class="product-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 13 9 21l7 10 6-4v26h20V27l6 4 7-10-13-8-8 6-8-6Z"/><path d="M26 13q6 6 12 0"/></svg>`,
  jean: `<svg class="product-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10h22l-2 44h-8l-1-26-1 26h-8Z"/><path d="M21 17h22"/></svg>`,
  vestido: `<svg class="product-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M26 10h12l-2 12 12 32H16l12-32Z"/><path d="M26 10l6 6 6-6"/></svg>`,
  sudadera: `<svg class="product-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 14 9 21l6 12 5-3v24h24V30l5 3 6-12-13-7-10 7Z"/><path d="M24 14q8 8 16 0"/><path d="M27 35v7M37 35v7"/></svg>`,
  gorra: `<svg class="product-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 41q0-23 18-23t18 23"/><path d="M14 41h40l4 4v3H14Z"/><path d="M32 18v23"/></svg>`,
};

/* Catálogo (tomado de tu configuración real) */
const PRODUCTS = [
  {
    id: "camisa-casual",
    name: "Camisa casual",
    price: 15,
    category: "Camisas",
    description: "Algodón suave, tallas S a XL.",
    sizes: ["S", "M", "L", "XL"],
    icon: "camisa",
  },
  {
    id: "franela-basica",
    name: "Franela básica",
    price: 10,
    category: "Franelas",
    description: "Varios colores, tallas S a XL.",
    sizes: ["S", "M", "L", "XL"],
    icon: "franela",
  },
  {
    id: "jean-clasico",
    name: "Jean clásico",
    price: 25,
    category: "Jeans",
    description: "Corte clásico, tallas 28 a 38.",
    sizes: ["28", "30", "32", "34", "36", "38"],
    icon: "jean",
  },
  {
    id: "vestido-casual",
    name: "Vestido casual",
    price: 22,
    category: "Vestidos",
    description: "Fresco y versátil, tallas S, M y L.",
    sizes: ["S", "M", "L"],
    icon: "vestido",
  },
  {
    id: "sudadera",
    name: "Sudadera",
    price: 20,
    category: "Sudaderas",
    description: "Unisex, cómoda, tallas S a XL.",
    sizes: ["S", "M", "L", "XL"],
    icon: "sudadera",
  },
  {
    id: "gorra",
    name: "Gorra ajustable",
    price: 8,
    category: "Gorras",
    description: "Varios colores, talla única.",
    sizes: ["Única"],
    icon: "gorra",
  },
];

const grid = document.getElementById("productGrid");
const filtersEl = document.getElementById("filters");
const categories = ["Todos", ...new Set(PRODUCTS.map((p) => p.category))];

/* ---------- WhatsApp ---------- */
function waUrl(message) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
}

function openWhatsApp(message) {
  window.open(waUrl(message), "_blank", "noopener");
}

function orderMessage(product, size) {
  return `Hola ${CONFIG.shopName} 👋, quiero pedir:

*${product.name}*
Precio: ${CONFIG.currency}${product.price}
Talla: ${size || "a consultar"}

¿Está disponible?`;
}

/* ---------- Render de filtros ---------- */
function renderFilters() {
  filtersEl.innerHTML = categories
    .map(
      (cat, i) =>
        `<button class="filter${i === 0 ? " active" : ""}" data-cat="${cat}" role="tab">${cat}</button>`
    )
    .join("");
}

/* ---------- Render de productos ---------- */
function productCard(p) {
  return `<article class="product reveal" data-id="${p.id}">
    <div class="product-art">${ICONS[p.icon] || ""}</div>
    <div class="product-body">
      <div class="product-top">
        <span class="product-cat">${p.category}</span>
        <span class="product-price">${CONFIG.currency}${p.price}</span>
      </div>
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <div class="sizes">${p.sizes
        .map(
          (s, i) =>
            `<button class="size${i === 0 ? " active" : ""}" data-size="${s}">${s}</button>`
        )
        .join("")}</div>
      <button class="btn btn-gold product-order" data-order="${p.id}">Pedir por WhatsApp</button>
    </div>
  </article>`;
}

function renderProducts(category = "Todos") {
  const list =
    category === "Todos"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === category);
  grid.innerHTML = list.map(productCard).join("");
  observeReveals();
}

/* ---------- Eventos del catálogo ---------- */
filtersEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  filtersEl
    .querySelectorAll(".filter")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderProducts(btn.dataset.cat);
});

grid.addEventListener("click", (e) => {
  const sizeBtn = e.target.closest(".size");
  if (sizeBtn) {
    const card = sizeBtn.closest(".product");
    card.querySelectorAll(".size").forEach((b) => b.classList.remove("active"));
    sizeBtn.classList.add("active");
    return;
  }

  const orderBtn = e.target.closest(".product-order");
  if (orderBtn) {
    const product = PRODUCTS.find((p) => p.id === orderBtn.dataset.order);
    if (!product) return;
    const card = orderBtn.closest(".product");
    const size = card.querySelector(".size.active")?.dataset.size || "";
    openWhatsApp(orderMessage(product, size));
  }
});

/* ---------- Enlaces con data-wa ---------- */
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-wa]");
  if (!el) return;
  e.preventDefault();
  openWhatsApp(el.dataset.wa);
});

/* ---------- Menú móvil ---------- */
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach((a) => {
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* ---------- Navbar al hacer scroll ---------- */
function onScroll() {
  nav.classList.toggle("scrolled", window.scrollY > 20);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Animaciones de aparición ---------- */
let observer;
function observeReveals() {
  if (!("IntersectionObserver" in window)) {
    document
      .querySelectorAll(".reveal")
      .forEach((el) => el.classList.add("visible"));
    return;
  }

  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  }

  document
    .querySelectorAll(".reveal:not(.visible)")
    .forEach((el) => observer.observe(el));
}

/* ---------- Enlace activo según scroll ---------- */
const sections = [...document.querySelectorAll("section[id]")];
const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];

window.addEventListener(
  "scroll",
  () => {
    const y = window.scrollY + 130;
    let current = "";
    sections.forEach((s) => {
      if (y >= s.offsetTop) current = s.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
  },
  { passive: true }
);

/* ---------- Año del footer ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Inicio ---------- */
renderFilters();
renderProducts();
observeReveals();
