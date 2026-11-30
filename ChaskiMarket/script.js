const u = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=500&q=80`;
const localImg = file => `./${encodeURIComponent(file)}`;

const products = [
    /* ================= 7 CREMAS CORPORALES DE LAS IMÁGENES ================= */
    {
        id: 1,
        name: "Bath & Body Works A Thousand Wishes Granted Body Cream (226g)",
        category: "cremas",
        offer: true,
        badge: "Edición Especial",
        price: 145,
        oldPrice: 170,
        rating: 4.9,
        reviews: 128,
        desc: "Crema corporal de hidratación profunda (8 oz / 226 g) con aroma festivo y acabado suave.",
        img: localImg("WhatsApp Image 2026-11-29 at 18.57.08.jpeg")
    },
    {
        id: 2,
        name: "Bath & Body Works Into The Night Body Cream (226g)",
        category: "cremas",
        offer: true,
        badge: "Oferta",
        price: 140,
        oldPrice: 165,
        rating: 4.9,
        reviews: 164,
        desc: "Crema corporal con manteca de karité y ácido hialurónico para 48 horas de hidratación.",
        img: localImg("WhatsApp Image 2026-11-29 at 18.57.09 (1).jpeg")
    },
    {
        id: 3,
        name: "Bath & Body Works Japanese Cherry Blossom Body Cream (226g)",
        category: "cremas",
        offer: false,
        badge: "Clásico",
        price: 135,
        oldPrice: null,
        rating: 4.8,
        reviews: 192,
        desc: "Crema corporal hidratante con notas florales y fórmula con manteca de karité y ácido hialurónico.",
        img: localImg("WhatsApp Image 2026-11-29 at 18.57.09 (2).jpeg")
    },
    {
        id: 4,
        name: "Bath & Body Works A Thousand Wishes Body Cream (226g)",
        category: "cremas",
        offer: true,
        badge: "Temporada",
        price: 145,
        oldPrice: 175,
        rating: 4.9,
        reviews: 147,
        desc: "Crema corporal de hidratación intensa (226 g) ideal para piel seca en clima frío.",
        img: localImg("WhatsApp Image 2026-11-29 at 18.57.09 (3).jpeg")
    },
    {
        id: 5,
        name: "Bath & Body Works Everyday Luxuries Pink Obsessed Body Cream (226g)",
        category: "cremas",
        offer: false,
        badge: "Everyday Luxuries",
        price: 150,
        oldPrice: null,
        rating: 4.8,
        reviews: 95,
        desc: "Crema corporal de hidratación profunda con fragancia envolvente de la línea Pink Obsessed.",
        img: localImg("WhatsApp Image 2026-11-29 at 18.57.09.jpeg")
    },
    {
        id: 6,
        name: "Bath & Body Works Snowflakes & Cashmere Body Cream (226g)",
        category: "cremas",
        offer: true,
        badge: "Invierno",
        price: 145,
        oldPrice: 170,
        rating: 4.9,
        reviews: 136,
        desc: "Crema corporal con manteca de karité y ácido hialurónico, suave y reconfortante para el frío.",
        img: localImg("WhatsApp Image 2026-11-29 at 18.57.10 (1).jpeg")
    },
    {
        id: 7,
        name: "Bath & Body Works Champagne Toast Body Cream (226g)",
        category: "cremas",
        offer: true,
        badge: "Oferta",
        price: 140,
        oldPrice: 165,
        rating: 4.9,
        reviews: 210,
        desc: "Crema corporal con 48 horas de hidratación, manteca de karité y ácido hialurónico.",
        img: localImg("WhatsApp Image 2026-11-29 at 18.57.10.jpeg")
    },

    /* ================= 10 PRODUCTOS TECNOLÓGICOS ================= */
    {
        id: 8,
        name: "Sony WH-1000XM5 Inalámbricos ANC",
        category: "tecnologia",
        offer: true,
        badge: "Alta Gama",
        price: 2890,
        oldPrice: 3250,
        rating: 4.9,
        reviews: 184,
        desc: "Cancelación de ruido adaptativa y sonido nítido para viajes o estudio en La Paz.",
        img: "https://www.sony.com.bo/image/6145c1d32e6ac8e63a46c912dc33c5bb?fmt=png-alpha"
    },
    {
        id: 9,
        name: "Xiaomi Redmi Buds 8 Pro",
        category: "tecnologia",
        offer: true,
        badge: "Oferta",
        price: 690,
        oldPrice: 760,
        rating: 4.8,
        reviews: 156,
        desc: "Audífonos inalámbricos compactos con cancelación activa de ruido y estuche de carga rápida.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnOkQz6Vrw0rKs05nRO9JBQ1PI--k0dy_rK-hUEl4SGw&s=10"
    },
    {
        id: 10,
        name: "Apple AirPods Max Inalámbricos",
        category: "tecnologia",
        offer: false,
        badge: "Alta Gama",
        price: 3790,
        oldPrice: null,
        rating: 4.8,
        reviews: 129,
        desc: "Diadema de acabado metálico, audio espacial y almohadillas suaves.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRELq8PNU7eORYAQMupKDhdglv-a0jCetOvhK8SOHUeZg&s=10"
    },
    {
        id: 11,
        name: "Sennheiser Momentum 4 Wireless",
        category: "tecnologia",
        offer: false,
        badge: "Alta Gama",
        price: 2650,
        oldPrice: null,
        rating: 4.8,
        reviews: 98,
        desc: "Batería de larga duración y detalle acústico equilibrado.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS089A4dRjdKBMuzTL7Yz43hNI8qS2glLt06QgWTUtOCi6W43PRsJ6bppg&s=10"
    },
    {
        id: 12,
        name: "JBL Tune Buds Inalámbricos",
        category: "tecnologia",
        offer: true,
        badge: "Oferta",
        price: 695,
        oldPrice: 780,
        rating: 4.6,
        reviews: 134,
        desc: "Compactos, ligeros y listos para llevar en el bolsillo.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAgiPC3JOjfzBRuzSG0FzsVG6cnZrx4xUoyIS-owAlnzeyYFfU7zFs4AjQ&s=10"
    },
    {
        id: 13,
        name: "Overol para niño",
        category: "ropa",
        offer: true,
        badge: "para niño",
        price: 100,
        oldPrice: 140,
        rating: 4.7,
        reviews: 112,
        desc: "Ropa cómoda para niños de 4 a 6 años.",
        img:  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnzRCCu1ZxR-HHtf-pJkgJxJAsKw1jGXikSRo4XPStPw&s=10"
    },
        {
        id: 14,
        name: "Mouse Glorious Model O",
        category: "tecnologia",
        offer: true,
        badge: "Gaming",
        price: 620,
        oldPrice: 700,
        rating: 4.8,
        reviews: 190,
        desc: "Diseño ultraligero de respuesta rápida para gaming y oficina.",
        img: "https://i.redd.it/2qxldihhjm261.jpg"
    },
    {
        id: 15,
        name: "Mouse Bloody A60",
        category: "tecnologia",
        offer: false,
        badge: "Gaming",
        price: 1190,
        oldPrice: null,
        rating: 4.6,
        reviews: 143,
        desc: "Precisión constante y agarre cómodo para largas jornadas.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMsID8sddBmoGC_0BRCxHQzRSaYo2svKaM3n4haazMdg&s=10"
    },
    {
        id: 16,
        name: "Teclado Mecánico Redragon",
        category: "tecnologia",
        offer: true,
        badge: "Destacado",
        price: 390,
        oldPrice: 480,
        rating: 4.8,
        reviews: 221,
        desc: "Teclas mecánicas responsivas y estructura firme para escritorio.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKsMNE_LHI9iLiiHi_1RdOSNxvVEkqqHZTyljOX0ArlA&s=10"
    },
    {
        id: 17,
        name: "Refrigerador No Frost Doble Puerta",
        category: "tecnologia",
        offer: true,
        badge: "Oferta",
        price: 3890,
        oldPrice: 4290,
        rating: 4.8,
        reviews: 79,
        desc: "Conservación uniforme para alimentos frescos y congelados en casa.",
        img: u("photo-1584568694244-14fbdf83bd30")
    },

    /* ================= 3 REGALOS NAVIDEÑOS Y JUGUETES (TOTAL: 20 PRODUCTOS) ================= */
    {
        id: 18,
        name: "Tren Navideño Decorativo con Luces",
        category: "navidad",
        offer: true,
        badge: "Navidad",
        price: 195,
        oldPrice: 240,
        rating: 4.8,
        reviews: 124,
        desc: "Juguete y adorno festivo con luces para ambientar la casa o regalar en Navidad.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQirzcHq5GVt6pjHPMJ16RdnWR6jSMaQVRfVSoxWURBGA&s=10"
    },
    {
        id: 19,
        name: "Bloques de Construcción Villa Navideña",
        category: "navidad",
        offer: true,
        badge: "Juguetes",
        price: 185,
        oldPrice: 225,
        rating: 4.9,
        reviews: 96,
        desc: "Set de armado infantil para compartir en familia durante las fiestas.",
        img: "https://img-va.myshopline.com/image/store/1769407634491/2026-09-02-03-24-16-6_800x.jpg?w=800&h=800"
    },
    {
        id: 20,
        name: "Juego Didáctico de Madera Infantil",
        category: "navidad",
        offer: false,
        badge: "Regalo",
        price: 145,
        oldPrice: null,
        rating: 4.8,
        reviews: 71,
        desc: "Piezas resistentes para estimular el juego creativo de los más chicos.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPC7-lIsswvV7NtXWvbXmmH8_xzsn7udtoUAQzO2J3XA&s=10"
    },
    {
        id: 21,
        name: "Abrigo coreano ",
        category: "ropa",
        offer: false,
        badge: "Coreano",
        price: 400,
        oldPrice: null,
        rating: 4.8,
        reviews: 98,
        desc: "Destaca por sus cortes estructurados o oversize, caída limpia y alta retención térmica",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKhfBUTO3ZCQpTJTmpFgG0Xr9TqbJM4LRCAs_iyLcoZg&s=10"
    },
];

const FREE_SHIPPING = 300;
const TITLES = {
    todos: "Catálogo El Chaski Market",
    ofertas: "Ofertas disponibles",
    tecnologia: "Tecnología y Equipos",
    ropa: "Ropa y Abrigo",
    cremas: "Cuidado y Cremas Corporales",
    navidad: "Regalos Navideños y Juguetes",
    favoritos: "Tus favoritos guardados"
};

/* ---------- Utilidades ---------- */
const $ = id => document.getElementById(id);
const money = n => n.toFixed(2);
const findProduct = id => products.find(p => p.id === id);
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const store = {
    get(key, fallback) {
        try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
    },
    set(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* sin almacenamiento */ }
    }
};

/* ---------- Estado ---------- */
const savedCart = store.get("chaski-cart", []);
let cart = Array.isArray(savedCart) ? savedCart.filter(i => findProduct(i.id) && i.qty > 0) : [];
const savedFavs = store.get("chaski-favs", []);
const favs = new Set(Array.isArray(savedFavs) ? savedFavs.filter(findProduct) : []);
const defaultZone = { full: "La Paz - Zona Sur (Calacoto/Obrajes)", short: "Zona Sur" };
const savedZone = store.get("chaski-zone", defaultZone);
let zone = (savedZone && typeof savedZone.full === "string" && typeof savedZone.short === "string")
    ? savedZone
    : defaultZone;
const state = { cat: "todos", q: "", sort: "featured" };

/* ---------- Imágenes de respaldo ---------- */
function fallbackSrc(name) {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='500' height='500'><rect width='500' height='500' fill='#eef2ff'/><text x='50%' y='46%' text-anchor='middle' fill='#4338ca' font-family='Arial' font-size='26' font-weight='bold'>El Chaski Market</text><text x='50%' y='57%' text-anchor='middle' fill='#181824' font-family='Arial' font-size='16'>${esc(name)}</text></svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}
document.addEventListener("error", e => {
    const img = e.target;
    if (img.tagName === "IMG" && !img.dataset.fb) {
        img.dataset.fb = "1";
        img.src = fallbackSrc(img.alt || "");
    }
}, true);

/* ---------- Productos ---------- */
const renderStars = r => "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));

function cardHTML(p) {
    const disc = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    const on = favs.has(p.id);
    const tag = p.badge && p.badge !== "Oferta" ? `<span class="deal-badge">${esc(p.badge)}</span>` : "";
    return `
    <article class="p-card">
        ${disc ? `<span class="disc-badge">-${disc}%</span>` : ""}
        <button type="button" class="fav-btn${on ? " on" : ""}" data-act="fav" data-id="${p.id}" aria-pressed="${on}" aria-label="Guardar ${esc(p.name)} en favoritos">&#9829;</button>
        <div class="p-img-box" data-act="view" data-id="${p.id}">
            <img src="${p.img}" alt="${esc(p.name)}" loading="lazy" width="500" height="500">
            <span class="quick-view-pill">Vista rápida</span>
        </div>
        ${tag}
        <h3 class="p-title" data-act="view" data-id="${p.id}">${esc(p.name)}</h3>
        <div class="p-rating"><span class="stars">${renderStars(p.rating)}</span><span class="reviews-num">(${p.reviews})</span></div>
        <div class="p-price-row">
            <span class="p-price"><small>Bs.</small> ${money(p.price)}</span>
            ${p.oldPrice ? `<span class="p-old-price">Bs. ${money(p.oldPrice)}</span>` : ""}
        </div>
        <p class="p-sold">+${p.reviews * 3} vendidos</p>
        <button type="button" class="add-card-btn" data-act="add" data-id="${p.id}">Agregar al carrito</button>
    </article>`;
}

function renderProducts() {
    const list = products.filter(p => {
        const inCat = state.cat === "todos"
            || (state.cat === "ofertas" && p.offer)
            || (state.cat === "favoritos" && favs.has(p.id))
            || p.category === state.cat;
        const inSearch = !state.q || norm(p.name).includes(state.q) || norm(p.desc).includes(state.q);
        return inCat && inSearch;
    });
    if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating);

    $("results-count").textContent = `${list.length} producto${list.length === 1 ? "" : "s"}`;
    $("products-container").innerHTML = list.length
        ? list.map(cardHTML).join("")
        : `<div class="empty-state">No encontramos nada con esa búsqueda. Prueba con otra palabra o cambia de categoría.</div>`;
}

function renderDeals() {
    $("deals-row").innerHTML = products.filter(p => p.offer).map(cardHTML).join("");
}

function filterByCategory(cat, scroll = true) {
    state.cat = cat;
    const select = $("search-category");
    select.value = [...select.options].some(o => o.value === cat) ? cat : "todos";
    document.querySelectorAll(".nav-link[data-cat], .cat-tab[data-cat]").forEach(b => {
        b.classList.toggle("active", b.dataset.cat === cat);
    });
    $("catalog-title").textContent = TITLES[cat] || TITLES.todos;
    renderProducts();
    if (scroll) $("catalogo").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}

function resetFilters() {
    state.q = "";
    state.sort = "featured";
    $("search-input").value = "";
    $("sort-select").value = "featured";
    filterByCategory("todos");
}

/* ---------- Vista rápida y ventanas ---------- */
function openQuickView(id) {
    const p = findProduct(id);
    if (!p) return;
    $("modal-body").innerHTML = `
        <img src="${p.img}" alt="${esc(p.name)}" width="500" height="500">
        <div>
            ${p.badge ? `<span class="deal-badge">${esc(p.badge)}</span>` : ""}
            <h2>${esc(p.name)}</h2>
            <div class="p-rating"><span class="stars">${renderStars(p.rating)}</span><span class="reviews-num">${p.rating} (${p.reviews} reseñas)</span></div>
            <div class="p-price-row">
                <span class="p-price"><small>Bs.</small> ${money(p.price)}</span>
                ${p.oldPrice ? `<span class="p-old-price">Bs. ${money(p.oldPrice)}</span>` : ""}
            </div>
            <p class="modal-desc">${esc(p.desc)}</p>
            <button type="button" class="btn-solid full-w" data-act="add" data-id="${p.id}" data-close="1">Agregar al carrito</button>
        </div>`;
    $("product-modal").classList.remove("hidden");
}

function openCart() {
    $("cart-panel").classList.add("open");
    $("cart-overlay").classList.remove("hidden");
}

function closeAll() {
    ["product-modal", "zone-modal", "cart-overlay"].forEach(id => $(id).classList.add("hidden"));
    $("cart-panel").classList.remove("open");
}

function setZone(full, short, announce) {
    zone = { full, short };
    store.set("chaski-zone", zone);
    $("selected-zone").textContent = short;
    $("cart-zone-label").textContent = `Entrega: ${short}`;
    if (announce) { closeAll(); showToast(`Zona actualizada: ${short}`); }
}

/* ---------- Favoritos ---------- */
function toggleFav(id) {
    const wasFav = favs.has(id);
    wasFav ? favs.delete(id) : favs.add(id);
    store.set("chaski-favs", [...favs]);
    $("fav-count").textContent = favs.size;
    document.querySelectorAll(`.fav-btn[data-id="${id}"]`).forEach(b => {
        b.classList.toggle("on", !wasFav);
        b.setAttribute("aria-pressed", String(!wasFav));
    });
    if (state.cat === "favoritos") renderProducts();
    if (!wasFav) showToast("Guardado en favoritos");
}

/* ---------- Carrito ---------- */
function saveCart() { store.set("chaski-cart", cart); }

function addToCart(id) {
    const prod = findProduct(id);
    if (!prod) return;
    const item = cart.find(i => i.id === id);
    item ? item.qty++ : cart.push({ id, qty: 1 });
    saveCart();
    updateCart();
    const badge = $("cart-count");
    badge.classList.remove("bump");
    void badge.offsetWidth;
    badge.classList.add("bump");
    showToast(`Agregado: ${prod.name}`);
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCart();
}

function updateCart() {
    const rows = cart.map(i => {
        const prod = findProduct(i.id);
        return prod ? { ...prod, qty: i.qty } : null;
    }).filter(Boolean);
    const units = rows.reduce((a, r) => a + r.qty, 0);
    const total = rows.reduce((a, r) => a + r.price * r.qty, 0);

    $("cart-count").textContent = units;
    $("subtotal-items").textContent = units;
    $("cart-total").textContent = money(total);
    $("shipping-progress").style.width = Math.min((total / FREE_SHIPPING) * 100, 100) + "%";
    $("shipping-msg").innerHTML = total >= FREE_SHIPPING
        ? `<strong class="ok">Tu envío estándar es gratis</strong>`
        : `Agrega <strong>Bs. ${money(FREE_SHIPPING - total)}</strong> para envío estándar sin costo`;

    $("cart-items").innerHTML = rows.length
        ? rows.map(r => `
        <div class="cart-row">
            <img src="${r.img}" alt="${esc(r.name)}" loading="lazy" width="64" height="64">
            <div class="cart-row-info">
                <h4>${esc(r.name)}</h4>
                <div class="cart-row-price">Bs. ${money(r.price * r.qty)}</div>
                <div class="qty-box">
                    <button type="button" data-act="qty" data-id="${r.id}" data-d="-1" aria-label="Quitar uno">&minus;</button>
                    <span>${r.qty}</span>
                    <button type="button" data-act="qty" data-id="${r.id}" data-d="1" aria-label="Agregar uno">+</button>
                </div>
            </div>
        </div>`).join("")
        : `<p class="drawer-empty">Tu carrito está vacío.<br>Agrega algo del catálogo y lo llevamos a tu zona.</p>`;
}

function checkout() {
    if (!cart.length) { showToast("Agrega al menos un producto"); return; }
    const total = cart.reduce((a, i) => {
        const prod = findProduct(i.id);
        return prod ? a + prod.price * i.qty : a;
    }, 0);
    cart = [];
    saveCart();
    updateCart();
    closeAll();
    showToast(`¡Gracias por tu pedido! Lo llevamos a ${zone.short}. Total: Bs. ${money(total)}`, 4200);
}

/* ---------- Aviso ---------- */
let toastTimer;
function showToast(message, ms = 2200) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), ms);
}

/* ---------- Carrusel ---------- */
const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".dots button")];
let slideIdx = 0;
let slideTimer;

function showSlide(i) {
    slideIdx = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle("active", n === slideIdx));
    dots.forEach((d, n) => d.classList.toggle("active", n === slideIdx));
}
function playSlides() {
    clearInterval(slideTimer);
    if (!reduceMotion) slideTimer = setInterval(() => showSlide(slideIdx + 1), 7000);
}
const carousel = $("carousel");
["mouseenter", "focusin"].forEach(ev => carousel.addEventListener(ev, () => clearInterval(slideTimer)));
["mouseleave", "focusout"].forEach(ev => carousel.addEventListener(ev, playSlides));

/* ---------- Cuenta regresiva ---------- */
function tickDeal() {
    const now = new Date();
    const end = new Date(now);
    end.setHours(23, 59, 59, 999);
    const left = Math.max(0, Math.floor((end - now) / 1000));
    const pad = v => String(v).padStart(2, "0");
    $("deal-h").textContent = pad(Math.floor(left / 3600));
    $("deal-m").textContent = pad(Math.floor((left % 3600) / 60));
    $("deal-s").textContent = pad(left % 60);
}

/* ---------- Eventos ---------- */
document.addEventListener("click", e => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const id = Number(el.dataset.id);

    switch (el.dataset.act) {
        case "add": addToCart(id); if (el.dataset.close) closeAll(); break;
        case "view": openQuickView(id); break;
        case "fav": toggleFav(id); break;
        case "qty": changeQty(id, Number(el.dataset.d)); break;
        case "cat": filterByCategory(el.dataset.cat); break;
        case "reset": e.preventDefault(); resetFilters(); break;
        case "open-zone": $("zone-modal").classList.remove("hidden"); break;
        case "zone": setZone(el.dataset.zone, el.dataset.short, true); break;
        case "open-cart": openCart(); break;
        case "close-all": closeAll(); break;
        case "backdrop": if (e.target === el) closeAll(); break;
        case "checkout": checkout(); break;
        case "show-favs":
            if (!favs.size) {
                showToast("Aún no guardaste favoritos");
            } else {
                filterByCategory("favoritos");
            }
            break;
        case "slide":
            showSlide(el.dataset.i !== undefined ? Number(el.dataset.i) : slideIdx + Number(el.dataset.d));
            playSlides();
            break;
    }
});

document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });

$("search-category").addEventListener("change", e => filterByCategory(e.target.value, false));
$("search-input").addEventListener("input", e => { state.q = norm(e.target.value.trim()); renderProducts(); });
$("search-input").addEventListener("keydown", e => {
    if (e.key === "Enter") $("catalogo").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
});
$("search-btn").addEventListener("click", () => $("catalogo").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }));
$("sort-select").addEventListener("change", e => { state.sort = e.target.value; renderProducts(); });
$("news-form").addEventListener("submit", e => {
    e.preventDefault();
    showToast("Listo, te avisaremos de las próximas ofertas");
    e.target.reset();
});

/* ---------- Inicio ---------- */
setZone(zone.full, zone.short, false);
$("fav-count").textContent = favs.size;
renderProducts();
renderDeals();
updateCart();
tickDeal();
setInterval(tickDeal, 1000);
playSlides();