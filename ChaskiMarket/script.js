const u = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=500&q=80`;

const products = [
    /* ================= 20 PRODUCTOS: TECNOLOGÍA Y EQUIPOS ================= */
    { id: 1, name: "Sony WH-1000XM5 Inalámbricos ANC", category: "tecnologia", offer: true, badge: "Alta Gama", price: 2890, oldPrice: 3250, rating: 4.9, reviews: 184, desc: "Cancelación de ruido adaptativa y sonido nítido para viajes o estudio en La Paz.", img: u("photo-1618366712010-f4ae9c647dcb") },
    { id: 2, name: "Bose QuietComfort Inalámbricos", category: "tecnologia", offer: true, badge: "Oferta", price: 2180, oldPrice: 2490, rating: 4.8, reviews: 156, desc: "Comodidad prolongada y cancelación activa para trabajar o descansar sin distracciones.", img: u("photo-1505740420928-5e560c06d30e") },
    { id: 3, name: "Apple AirPods Max Inalámbricos", category: "tecnologia", offer: false, badge: "Alta Gama", price: 3790, oldPrice: null, rating: 4.8, reviews: 129, desc: "Diadema de acabado metálico, audio espacial y almohadillas suaves.", img: u("photo-1546435770-a3e426bf472b") },
    { id: 4, name: "Sennheiser Momentum 4 Wireless", category: "tecnologia", offer: false, badge: "Alta Gama", price: 2650, oldPrice: null, rating: 4.8, reviews: 98, desc: "Batería de larga duración y detalle acústico equilibrado.", img: u("photo-1583394838336-acd977736f90") },
    { id: 5, name: "Bowers & Wilkins Px7 S2e", category: "tecnologia", offer: true, badge: "Alta Gama", price: 2740, oldPrice: 2990, rating: 4.7, reviews: 74, desc: "Sonido claro con diseño elegante para escuchar música en casa o en ruta.", img: u("photo-1484704849700-f032a568e944") },
    { id: 6, name: "Bang & Olufsen Beoplay HX", category: "tecnologia", offer: false, badge: "Alta Gama", price: 3450, oldPrice: null, rating: 4.8, reviews: 61, desc: "Construcción cuidada y cancelación de ruido para trayectos diarios.", img: u("photo-1599669454699-248893623440") },
    { id: 7, name: "Master & Dynamic MW75", category: "tecnologia", offer: false, badge: "Alta Gama", price: 3890, oldPrice: null, rating: 4.7, reviews: 52, desc: "Materiales resistentes y audio de alta fidelidad.", img: u("photo-1613040809024-b4ef7ba99bc3") },
    { id: 8, name: "Technics EAH-A800 Inalámbricos", category: "tecnologia", offer: true, badge: "Alta Gama", price: 2390, oldPrice: 2680, rating: 4.7, reviews: 68, desc: "Voces claras en llamadas y sonido balanceado para uso continuo.", img: u("photo-1545127398-14699f92334b") },
    { id: 9, name: "Sonos Ace Inalámbricos ANC", category: "tecnologia", offer: false, badge: "Alta Gama", price: 2980, oldPrice: null, rating: 4.7, reviews: 83, desc: "Aislamiento acústico y ajuste cómodo para sesiones largas.", img: u("photo-1511671782779-c97d3d27a1d4") },
    { id: 10, name: "Shure AONIC 50 Gen 2 Wireless", category: "tecnologia", offer: true, badge: "Alta Gama", price: 2560, oldPrice: 2820, rating: 4.8, reviews: 47, desc: "Calidad de sonido detallada y batería confiable.", img: u("photo-1618366712010-f4ae9c647dcb") },
    { id: 11, name: "Anker Soundcore Space One", category: "tecnologia", offer: true, badge: "Gama Media", price: 520, oldPrice: 695, rating: 4.7, reviews: 162, desc: "Cancelación de ruido práctica y buen desempeño diario.", img: u("photo-1505740420928-5e560c06d30e") },
    { id: 12, name: "JBL Tune Buds Inalámbricos", category: "tecnologia", offer: true, badge: "Oferta", price: 695, oldPrice: 780, rating: 4.6, reviews: 134, desc: "Compactos, ligeros y listos para llevar en el bolsillo.", img: u("photo-1590658268037-6bf12165a8df") },
    { id: 13, name: "Anker Soundcore AeroFit 2", category: "tecnologia", offer: true, badge: "Gama Media", price: 485, oldPrice: 620, rating: 4.7, reviews: 112, desc: "Ajuste cómodo para caminar o entrenar sin perder atención.", img: u("photo-1606220588913-b3aacb4d2f46") },
    { id: 14, name: "JBL Live Flex 3 TWS", category: "tecnologia", offer: false, badge: "Gama Media", price: 1120, oldPrice: null, rating: 4.6, reviews: 88, desc: "Sonido dinámico y estuche práctico para el día a día.", img: u("photo-1590658268037-6bf12165a8df") },
    { id: 15, name: "Anker Soundcore Q20i ANC", category: "tecnologia", offer: true, badge: "Gama Media", price: 440, oldPrice: 530, rating: 4.7, reviews: 205, desc: "Buen aislamiento y graves firmes a precio accesible.", img: u("photo-1546435770-a3e426bf472b") },
    { id: 16, name: "Mouse Glorious Model O", category: "tecnologia", offer: true, badge: "Gaming", price: 420, oldPrice: 490, rating: 4.8, reviews: 190, desc: "Diseño ultraligero de respuesta rápida para gaming y oficina.", img: u("photo-1527864550417-7fd91fc51a46") },
    { id: 17, name: "Mouse Bloody A60", category: "tecnologia", offer: false, badge: "Gaming", price: 245, oldPrice: null, rating: 4.6, reviews: 143, desc: "Precisión constante y agarre cómodo para largas jornadas.", img: u("photo-1615663245857-ac93bb7c39e7") },
    { id: 18, name: "Teclado Mecánico Redragon", category: "tecnologia", offer: true, badge: "Destacado", price: 350, oldPrice: 420, rating: 4.8, reviews: 221, desc: "Teclas mecánicas responsivas y estructura firme para escritorio.", img: u("photo-1587829741301-dc798b83add3") },
    { id: 19, name: "Lavadora Automática para Hogar", category: "tecnologia", offer: false, badge: "Hogar Tech", price: 3450, oldPrice: null, rating: 4.7, reviews: 67, desc: "Capacidad familiar y programas prácticos para el lavado semanal.", img: u("photo-1626806787461-102c1bfaaea1") },
    { id: 20, name: "Refrigerador No Frost Doble Puerta", category: "tecnologia", offer: true, badge: "Oferta", price: 3890, oldPrice: 4290, rating: 4.8, reviews: 79, desc: "Conservación uniforme para alimentos frescos y congelados en casa.", img: u("photo-1584568694244-14fbdf83bd30") },

    /* ================= 20 PRODUCTOS: PONCHOS, TEJIDOS BOLIVIANOS Y ABRIGO ================= */
    { id: 21, name: "Poncho Boliviano Tejido Multicolor", category: "ropa", offer: true, badge: "Hecho en Bolivia", price: 185, oldPrice: 220, rating: 4.9, reviews: 148, desc: "Poncho con franjas de colores vivos e inspiración textil andina.", img: u("photo-1544441893-675973e31985") },
    { id: 22, name: "Casaca Abrigo Azul con Guarda Étnica", category: "ropa", offer: true, badge: "Frío Andino", price: 295, oldPrice: 340, rating: 4.9, reviews: 138, desc: "Abrigo azul marino de textura cálida para el frío de altura.", img: u("photo-1591047139829-d91aecb6caea") },
    { id: 23, name: "Poncho / Ruana Rojo Diseño Andino", category: "ropa", offer: true, badge: "Oferta", price: 240, oldPrice: 285, rating: 4.8, reviews: 115, desc: "Poncho envolvente en tonos cálidos para tardes frescas en Bolivia.", img: u("photo-1576566588028-4147f3842f27") },
    { id: 24, name: "Chompa de Alpaca Tejida a Mano", category: "ropa", offer: false, badge: "Clásico", price: 260, oldPrice: null, rating: 4.8, reviews: 94, desc: "Suave y abrigadora, pensada para las mañanas de La Paz y El Alto.", img: u("photo-1434389677669-e08b4cac3105") },
    { id: 25, name: "Poncho Artesanal a Rayas de Lana", category: "ropa", offer: false, badge: "Destacado", price: 165, oldPrice: null, rating: 4.7, reviews: 102, desc: "Tejido tradicional a rayas para combinar con jeans o faldas.", img: u("photo-1556821840-3a63f95609a7") },
    { id: 26, name: "Ruana Tejida Geométrica de Invierno", category: "ropa", offer: true, badge: "Temporada", price: 230, oldPrice: 270, rating: 4.8, reviews: 81, desc: "Caída fluida y abrigo ligero para llevar sobre prendas básicas.", img: u("photo-1520903920243-00d872a2d1c9") },
    { id: 27, name: "Casaca Térmica con Detalle Andino", category: "ropa", offer: true, badge: "Oferta", price: 280, oldPrice: 325, rating: 4.7, reviews: 124, desc: "Textura abrigada con cierre frontal ideal para clima de montaña.", img: u("photo-1551028719-00167b16eac5") },
    { id: 28, name: "Prenda Tejida Boliviana Colorida", category: "ropa", offer: false, badge: "Adultos", price: 140, oldPrice: null, rating: 4.7, reviews: 76, desc: "Franjas de colores vivos con confección cómoda para uso diario.", img: u("photo-1521572163474-6864f9cf17ab") },
    { id: 29, name: "Capa / Poncho Rojo Estampado", category: "ropa", offer: false, badge: "Destacado", price: 225, oldPrice: null, rating: 4.8, reviews: 88, desc: "Estilo de poncho tradicional reinterpretado para uso urbano.", img: u("photo-1583743814966-8936f5b7be1a") },
    { id: 30, name: "Chompa Abrigada de Lana Adulto", category: "ropa", offer: false, badge: "Adultos", price: 195, oldPrice: null, rating: 4.7, reviews: 66, desc: "Ideal para protegerse del frío en tardes de altura en Bolivia.", img: u("photo-1576566588028-4147f3842f27") },
    { id: 31, name: "Ponchito Infantil con Guarda Étnica", category: "ropa", offer: true, badge: "Niños", price: 165, oldPrice: 195, rating: 4.8, reviews: 78, desc: "Poncho infantil suave y abrigador con diseño inspirador andino.", img: u("photo-1519238263530-99bdd11df2ea") },
    { id: 32, name: "Blusa Rayada Infantil Colorida", category: "ropa", offer: true, badge: "Oferta", price: 115, oldPrice: 140, rating: 4.8, reviews: 64, desc: "Alegre y cómoda para fiestas escolares y salidas familiares.", img: u("photo-1518831959646-742c3a14ebf7") },
    { id: 33, name: "Poncho Infantil Tejido de Lana", category: "ropa", offer: false, badge: "Niños", price: 130, oldPrice: null, rating: 4.7, reviews: 53, desc: "Poncho práctico de poner y abrigador para los más pequeños.", img: u("photo-1622290291468-a28f7a7dc6a8") },
    { id: 34, name: "Chompa Tejida Infantil de Abrigo", category: "ropa", offer: false, badge: "Niños", price: 120, oldPrice: null, rating: 4.7, reviews: 49, desc: "Textura suave pensada para acompañar el juego diario.", img: u("photo-1503944583581-979c35290d2a") },
    { id: 35, name: "Polerón Abrigado Niño/Niña", category: "ropa", offer: true, badge: "Niños", price: 145, oldPrice: 175, rating: 4.8, reviews: 87, desc: "Confección resistente y cálida para días fríos.", img: u("photo-1556821840-3a63f95609a7") },
    { id: 36, name: "Abrigo Suave con Capucha para Bebé", category: "ropa", offer: true, badge: "Bebé", price: 125, oldPrice: 150, rating: 4.9, reviews: 95, desc: "Diseño cálido y cómodo para pasear al bebé en días frescos.", img: u("photo-1555252333-9f8e92e65df9") },
    { id: 37, name: "Prenda Tejida a Rayas para Bebé", category: "ropa", offer: false, badge: "Bebé", price: 95, oldPrice: null, rating: 4.8, reviews: 112, desc: "Colores suaves y alegres con tela agradable al tacto.", img: u("photo-1522771930-78848d9293e8") },
    { id: 38, name: "Poncho Abrigo Tejido para Bebé", category: "ropa", offer: true, badge: "Oferta", price: 110, oldPrice: 135, rating: 4.9, reviews: 81, desc: "Poncho suave ideal para mantener abrigado al bebé en paseos.", img: u("photo-1515488042361-ee00e0ddd4e4") },
    { id: 39, name: "Conjunto Abrigado Tejido Bebé", category: "ropa", offer: false, badge: "Bebé", price: 105, oldPrice: null, rating: 4.8, reviews: 69, desc: "Cómodo y cálido para el uso cotidiano del bebé.", img: u("photo-1519689680058-324335c77eba") },
    { id: 40, name: "Chompa Ligera de Algodón Bebé", category: "ropa", offer: false, badge: "Bebé", price: 90, oldPrice: null, rating: 4.8, reviews: 57, desc: "Suave y respirable para acompañar el descanso y el juego.", img: u("photo-1503454537195-1dcabb73ffb9") },

    /* ================= 10 PRODUCTOS: SABORES DE BOLIVIA Y NAVIDAD ================= */
    { id: 41, name: "Café de los Yungas Tostado (500g)", category: "hogar", offer: true, badge: "Selección Local", price: 65, oldPrice: 78, rating: 4.9, reviews: 215, desc: "Grano aromático de altura de los Yungas, ideal para empezar el día.", img: u("photo-1559056199-641a0ac8b55e") },
    { id: 42, name: "Quinua Real Boliviana Lavada (1kg)", category: "hogar", offer: true, badge: "Altiplano", price: 38, oldPrice: 45, rating: 4.9, reviews: 174, desc: "Grano nutritivo del altiplano boliviano listo para sopas, guisos o ensaladas.", img: u("photo-1586201375761-83865001e31c") },
    { id: 43, name: "Chocolate Artesanal de Cacao del Beni", category: "hogar", offer: true, badge: "Oferta", price: 55, oldPrice: 68, rating: 4.8, reviews: 132, desc: "Tableta de cacao amazónico con sabor intenso y notas naturales.", img: u("photo-1511381939415-e44015466834") },
    { id: 44, name: "Miel Pura de Monte Boliviana (500g)", category: "hogar", offer: false, badge: "Natural", price: 70, oldPrice: null, rating: 4.8, reviews: 96, desc: "Miel natural para endulzar infusiones, tostados o desayunos.", img: u("photo-1587049352846-4a222e784d38") },
    { id: 45, name: "Infusiones Andinas: Coca, Muña y Mate", category: "hogar", offer: false, badge: "Tradición", price: 32, oldPrice: null, rating: 4.8, reviews: 118, desc: "Surtido de mates tradicionales para acompañar después de las comidas.", img: u("photo-1544787219-7f47ccb76574") },
    { id: 46, name: "Tren Navideño Decorativo con Luces", category: "hogar", offer: true, badge: "Navidad", price: 195, oldPrice: 240, rating: 4.8, reviews: 124, desc: "Adorno y juego festivo para ambientar la casa en Navidad.", img: u("photo-1512909006721-3d6018887383") },
    { id: 47, name: "Peluche Navideño para Regalo", category: "hogar", offer: true, badge: "Navidad", price: 120, oldPrice: 150, rating: 4.8, reviews: 108, desc: "Detalle suave y festivo para sorprender en estas fiestas.", img: u("photo-1543589077-47d81606c1bf") },
    { id: 48, name: "Bloques de Construcción Villa Navideña", category: "hogar", offer: true, badge: "Oferta", price: 185, oldPrice: 225, rating: 4.9, reviews: 96, desc: "Juego de armado para compartir en familia durante diciembre.", img: u("photo-1587654780291-39c9404d746b") },
    { id: 49, name: "Juego Didáctico de Madera Infantil", category: "hogar", offer: false, badge: "Navidad", price: 145, oldPrice: null, rating: 4.8, reviews: 71, desc: "Piezas resistentes para estimular el juego creativo de los más chicos.", img: u("photo-1596461404969-9ae70f2830c1") },
    { id: 50, name: "Caja de Regalos Navideños Surtidos", category: "hogar", offer: true, badge: "Navidad", price: 150, oldPrice: 180, rating: 4.8, reviews: 92, desc: "Presentación festiva lista para regalar o compartir en reuniones.", img: u("photo-1512389142860-9c449e58a543") }
];

const FREE_SHIPPING = 300;
const TITLES = {
    todos: "Catálogo El Chaski Market",
    ofertas: "Ofertas disponibles",
    tecnologia: "Tecnología y Equipos",
    ropa: "Ropa y Abrigo",
    hogar: "Sabores de Bolivia y Navidad"
};

/* ---------- Utilidades ---------- */
const $ = id => document.getElementById(id);
const money = n => n.toFixed(2);
const find = id => products.find(p => p.id === id);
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
let cart = Array.isArray(savedCart) ? savedCart.filter(i => find(i.id) && i.qty > 0) : [];
const savedFavs = store.get("chaski-favs", []);
const favs = new Set(Array.isArray(savedFavs) ? savedFavs.filter(find) : []);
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
        const inCat = state.cat === "todos" || (state.cat === "ofertas" ? p.offer : p.category === state.cat);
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
    $("search-category").value = cat;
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
    const p = find(id);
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
    if (!wasFav) showToast("Guardado en favoritos");
}

/* ---------- Carrito ---------- */
function saveCart() { store.set("chaski-cart", cart); }

function addToCart(id) {
    const prod = find(id);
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
        const prod = find(i.id);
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
        : `<p class="empty-state">Tu carrito está vacío.<br>Agrega algo del catálogo y lo llevamos a tu zona.</p>`;
}

function checkout() {
    if (!cart.length) { showToast("Agrega al menos un producto"); return; }
    const total = cart.reduce((a, i) => {
        const prod = find(i.id);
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
        case "show-favs": showToast(favs.size ? `Tienes ${favs.size} favorito${favs.size === 1 ? "" : "s"}` : "Aún no guardaste favoritos"); break;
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