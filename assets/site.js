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
    pajamas: `<svg class="art" viewBox="0 0 100 120" ${S}><path d="M30 12l12-4 8 8 8-8 12 4 16 14-8 10-8-6v28H30V30l-8 6-8-10z"/><path d="M42 8l4 12 4-4 4 4 4-12"/><path d="M50 16v42"/><circle cx="50" cy="27" r="1.2"/><circle cx="50" cy="38" r="1.2"/><circle cx="50" cy="49" r="1.2"/><rect x="56" y="32" width="8" height="8" rx="1"/><path d="M32 64h36l4 48H54l-4-34-4 34H28z"/><path d="M32 69h36" opacity=".6"/><path d="M47 69q-2 6-5 9M53 69q2 6 5 9" opacity=".6"/></svg>`,
    nightgown: `<svg class="art" viewBox="0 0 100 120" ${S}><path d="M38 10q12 12 24 0l4 20q0 10 6 30l10 52q-32 6-64 0l10-52q6-20 6-30z"/><path d="M38 10l-12 12 6 8M62 10l12 12-6 8"/><path d="M35 34h30M35 38h30M35 42h30" opacity=".5"/><path d="M18 112q4 5 8 0q4 5 8 0q4 5 8 0q4 5 8 0q4 5 8 0q4 5 8 0q4 5 8 0q4 5 8 0" opacity=".6"/></svg>`,
    slip: `<svg class="art" viewBox="0 0 100 120" ${S}><path d="M38 8l2 22M62 8l-2 22"/><path d="M40 30q10 6 20 0l4 10q2 30 10 72q-24 6-48 0q8-42 10-72z"/><path d="M38 40q12 4 24 0" opacity=".5"/><path d="M44 60q2 26-4 50M58 60q-2 26 4 50" opacity=".35"/></svg>`,
    robe: `<svg class="art" viewBox="0 0 100 120" ${S}><path d="M34 10l16 30 16-30 18 12 8 42-12 2-6-28v76H26V38l-6 28-12-2 8-42z"/><path d="M50 40l-10 72" opacity=".6"/><path d="M26 62h48"/><path d="M50 62l-6 20M50 62l6 18"/></svg>`,
    shorts: `<svg class="art" viewBox="0 0 100 120" ${S}><path d="M30 14l12-4 8 8 8-8 12 4 12 12-8 8-4-4v34H30V30l-4 4-8-8z"/><path d="M42 10l4 12 4-4 4 4 4-12"/><path d="M50 18v46"/><circle cx="50" cy="30" r="1.2"/><circle cx="50" cy="42" r="1.2"/><circle cx="50" cy="54" r="1.2"/><path d="M32 72h36l4 32H54l-4-16-4 16H28z"/><path d="M32 77h36" opacity=".6"/></svg>`,
    lounge: `<svg class="art" viewBox="0 0 100 120" ${S}><path d="M36 10q14 8 28 0l18 10 6 36-8 2-8-28-2 26H30l-2-26-8 28-8-2 6-36z"/><path d="M36 10q14 4 28 0" opacity=".5"/><path d="M40 20v34M46 20v34M52 20v34M58 20v34" opacity=".2"/><path d="M32 62h36l2 50H54l-4-36-4 36H30z"/><path d="M32 66h36" opacity=".6"/></svg>`,
    mask: `<svg class="art" viewBox="0 0 100 120" ${S}><path d="M14 60q0-16 20-16q12 0 16 8q4-8 16-8q20 0 20 16q0 18-20 18q-10 0-16-8q-6 8-16 8q-20 0-20-18z"/><path d="M20 60q0-11 14-11q10 0 14 7M80 60q0-11-14-11q-10 0-14 7" stroke-dasharray="2 3" opacity=".6"/><path d="M14 58q-8 0-11-5M86 58q8 0 11-5"/></svg>`,
    scrunchie: `<svg class="art" viewBox="0 0 100 120" ${S}><path d="M50 26q8-6 14 2q10-2 12 8q8 4 6 14q6 8 0 16q2 10-8 14q-2 10-12 10q-6 8-14 4q-8 6-14-2q-10 2-12-8q-8-4-6-14q-6-8 0-16q-2-10 8-14q2-10 12-10q6-8 14-4z"/><circle cx="50" cy="61" r="13"/><path d="M50 30v18M72 40l-12 12M80 62H63M72 84L60 72M50 92V74M28 84l12-12M20 62h17M28 40l12 12" opacity=".4"/></svg>`,
    slippers: `<svg class="art" viewBox="0 0 100 120" ${S}><path d="M30 18q-14 0-14 32q0 50 14 54q14-4 14-54q0-32-14-32z"/><path d="M17 42q13-8 26 0v14q-13-8-26 0z"/><path d="M70 18q-14 0-14 32q0 50 14 54q14-4 14-54q0-32-14-32z"/><path d="M57 42q13-8 26 0v14q-13-8-26 0z"/></svg>`,
    flourish: `<svg class="flourish" viewBox="0 0 120 14" ${S} stroke-width="1"><path d="M2 7h40q6-6 12 0q6 6 12 0q6-6 12 0h40"/><circle cx="60" cy="7" r="2"/></svg>`,
  };
  const art = (k) => ART[k] || ART.pajamas;
  const tones = ["", "cool", "warm", "green"];
  const ph = (label, k, tone = "", cls = "") => `<div class="ph ${tone} ${cls}" data-label="${label}">${k ? art(k) : ""}</div>`;
  // Colour names → Entre palette
  const swatchColors = { Butter: "#ebe0c7", Fog: "#d1cac6", Slate: "#787e8c", Mauve: "#8d6a6e", Clay: "#784d3d", Maroon: "#4d1c23", Ink: "#2e323e" };

  const card = (p, named = false) => `
    <a class="card reveal" href="/product?p=${p.slug}">
      <div class="frame"><div class="art-wrap">${art(p.art).replace('class="art"', "")}</div>
        <div class="meta"><span>${p.name}</span><span class="price">${priceText(p)}</span></div>
      </div>${named ? `<div class="name">${p.name}</div><div class="p">${priceText(p)}</div>` : ""}
      ${p.colours.length > 1 ? `<div class="swatches">${p.colours.slice(0, 6).map((f) => `<i style="background:${swatchColors[f] || "#ccc"}" title="${f}"></i>`).join("")} <span>Available in ${p.colours.length} colours</span></div>` : ""}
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
        <a href="/trade">Wholesale</a>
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
          <li><a href="/about">About</a></li><li><a href="/journal">Journal</a></li><li><a href="/trade">Wholesale</a></li>
          <li><a href="mailto:${B.email}">Contact</a></li><li><a href="${B.instagram}">Instagram</a></li>
        </ul></div>
        <div><h4>Customer Care</h4><ul>
          <li><a href="/about#faq">FAQ</a></li><li><a href="/about#shipping">Shipping &amp; Returns</a></li>
          <li><a href="/about#sizing">Size Guide</a></li><li><a href="/about#care">Fabric &amp; Care</a></li>
        </ul></div>
        <div></div>
      </div>
      <div class="utility">
        <div>${B.currency} · Terms &amp; Conditions, Privacy Policy</div>
        <div class="c">Sewn in small batches<br>${B.location}</div>
        <div class="crest"><span class="bud"></span></div>
        <div class="c">${B.email}<br>Free returns within 30 days</div>
        <div>© ${new Date().getFullYear()} ${B.fullName}</div>
      </div>`;
    document.body.append(el);
  }

  // ── Page renderers ────────────────────────────────────
  const R = {};

  R.home = (m) => {
    const best = P.filter((p) => p.bestseller);
    const featured = P.filter((p) => p.collection === "pajama-sets").slice(0, 2);
    m.innerHTML = `
      <section class="hero">
        <div class="slides">${ph("Hero film · 1", "", "", "on")}${ph("Hero film · 2", "", "cool")}${ph("Hero film · 3", "", "warm")}</div>
        <div class="hero-word"><h1><span class="logo" role="img" aria-label="${B.name}"></span></h1><p>${B.tagline}</p></div>
        <div class="hero-rule"><button data-slide="-1" aria-label="Previous">❧</button><span></span><button data-slide="1" aria-label="Next" style="transform:scaleX(-1)">❧</button></div>
      </section>

      <section class="wrap split">
        <div class="reveal">
          <span class="label">${B.fullName}</span>
          <p class="intro-text"><span class="big">${B.introLead}</span> ${B.intro}</p>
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
          <p class="lede">Our pajama sets are cut loose, sewn slowly and made from fabrics that breathe. The kind of softness that makes you stay in bed a little longer.</p>
          <a class="btn" href="/shop?c=pajama-sets">Shop the <span class="sc">Collection</span></a>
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
        <span class="label">Lazy Sunday</span>
        <p class="lede">It's the first slow morning in weeks, and nobody is getting dressed. Where should everything go? <em>Simply drag the pieces</em> and place them around the room.</p>
        <div class="room">${roomSVG()}
          ${[["pajamas", 80, 26], ["robe", 88, 26], ["nightgown", 6, 30], ["shorts", 56, 44], ["lounge", 30, 44], ["mask", 38, 38], ["scrunchie", 22, 52], ["slippers", 46, 74]]
            .map(([k, x, y]) => `<div class="prop" style="left:${x}%;top:${y}%">${art(k).replace('class="art"', "")}</div>`).join("")}
        </div>
        <p class="hint">Drag the pieces anywhere in the room.</p>
        <span class="wildflower l"></span><span class="wildflower r"></span>
      </section>

      <section class="banner">
        ${ph("Wholesale image · full bleed", "", "cool")}
        <div class="copy reveal">
          <span class="label">Wholesale</span>
          <p class="lede">Our wholesale program is open to <em>boutiques, hotels, spas and concept stores.</em> Small minimums, seasonal line sheets and a direct line to our studio.</p>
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
        <div class="side reveal"><span class="label">Journal</span><p>A collection of readings, rituals, and notes on the <em>art of rest.</em></p></div>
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
      <!-- window with curtains -->
      <path d="M70 330V160q50-60 100 0v170zM120 112v218M70 240h100"/>
      <path d="M50 120h140M58 120q-10 110 6 220M182 120q10 110-6 220" opacity=".6"/>
      <!-- bed -->
      <path d="M320 330V220q180-110 360 0v110"/>
      <path d="M300 330h400v90H300z"/><path d="M300 330q200-40 400 0"/><path d="M312 362q188 18 376 0" opacity=".5"/>
      <path d="M312 420v44M688 420v44"/>
      <ellipse cx="420" cy="300" rx="70" ry="20"/><ellipse cx="580" cy="300" rx="70" ry="20"/>
      <!-- nightstands -->
      <path d="M200 360h72v110h-72zM200 400h72" /><circle cx="236" cy="382" r="2"/>
      <path d="M728 360h72v110h-72zM728 400h72" /><circle cx="764" cy="382" r="2"/>
      <path d="M748 360v-26h32v26M752 334q12-20 24 0" opacity=".7"/>
      <path d="M216 360v-14h40v14M220 346v-8h32v8" opacity=".7"/>
      <!-- clothes rail -->
      <path d="M800 140h150M812 140v330M938 140v330M800 470h24M926 470h24"/>
      <!-- picture & rug -->
      <path d="M460 92h80v56h-80z" opacity=".6"/><path d="M472 136q14-22 28-8q14-16 28 8" opacity=".5"/>
      <ellipse cx="500" cy="506" rx="270" ry="26"/><ellipse cx="500" cy="506" rx="250" ry="18" stroke-dasharray="3 5" opacity=".5"/>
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
        <div class="shop-head"><span></span><h1>Pieces made for the hours between: soft, breathable and meant to be lived in.</h1><span class="label">${col ? col.name : "All"} · ${pad2(list.length)}</span></div>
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
          <div class="it">in ${p.fabric}</div>
          <div class="price">${priceText(p)}</div>
          <div class="opt">Colour
            <div class="choices">${p.colours.map((f, i) => `<button class="${i ? "" : "on"}"><i style="display:inline-block;width:9px;height:9px;margin-right:6px;background:${swatchColors[f]};border:1px solid var(--line)"></i>${f}</button>`).join("")}</div>
          </div>
          ${p.collection === "accessories" ? "" : `<div class="opt">Size
            <div class="choices">${["XS", "S", "M", "L", "XL"].map((z, i) => `<button class="${i === 2 ? "on" : ""}">${z}</button>`).join("")}</div>
          </div>`}
          <button class="add">Add to cart</button>
          <p style="margin-top:2rem">${p.description}</p>
          <div class="details">
            <details open><summary>Details</summary><ul><li>${p.fabric}</li><li>Pre-washed for softness</li><li>Sewn in small batches</li></ul></details>
            <details><summary>Size &amp; Fit</summary><p>Relaxed fit. If you're between sizes, size down for a closer fit.</p></details>
            <details><summary>Shipping &amp; Returns</summary><p>Ships in 2–4 business days. Free returns within 30 days.</p></details>
          </div>
        </div>
      </section>
      <section class="wrap"><div class="row-head"><span class="label">You may also like</span></div>
        <div class="cards">${P.filter((x) => x !== p).slice(0, 5).map((p) => card(p)).join("")}</div></section>`;
    $$(".choices").forEach((g) => g.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      $$("button", g).forEach((b) => b.classList.remove("on"));
      btn.classList.add("on");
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
      <p class="lede">A collection of readings, rituals, and notes on the <em>art of rest.</em></p>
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
  // ── Cursor companion: the Entre bud floats just above the pointer,
  //    sways with movement and opens into the wildflower over links. ──
  (function companion() {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = document.createElement("div");
    el.id = "companion";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = '<div class="c-inner"><span class="c-art c-bud"></span><span class="c-art c-flower"></span></div>';
    document.body.append(el);
    const OFFSET_X = 16, OFFSET_Y = -38;          // sit up and to the right of the pointer
    let tx = -100, ty = -100, x = -100, y = -100, tilt = 0, raf = 0;
    const tick = () => {
      const dx = tx - x, dy = ty - y;
      x += dx * 0.16; y += dy * 0.16;
      tilt += (Math.max(-28, Math.min(28, dx * 0.9)) - tilt) * 0.12;   // lean into the motion
      const oy = y < 80 ? 22 : OFFSET_Y;           // near the top edge, drop below the pointer
      el.style.transform = `translate3d(${x + OFFSET_X}px, ${y + oy}px, 0) rotate(${tilt}deg)`;
      raf = Math.abs(dx) + Math.abs(dy) + Math.abs(tilt) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      if (!el.classList.contains("on")) { x = e.clientX; y = e.clientY; el.classList.add("on"); }
      tx = e.clientX; ty = e.clientY;
      el.classList.toggle("hover", !!e.target.closest("a, button, .prop, summary, input"));
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    document.addEventListener("mouseleave", () => el.classList.remove("on"));
    addEventListener("blur", () => el.classList.remove("on"));
  })();

  const io = new IntersectionObserver((es) => es.forEach((x) => x.isIntersecting && (x.target.classList.add("in"), io.unobserve(x.target))), { threshold: 0.12 });
  $$(".reveal").forEach((e) => io.observe(e));
})();
