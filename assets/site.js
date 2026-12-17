(() => {
  const B = window.BRAND, P = window.PRODUCTS, C = window.COLLECTIONS, J = window.JOURNAL;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: B.currency }).format(n);
  const priceText = (p) => (p.from ? "From " : "") + money(p.price);
  const pad2 = (n) => String(n).padStart(2, "0");

  // ── Line drawings (original, editable) ────────────────
  const S = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
  const ART = {
    sconce: `<svg class="art" viewBox="0 0 100 120" ${S}><rect x="44" y="70" width="12" height="30" rx="5"/><path d="M50 72v-18"/><path d="M22 30q4 22 28 24q24-2 28-24q-6 6-9.5 0q-4.5 6-9.3 0q-4.6 6-9.2 0q-4.6 6-9.2 0q-4.6 6-9.3 0q-3.5 6-9.5 0z"/><path d="M38 34q12 6 24 0" opacity=".5"/></svg>`,
    sconce2: `<svg class="art" viewBox="0 0 100 120" ${S}><rect x="45" y="78" width="10" height="26" rx="4"/><path d="M50 80q0-18 0-30"/><path d="M50 22l-24 34h48z"/><path d="M38 22.5l-8 33M44 22l-3 34M50 22v34M56 22l3 34M62 22.5l8 33" opacity=".45"/><circle cx="50" cy="20" r="3"/></svg>`,
    chandelier: `<svg class="art" viewBox="0 0 100 120" ${S}><path d="M50 4v44"/><circle cx="50" cy="52" r="4"/><path d="M50 56q-30 2-32 30M50 56q-14 4-16 30M50 56q14 4 16 30M50 56q30 2 32 30"/><path d="M10 86q8 10 16 0M26 86q8 10 16 0M58 86q8 10 16 0M74 86q8 10 16 0"/></svg>`,
    pendant: `<svg class="art" viewBox="0 0 100 120" ${S}><path d="M50 2v8" /><path d="M50 10v6M50 20v6M50 30v6M50 40v6" stroke-dasharray="2 3"/><path d="M44 52h12l3 8"/><path d="M41 60h18"/><path d="M41 60q-22 10-24 40h66q-2-30-24-40"/><path d="M17 100q33 8 66 0"/><path d="M38 80q4 4 0 8M58 76q5 5 0 10M50 88l3-4" opacity=".5"/></svg>`,
    flush: `<svg class="art" viewBox="0 0 100 120" ${S}><path d="M8 36h84"/><path d="M38 36v6h24v-6"/><path d="M20 42h60q0 34-30 36q-30-2-30-36z"/><path d="M20 42q4 4 8 0q4 4 8 0q4 4 8 0q4 4 8 0q4 4 8 0q4 4 8 0q4 4 8 0" opacity=".6"/><path d="M50 78v6"/></svg>`,
    table: `<svg class="art" viewBox="0 0 100 120" ${S}><path d="M32 14h36l12 26H20z"/><path d="M50 40v8"/><path d="M42 48q-12 14-4 34q4 8 12 10q8-2 12-10q8-20-4-34z"/><path d="M42 50q-4-2-6 2M58 50q4-2 6 2"/><path d="M40 86l-6 24M60 86l6 24M50 92v18"/><path d="M34 110q-4-4-8-2M66 110q4-4 8-2"/></svg>`,
    floor: `<svg class="art" viewBox="0 0 100 120" ${S}><path d="M50 30v80"/><path d="M36 112h28"/><path d="M50 40q-14 0-22-10M50 40q14 0 22-10M50 30v-6"/><path d="M18 30q2-14 10-14q8 0 10 14q-10 4-20 0zM40 24q2-14 10-14q8 0 10 14q-10 4-20 0zM62 30q2-14 10-14q8 0 10 14q-10 4-20 0z"/></svg>`,
    candle: `<svg class="art" viewBox="0 0 100 120" ${S}><path d="M50 18q-6 8 0 14q6-6 0-14z"/><path d="M50 32v4"/><rect x="45" y="36" width="10" height="48" rx="1"/><path d="M38 84h24l-4 8H42z"/><path d="M50 92v12"/><path d="M26 108q24-10 48 0q-24 6-48 0z"/></svg>`,
    crest: `<svg viewBox="0 0 60 60" ${S} stroke-width="1.2"><circle cx="30" cy="30" r="26"/><circle cx="30" cy="30" r="21" stroke-dasharray="1 3"/><path d="M30 14q-8 10 0 18q8-8 0-18z"/><path d="M30 32v14M22 40q8-2 8 6M38 40q-8-2-8 6"/></svg>`,
    flourish: `<svg class="flourish" viewBox="0 0 120 14" ${S} stroke-width="1"><path d="M2 7h40q6-6 12 0q6 6 12 0q6-6 12 0h40"/><circle cx="60" cy="7" r="2"/></svg>`,
  };
  const art = (k) => ART[k] || ART.sconce;
  const tones = ["", "cool", "warm", "green"];
  const ph = (label, k, tone = "", cls = "") => `<div class="ph ${tone} ${cls}" data-label="${label}">${k ? art(k) : ""}</div>`;
  const swatchColors = { Brass: "#c9a456", Bronze: "#6b4a2e", Nickel: "#c8c8c2", Plaster: "#efe8da", Oxblood: "#6d1f1f", Sage: "#a3ad8c", Chalk: "#f3efe6", Ink: "#2c3542", Ochre: "#c59a2e", Celadon: "#a9c3b0", Linen: "#e8dfcc", Silk: "#efe2d2" };

  const card = (p, named = false) => `
    <a class="card reveal" href="/product?p=${p.slug}">
      <div class="frame"><div class="art-wrap">${art(p.art).replace('class="art"', "")}</div>
        <div class="meta"><span>${p.name}</span><span class="price">${priceText(p)}</span></div>
      </div>${named ? `<div class="name">${p.name}</div><div class="p">${priceText(p)}</div>` : ""}
      ${p.finishes.length > 1 ? `<div class="swatches">${p.finishes.slice(0, 6).map((f) => `<i style="background:${swatchColors[f] || "#ccc"}"></i>`).join("")} <span>Available in ${p.finishes.length} finishes</span></div>` : ""}
    </a>`;

  // ── Header & footer ───────────────────────────────────
  function header(page) {
    const el = document.createElement("header");
    el.className = "site-header" + (page === "home" ? " over-hero" : " scrolled");
    el.innerHTML = `
      <button class="menu-btn" aria-label="Menu">Menu</button>
      <nav class="left">
        <a href="/shop">Shop<sup>${pad2(P.length)}</sup></a>
        <a href="/shop#collections">Collections</a>
        <a href="/about">About</a>
        <a href="/journal">Journal<sup>${pad2(J.length)}</sup></a>
        <a href="/trade">Trade</a>
      </nav>
      <a class="wordmark" href="/" aria-label="${B.name} home"><span class="logo"></span></a>
      <nav class="right">
        <span class="world hide-m">World: <button class="toggle" aria-label="Switch world">${document.body.classList.contains("dreaming") ? "Dreaming" : "Awake"}</button></span>
        <a class="hide-m" href="#" data-toast="Search is coming soon.">Search</a>
        <a class="hide-m" href="#" data-toast="Accounts are coming soon.">Account</a>
        <a href="#" data-toast="Checkout is not connected yet.">Cart <span class="cart-n"></span></a>
      </nav>`;
    document.body.prepend(el);
    const onScroll = () => {
      if (page !== "home") return;
      const past = scrollY > innerHeight - 80;
      el.classList.toggle("scrolled", past);
      el.classList.toggle("over-hero", !past);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    $(".menu-btn", el).onclick = () => el.classList.toggle("open");
    $(".toggle", el).onclick = (e) => {
      const d = document.body.classList.toggle("dreaming");
      localStorage.setItem("world", d ? "dreaming" : "awake");
      e.currentTarget.textContent = d ? "Dreaming" : "Awake";
    };
  }

  function footer() {
    const el = document.createElement("footer");
    el.className = "site-footer";
    el.innerHTML = `
      <div class="foot-grid">
        <div class="news"><h4>Newsletter</h4>
          <p>Be the first to discover new collections, studio updates, and stories from behind the scenes. <em>${B.newsletterOffer}</em></p>
          <form data-newsletter><input type="email" required placeholder="Email Address" aria-label="Email address"><button class="btn">Submit</button></form>
          <small>By clicking ‘Submit’ you agree to our Privacy Policy and Terms and Conditions.</small>
        </div>
        <div><h4>Shop</h4><ul>
          <li><a href="/shop">All Products</a></li>
          ${C.map((c) => `<li><a href="/shop?c=${c.slug}">${c.name}</a></li>`).join("")}
        </ul></div>
        <div><h4>Discover</h4><ul>
          <li><a href="/about">About</a></li><li><a href="/journal">Journal</a></li><li><a href="/trade">Trade</a></li>
          <li><a href="mailto:${B.email}">Contact</a></li><li><a href="${B.instagram}">Instagram</a></li>
        </ul></div>
        <div><h4>Customer Care</h4><ul>
          <li><a href="/about#faq">FAQ</a></li><li><a href="/about#shipping">Shipping &amp; Returns</a></li>
          <li><a href="/about#warranty">Warranty</a></li><li><a href="/about#care">Material &amp; Care</a></li>
        </ul></div>
        <div></div>
      </div>
      <div class="utility">
        <div>${B.currency} · Terms &amp; Conditions, Privacy Policy</div>
        <div class="c">Handmade in small batches<br>${B.location}</div>
        <div class="crest"><span class="bud"></span></div>
        <div class="c">${B.email}<br>By appointment only</div>
        <div>© ${new Date().getFullYear()} ${B.fullName}</div>
      </div>`;
    document.body.append(el);
  }

  // ── Page renderers ────────────────────────────────────
  const R = {};

  R.home = (m) => {
    const best = P.filter((p) => p.bestseller);
    const featured = P.filter((p) => p.collection === "sconces").slice(0, 2);
    m.innerHTML = `
      <section class="hero">
        <div class="slides">${ph("Hero film · 1", "", "", "on")}${ph("Hero film · 2", "", "cool")}${ph("Hero film · 3", "", "warm")}</div>
        <div class="hero-word"><h1><span class="logo" role="img" aria-label="${B.name}"></span></h1><p>${B.tagline}</p></div>
        <div class="hero-rule"><button data-slide="-1" aria-label="Previous">❧</button><span></span><button data-slide="1" aria-label="Next" style="transform:scaleX(-1)">❧</button></div>
      </section>

      <section class="wrap split">
        <div class="reveal">
          <span class="label">${B.fullName}</span>
          <p class="intro-text"><span class="big">An <em>artful</em> approach to <em>lighting</em></span> ${B.intro}</p>
          <div class="ornament"><span class="wildflower"></span></div>
        </div>
        ${ph("Studio image · 4:5", "", "warm", "reveal")}
      </section>

      <section class="wrap">
        <div class="row-head"><span class="label">Our Bestsellers</span><a class="btn" href="/shop">Shop <span class="sc">All</span></a></div>
        <div class="cards">${best.map((p) => card(p)).join("")}</div>
      </section>

      <section class="edit">
        ${ph("Featured interior · full bleed", "", "warm")}
        <div class="copy reveal">
          <span class="label">Featured Edit</span>
          <p class="lede">Our collection of sconces is designed to bring warmth and character to the places that gather us. The kind of glow that encourages you to linger a little longer.</p>
          <a class="btn" href="/shop?c=sconces">Shop the <span class="sc">Collection</span></a>
        </div>
      </section>
      <section class="look">
        ${featured.map((p, i) => `
          <div class="item reveal">${ph("In situ", p.art, tones[(i + 1) % 4])}
            <div><h3>${p.name}</h3><div class="it">${priceText(p)}</div><a class="btn" href="/product?p=${p.slug}">Shop <span class="sc">Now</span></a></div>
          </div>`).join("")}
      </section>

      <section class="wrap index">
        ${ph("Collection image · 3:4", "", "green", "reveal index-img")}
        <div class="reveal">
          <span class="label">The Index</span>
          <ul>${C.map((c, i) => `<li><a href="/shop?c=${c.slug}" data-i="${i}" class="${i ? "" : "on"}">${c.name}<sup>${pad2(P.filter((p) => p.collection === c.slug).length)}</sup></a></li>`).join("")}</ul>
          <a class="btn" href="/shop">Shop <span class="sc">All</span></a>
        </div>
        <div class="reveal"><div class="mini">${ph("", P.find((p) => p.collection === C[0].slug).art, "cool", "index-mini")}</div><span class="wildflower"></span></div>
      </section>

      <section class="wrap party">
        <span class="label">Dinner Party</span>
        <p class="lede">Guests will be arriving in 30 minutes! Let's set the table before they get here. How would you like to decorate the room? <em>Simply drag the objects</em> and place them in the room.</p>
        <div class="room">${roomSVG()}
          ${[["sconce", 6, 14], ["sconce", 87, 14], ["pendant", 30, 4], ["pendant", 62, 4], ["chandelier", 46, 2], ["table", 70, 42], ["floor", 14, 40], ["candle", 40, 48], ["candle", 52, 48]]
            .map(([k, x, y]) => `<div class="prop" style="left:${x}%;top:${y}%">${art(k).replace('class="art"', "")}</div>`).join("")}
        </div>
        <p class="hint">Simply drag the objects and place them in the room.</p>
        <span class="wildflower l"></span><span class="wildflower r"></span>
      </section>

      <section class="banner">
        ${ph("Trade image · full bleed", "", "cool")}
        <div class="copy reveal">
          <span class="label">Trade Program</span>
          <p class="lede">Our trade program is available to <em>interior designers, architects, hoteliers, and creative professionals.</em> Offering a direct line to our studio from concept through installation.</p>
          <a class="btn" href="/trade">Apply <span class="sc">Here</span></a>
        </div>
      </section>

      ${journalBlock()}`;

    // hero slideshow
    let i = 0;
    const slides = $$(".hero .slides .ph");
    const go = (d) => { slides[i].classList.remove("on"); i = (i + d + slides.length) % slides.length; slides[i].classList.add("on"); };
    $$("[data-slide]").forEach((b) => (b.onclick = () => go(+b.dataset.slide)));
    setInterval(() => go(1), 6000);

    // index hover swaps the framed preview
    $$(".index li a").forEach((a) => a.addEventListener("mouseenter", () => {
      $$(".index li a").forEach((x) => x.classList.remove("on"));
      a.classList.add("on");
      const c = C[+a.dataset.i];
      const p = P.find((q) => q.collection === c.slug) || P[0];
      $(".index-mini").innerHTML = art(p.art);
      $(".index-mini").className = `ph ${tones[+a.dataset.i % 4]} index-mini`;
    }));

    initDrag();
  };

  function journalBlock() {
    const post = J[0];
    return `
      <section class="wrap journal">
        <div class="side reveal"><span class="label">Journal</span><p>A collection of readings, series, and notes exploring the <em>art of lighting.</em></p></div>
        ${ph("Journal image · 4:5", "", "cool", "reveal")}
        <div class="post reveal">
          <div class="post-head"><span class="label" style="letter-spacing:.14em">${post.category}</span><a class="btn" href="/journal">All <span class="sc">Articles</span></a></div>
          <h3>${post.title}</h3><p>${post.excerpt}</p>
          <a class="btn" href="/journal#${post.slug}">Read <span class="sc">More</span></a>
        </div>
      </section>`;
  }

  function roomSVG() {
    return `<svg class="scene" viewBox="0 0 1000 560" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 470h960"/>
      <!-- windows -->
      <path d="M120 470V190q0-70 75-70t75 70v280M120 300h150M195 120v350M120 230h150M120 380h150"/>
      <path d="M730 470V190q0-70 75-70t75 70v280M730 300h150M805 120v350M730 230h150M730 380h150"/>
      <path d="M100 110h190M710 110h190"/><path d="M110 110q-6 120 10 360M280 110q6 120-10 360M720 110q-6 120 10 360M890 110q6 120-10 360" opacity=".6"/>
      <!-- mirror & mantel -->
      <path d="M430 280V150q0-40 70-50q70 10 70 50v130z"/><path d="M440 270V156q0-32 60-42q60 10 60 42v114z" opacity=".5"/>
      <path d="M380 300h240v12H380zM400 312v158M600 312v158M450 470V360h100v110"/>
      <path d="M415 330h30M555 330h30M415 400h30M555 400h30" opacity=".5"/>
      <!-- table -->
      <path d="M250 400h500v26H250z"/><path d="M270 426l-6 100M730 426l6 100M300 426v80M700 426v80"/>
      <path d="M290 410h60M380 410h60M470 410h60M560 410h60M650 410h60" opacity=".5"/>
      <!-- vase -->
      <path d="M340 400q-14-30 6-50h20q20 20 6 50zM356 350q-10-40-30-60M356 350q4-50 20-70M356 350q20-30 44-40"/>
      <circle cx="326" cy="286" r="8"/><circle cx="378" cy="276" r="8"/><circle cx="402" cy="306" r="7"/>
      <!-- bottle & glasses -->
      <path d="M620 400v-46q0-10 6-16v-16h8v16q6 6 6 16v46z"/><path d="M660 370q0 14 10 16v14M690 370q0 14-10 16" />
      <!-- chairs -->
      <path d="M150 520q-20-40 0-110q30-30 60 0q10 60-10 110zM150 470h60M140 520q30 14 80 0"/>
      <path d="M790 520q-10-50 10-110q30-30 60 0q20 70 0 110zM790 470h70M780 520q40 14 90 0"/>
    </svg>`;
  }

  function initDrag() {
    const room = $(".room");
    $$(".prop", room).forEach((el) => {
      el.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        el.setPointerCapture(e.pointerId);
        el.classList.add("dragging");
        const r = room.getBoundingClientRect(), b = el.getBoundingClientRect();
        const ox = e.clientX - b.left, oy = e.clientY - b.top;
        const move = (ev) => {
          const x = Math.min(Math.max(ev.clientX - r.left - ox, 0), r.width - b.width);
          const y = Math.min(Math.max(ev.clientY - r.top - oy, 0), r.height - b.height);
          el.style.left = (x / r.width) * 100 + "%";
          el.style.top = (y / r.height) * 100 + "%";
        };
        const up = () => { el.classList.remove("dragging"); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerup", up);
      });
    });
  }

  R.shop = (m) => {
    const c = new URLSearchParams(location.search).get("c");
    const col = C.find((x) => x.slug === c);
    const list = col ? P.filter((p) => p.collection === c) : P;
    document.title = `${col ? col.name : "Shop All"} – ${B.fullName}`;
    m.innerHTML = `
      <section class="wrap page-top">
        <div class="shop-head"><span></span><h1>A collection gathered with care and intended to be lived with. Lighting for the life unfolding around it.</h1><span class="label">${col ? col.name : "All"} · ${pad2(list.length)}</span></div>
        <div class="shop-layout">
          <aside class="filters" id="collections">${ART.flourish}
            <span>Filter by</span>
            <ul><li><a href="/shop" class="${col ? "" : "on"}">All Products</a></li>
              ${C.map((x) => `<li><a href="/shop?c=${x.slug}" class="${x.slug === c ? "on" : ""}">${x.name}</a></li>`).join("")}
            </ul>${ART.flourish}
          </aside>
          <div class="shop-grid">${list.map((p) => card(p, true)).join("")}</div>
        </div>
      </section>`;
  };

  R.product = (m) => {
    const p = P.find((x) => x.slug === new URLSearchParams(location.search).get("p")) || P[0];
    const col = C.find((x) => x.slug === p.collection);
    document.title = `${p.name} – ${B.fullName}`;
    m.innerHTML = `
      <section class="wrap page-top product">
        <div class="gallery">${ph(`${p.name} · main image`, p.art, "")}
          <div class="thumbs">${tones.map((t) => ph("", p.art, t)).join("")}</div>
          ${ph("Detail image", "", "warm")}
        </div>
        <div class="info">
          <a class="label" href="/shop?c=${col.slug}">${col.name}</a>
          <h1>${p.name}</h1>
          <div class="it">in ${p.finishes.slice(0, 2).join(" and ")}</div>
          <div class="price">${priceText(p)}</div>
          <div class="opt">Finish
            <div class="choices">${p.finishes.map((f, i) => `<button class="${i ? "" : "on"}">${f}</button>`).join("")}</div>
          </div>
          <div class="opt">Install
            <div class="choices"><button class="on">Hardwired</button><button>Plug-in</button></div>
          </div>
          <button class="add">Add to cart</button>
          <p style="margin-top:2rem">${p.description}</p>
          <div class="details">
            <details open><summary>Details</summary><ul><li>Handmade to order</li><li>UL / CSA rated</li><li>Dimmable with a compatible dimmer</li></ul></details>
            <details><summary>Dimensions</summary><p>Add dimensions here.</p></details>
            <details><summary>Shipping &amp; Lead Time</summary><p>Made to order in 4–6 weeks.</p></details>
          </div>
        </div>
      </section>
      <section class="wrap"><div class="row-head"><span class="label">You may also like</span></div>
        <div class="cards">${P.filter((x) => x !== p).slice(0, 5).map((p) => card(p)).join("")}</div></section>`;
    $$(".choices").forEach((g) => g.addEventListener("click", (e) => {
      if (e.target.tagName !== "BUTTON") return;
      $$("button", g).forEach((b) => b.classList.remove("on"));
      e.target.classList.add("on");
    }));
    $(".add").onclick = () => {
      const n = +(localStorage.getItem("cart") || 0) + 1;
      localStorage.setItem("cart", n);
      updateCart();
      toast(`${p.name} added to your cart.`);
    };
  };

  R.journal = (m) => {
    m.innerHTML = `<section class="wrap page-top">
      <span class="label">Journal</span>
      <p class="lede">A collection of readings, series, and notes exploring the <em>art of lighting.</em></p>
      <div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:40px;margin-top:3rem">
        ${J.map((j, i) => `<article id="${j.slug}" class="post reveal">${ph("Article image · 4:5", "", tones[(i + 1) % 4])}
          <div class="label" style="margin-top:1.2rem">${j.category} · ${j.date}</div><h3 style="margin-top:.8rem">${j.title}</h3><p>${j.excerpt}</p></article>`).join("")}
      </div></section>`;
  };

  // Generic pages (about, trade) keep their own markup inside <main>.
  R.page = () => {};

  // ── Shared behaviour ─────────────────────────────────
  function toast(msg) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.append(t); }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove("show"), 2600);
  }
  function updateCart() {
    const n = +(localStorage.getItem("cart") || 0);
    $$(".cart-n").forEach((e) => (e.textContent = n ? `(${n})` : ""));
  }

  if (localStorage.getItem("world") === "dreaming") document.body.classList.add("dreaming");
  const page = document.body.dataset.page;
  header(page);
  const main = $("main");
  (R[page] || R.page)(main);
  footer();
  updateCart();
  $$("[data-brand]").forEach((e) => (e.textContent = B[e.dataset.brand]));
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-toast]");
    if (t) { e.preventDefault(); toast(t.dataset.toast); }
  });
  document.addEventListener("submit", (e) => {
    if (e.target.matches("[data-newsletter], [data-form]")) {
      e.preventDefault();
      e.target.reset();
      toast("Thank you — we'll be in touch.");
    }
  });
  const io = new IntersectionObserver((es) => es.forEach((x) => x.isIntersecting && (x.target.classList.add("in"), io.unobserve(x.target))), { threshold: 0.12 });
  $$(".reveal").forEach((e) => io.observe(e));
})();
