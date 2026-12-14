/* Portfolio renderer. Content: data/site.js · Media manifest: data/media.js (auto-generated) */
(function () {
  "use strict";
  const S = window.SITE || {};
  const MEDIA = Array.isArray(window.MEDIA) ? window.MEDIA : [];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- tiny DOM helper ---------- */
  function el(tag, props, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (k === "style") n.style.cssText = v;
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) n.append(kid.nodeType ? kid : document.createTextNode(kid));
    return n;
  }
  const catLabel = (c) => (S.categories && S.categories[c]) || c.replace(/[-_]/g, " ").replace(/^./, (m) => m.toUpperCase());
  const byCat = (c) => MEDIA.filter((m) => m.category === c);
  const pad = (n, l = 2) => String(n).padStart(l, "0");
  const reveal = (node, i = 0) => { node.classList.add("reveal"); node.style.setProperty("--d", Math.min(i * 0.07, 0.5) + "s"); return node; };

  /* ---------- media previews (images, video posters, PDFs, 3D models) ---------- */
  function mediaPlaceholder(m) {
    const kinds = {
      pdf: ["PDF", "PDF"],
      video: ["VIDEO", "▶"],
      model: ["3D MODEL", "3D"]
    };
    const [label, icon] = kinds[m.type] || ["MEDIA", "•"];

    return el("div", { class: "media-placeholder", "aria-label": label },
      el("span", { class: "media-placeholder-icon", text: icon }),
      el("b", { text: m.title || label }),
      el("small", { text: label })
    );
  }

  function mediaPreview(m) {
    if (m.type === "image") {
      return el("img", { src: m.src, alt: m.alt || m.title || "", loading: "lazy", decoding: "async" });
    }
    if (m.type === "video" && m.poster) {
      return el("img", { src: m.poster, alt: m.alt || m.title || "", loading: "lazy", decoding: "async" });
    }
    return mediaPlaceholder(m);
  }

  /* ---------- hero + static bits ---------- */
  document.title = `${S.name} · ${S.role}`;
  $("#heroKicker").textContent = S.kicker || "";
  const [first, ...rest] = (S.name || "").split(" ");
  $("#heroName").append(el("span", { text: first }), el("span", { class: "it", text: rest.join(" ") }));
  $("#heroLede").textContent = S.headline || "";
  if (S.docs?.cv) $("#heroCv").href = S.docs.cv; else $("#heroCv").remove();
  if (S.docs?.portfolio) $("#portfolioPdf").href = S.docs.portfolio; else $(".doc-row")?.remove();
  $("#year").textContent = new Date().getFullYear();

  /* ---------- clocks ---------- */
  const t0 = Date.now();
  function tick() {
    const s = Math.floor((Date.now() - t0) / 1000);
    $("#met").textContent = `T+ ${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
    $("#utc").textContent = new Date().toISOString().slice(11, 19);
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- starfield ---------- */
  (function stars() {
    const c = $("#stars"), ctx = c.getContext("2d");
    let W, H, dpr, S_ = [], mx = 0, my = 0, last = 0;

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = c.width = innerWidth * dpr;
      H = c.height = innerHeight * dpr;
      const n = Math.min(210, Math.round((innerWidth * innerHeight) / 9000));
      S_ = Array.from({ length: n }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        z: 0.2 + Math.random() * 0.8,
        p: Math.random() * 6.28,
        r: Math.random()
      }));
    }

    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      const sy = scrollY * dpr;
      for (const s of S_) {
        const x = (((s.x - mx * s.z * 18 * dpr) % W) + W) % W;
        const y = (((s.y - sy * s.z * 0.12 - my * s.z * 12 * dpr) % H) + H) % H;
        const a = (0.25 + 0.55 * s.z) * (0.75 + 0.25 * Math.sin(t / 900 + s.p));
        ctx.fillStyle = s.r > 0.92 ? `rgba(255,170,130,${a})` : s.r > 0.8 ? `rgba(150,220,255,${a})` : `rgba(236,232,223,${a})`;
        ctx.beginPath();
        ctx.arc(x, y, (0.4 + s.z * 1.1) * dpr, 0, 6.283);
        ctx.fill();
      }
    }

    function loop(t) {
      if (!document.hidden && t - last > 32) { last = t; draw(t); }
      requestAnimationFrame(loop);
    }

    size();
    draw(0);
    addEventListener("resize", () => { size(); draw(0); });
    if (!reduce) {
      addEventListener("pointermove", (e) => {
        mx = e.clientX / innerWidth - 0.5;
        my = e.clientY / innerHeight - 0.5;
      }, { passive: true });
      requestAnimationFrame(loop);
    }
  })();

  /* ---------- hero camera feed ---------- */
  (function cam() {
    let feed = MEDIA.filter((m) => m.featured && m.type === "image");
    if (feed.length < 2) feed = MEDIA.filter((m) => m.type === "image").slice(0, 5);
    if (!feed.length) {
      $("#cam").remove();
      $(".hero-grid").style.gridTemplateColumns = "1fr";
      return;
    }

    const layers = [$("#camA"), $("#camB")];
    let i = -1, active = 0, timer;

    function show(n) {
      i = (n + feed.length) % feed.length;
      const m = feed[i], next = layers[1 - active], cur = layers[active];
      next.style.backgroundImage = `url("${m.src}")`;
      next.classList.add("on");
      cur.classList.remove("on");
      active = 1 - active;
      $("#camIdx").textContent = pad(i + 1);
      $("#camTitle").textContent = m.title;
      $("#camCount").textContent = `${pad(i + 1)} / ${pad(feed.length)}`;
      $("#camCaption").textContent = m.caption || "";
      if (!reduce && feed.length > 1) {
        $("#camBar").getAnimations().forEach((a) => a.cancel());
        $("#camBar").animate([{ width: "0%" }, { width: "100%" }], { duration: 5500, fill: "forwards", easing: "linear" });
        clearTimeout(timer);
        timer = setTimeout(() => show(i + 1), 5500);
      }
    }

    $(".cam-frame").style.cursor = "zoom-in";
    $(".cam-frame").addEventListener("click", () => openLightbox(feed, i));
    feed.slice(0, 3).forEach((m) => { const im = new Image(); im.src = m.src; });
    show(0);
  })();

  /* ---------- stats ---------- */
  const statList = $("#statList");
  (S.stats || []).forEach((s) => {
    const num = typeof s.value === "number";
    const v = el("div", { class: "stat-v" },
      s.prefix || "",
      num ? el("span", { "data-count": s.value, text: "0" }) : String(s.value),
      s.suffix ? el("small", { text: s.suffix }) : null
    );
    statList.append(reveal(el("li", {}, v, el("p", { class: "stat-l", text: s.label })), statList.children.length));
  });

  const countIO = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const to = +e.target.dataset.count;
    if (reduce) { e.target.textContent = to.toLocaleString("en-US"); return; }
    const t = performance.now();
    (function step(n) {
      const p = Math.min(1, (n - t) / 1500);
      e.target.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US");
      if (p < 1) requestAnimationFrame(step);
    })(t);
  }), { threshold: 0.6 });
  $$("[data-count]").forEach((n) => countIO.observe(n));

  /* ---------- about ---------- */
  const A = S.about || {};
  $("#aboutStatement").textContent = A.statement || "";
  (A.body || []).forEach((p) => $("#aboutBody").append(el("p", { text: p })));
  (A.facts || []).forEach(([k, v]) => $("#aboutFacts").append(el("div", {}, el("dt", { text: k }), el("dd", { text: v }))));

  /* ---------- experience ---------- */
  (S.experience || []).forEach((j) => {
    $("#timeline").append(reveal(el("li", { class: "job" },
      el("span", { class: "job-dates", text: j.dates }),
      el("h3", { text: j.role }),
      el("p", { class: "job-org" }, el("b", { text: j.org }), j.place ? ` · ${j.place}` : ""),
      el("ul", {}, (j.points || []).map((p) => el("li", { text: p }))),
      el("div", { class: "tags" }, (j.tags || []).map((t) => el("span", { text: t })))
    ), 0));
  });
  (S.education || []).forEach((e) => $("#eduList").append(el("div", {},
    el("span", { class: "mono", text: e.dates }),
    el("b", { text: e.title }),
    el("span", { text: e.org }),
    e.note ? el("span", { text: e.note }) : null
  )));

  /* ---------- projects ---------- */
  const projects = S.projects || [];
  const cardsEl = $("#cards");

  function blueprint(i) {
    const w = el("div", { class: "blueprint" });
    w.innerHTML = '<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#7fd8ff" stroke-width=".8"><circle cx="300" cy="90" r="60"/><circle cx="300" cy="90" r="38" stroke-dasharray="3 4"/><path d="M220 90h160M300 10v160"/><path d="M30 210l80-60 60 30 60-50"/></svg>';
    w.append(el("b", { text: pad(i + 1) }));
    return w;
  }

  projects.forEach((p, i) => {
    const items = p.media ? byCat(p.media) : [];
    const cover =
      items.find((m) => m.type === "image") ||
      items.find((m) => m.poster) ||
      items.find((m) => m.type === "pdf" || m.type === "model");

    const media = el("div", { class: "card-media" });
    media.append(cover ? mediaPreview(cover) : blueprint(i));
    if (items.length) {
      media.append(el("span", { class: "media-count", text: `${items.length} ${items.length === 1 ? "ITEM" : "ITEMS"}` }));
    }

    const card = el("button", {
      class: "card" + (p.featured ? " feat" : ""),
      type: "button",
      "data-area": p.area,
      "aria-haspopup": "dialog",
      onclick: () => openProject(p)
    },
      media,
      el("div", { class: "card-body" },
        el("span", { class: "mono", text: p.kicker }),
        el("h3", { text: p.title }),
        el("p", { text: p.summary }),
        el("span", { class: "more", text: "Read the details" })
      )
    );
    cardsEl.append(reveal(card, i % 3));
  });

  function chipRow(host, entries, onPick) {
    host.replaceChildren();
    entries.forEach(([key, label, count], idx) => {
      const b = el("button", { class: "chip", type: "button", "aria-pressed": idx === 0 ? "true" : "false" }, label, el("small", { text: String(count) }));
      b.addEventListener("click", () => {
        $$(".chip", host).forEach((c) => c.setAttribute("aria-pressed", "false"));
        b.setAttribute("aria-pressed", "true");
        onPick(key);
      });
      host.append(b);
    });
  }

  const areas = S.areas || {};
  const usedAreas = Object.keys(areas).filter((a) => projects.some((p) => p.area === a));
  chipRow(
    $("#projectChips"),
    [["all", "All", projects.length], ...usedAreas.map((a) => [a, areas[a], projects.filter((p) => p.area === a).length])],
    (k) => {
      $$(".card", cardsEl).forEach((c) => { c.hidden = k !== "all" && c.dataset.area !== k; });
    }
  );

  /* ---------- project modal ---------- */
  const modal = $("#modal");

  function openProject(p) {
    const items = p.media ? byCat(p.media) : [];
    const body = $("#modalBody");
    body.replaceChildren();

    body.append(
      el("span", { class: "mono", text: `${p.kicker}  ·  ${areas[p.area] || ""}`.toUpperCase() }),
      el("h3", { id: "mTitle", text: p.title }),
      el("p", { class: "modal-lede", text: p.what || p.summary }),
      el("div", { class: "mgrid" },
        el("div", { class: "mcol" }, el("h4", { text: "Approach" }), el("ul", {}, (p.how || []).map((x) => el("li", { text: x })))),
        el("div", { class: "mcol" }, el("h4", { text: "Results" }), el("ul", {}, (p.results || []).map((x) => el("li", { text: x })))),
        el("div", { class: "mcol" }, el("h4", { text: "Stack" }), el("div", { class: "tags", style: "margin-top:0" }, (p.tags || []).map((t) => el("span", { text: t }))))
      )
    );

    if (items.length) {
      const strip = el("div", { class: "mstrip" });

      items.forEach((m, idx) => {
        const thumb = el("button", {
          type: "button",
          class: "media-thumb",
          "aria-label": `Open ${m.title}`,
          onclick: () => openLightbox(items, idx)
        });

        thumb.append(mediaPreview(m));

        if (m.type === "video") {
          thumb.append(el("span", { class: "play", style: "transform:scale(.55)" }));
        }
        if (m.type === "model") {
          thumb.append(el("span", { class: "media-type-label", text: "INTERACTIVE 3D" }));
        }

        strip.append(thumb);
      });

      body.append(el("h4", { class: "mono", text: "FROM THE FIELD", style: "margin-top:.5rem" }), strip);
    }

    modal.setAttribute("aria-labelledby", "mTitle");
    modal.showModal();
    body.scrollTop = 0;
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.hasAttribute("data-close")) modal.close();
  });

  /* ---------- leadership, awards, skills ---------- */
  (S.leadership || []).forEach((l, i) => {
    const items = l.media ? byCat(l.media) : [];
    const card = el("article", { class: "lead" },
      l.dates ? el("span", { class: "mono", text: l.dates }) : null,
      el("h3", { text: l.title }),
      el("p", { text: l.text }),
      items.length
        ? el("button", {
            class: "btn btn-ghost",
            type: "button",
            style: "justify-self:start;padding-left:0",
            onclick: () => openLightbox(items, 0),
            text: `View ${items.length} photo${items.length > 1 ? "s" : ""} →`
          })
        : null
    );
    $("#leadGrid").append(reveal(card, i % 2));
  });

  (S.awards || []).forEach((a, i) => $("#awards").append(reveal(
    el("article", { class: "award" },
      el("span", { class: "mono", text: a.date }),
      el("h3", { text: a.title }),
      el("p", { text: a.text })
    ), i)));

  (S.skills || []).forEach((g, i) => $("#skillGrid").append(reveal(
    el("div", { class: "skill" },
      el("h3", { text: g.group }),
      el("ul", {}, g.items.map((x) => el("li", { text: x })))
    ), i)));

  /* ---------- gallery ---------- */
  const mas = $("#masonry");
  let galleryList = MEDIA;

  function renderGallery(cat) {
    galleryList = cat === "all" ? MEDIA : byCat(cat);
    mas.replaceChildren();

    galleryList.forEach((m, idx) => {
      const tile = el("button", {
        class: "tile",
        type: "button",
        "aria-label": `Open ${m.title}`,
        onclick: () => openLightbox(galleryList, idx)
      });

      tile.append(mediaPreview(m));

      if (m.type === "video") {
        tile.append(el("span", { class: "play" }));
      }
      if (m.type === "model") {
        tile.append(el("span", { class: "media-type-label", text: "3D MODEL" }));
      }

      tile.append(
        el("span", { class: "tile-cap" },
          el("b", { text: m.title }),
          el("span", { text: catLabel(m.category) })
        )
      );

      mas.append(tile);
    });

    if (!galleryList.length) {
      mas.append(el("p", { class: "empty", text: "Nothing here yet. Add photos to the media folder." }));
    }
  }

  const cats = [...new Set([...Object.keys(S.categories || {}), ...MEDIA.map((m) => m.category)])].filter((c) => byCat(c).length);
  chipRow(
    $("#galleryChips"),
    [["all", "All", MEDIA.length], ...cats.map((c) => [c, catLabel(c), byCat(c).length])],
    renderGallery
  );
  renderGallery("all");

  /* ---------- lightbox (a <dialog>, so it stacks above the project modal) ---------- */
  const lb = $("#lb"), stage = $("#lbStage"), cap = $("#lbCap");
  let lbList = [], lbI = 0;

  function paint() {
    const m = lbList[lbI];
    stage.replaceChildren();

    if (m.type === "video") {
      stage.append(el("video", {
        src: m.src,
        poster: m.poster || null,
        controls: true,
        autoplay: true,
        playsinline: true,
        loop: true
      }));
    } else if (m.type === "pdf") {
      stage.append(el("iframe", {
        class: "pdf-viewer",
        src: m.src,
        title: m.title || "PDF document"
      }));
    } else if (m.type === "model") {
      stage.append(el("model-viewer", {
        src: m.src,
        "camera-controls": true,
        "auto-rotate": true,
        "shadow-intensity": "1",
        exposure: "1",
        alt: m.alt || m.title || "3D model"
      }));
    } else {
      stage.append(el("img", { src: m.src, alt: m.alt || m.title || "" }));
    }

    cap.replaceChildren(
      el("b", { text: m.title }),
      el("span", { text: [m.caption, `${lbI + 1} / ${lbList.length}`].filter(Boolean).join("  ·  ") })
    );

    const multi = lbList.length > 1;
    $("#lbPrev").hidden = $("#lbNext").hidden = !multi;
  }

  function openLightbox(list, i) {
    lbList = list;
    lbI = i;
    paint();
    if (!lb.open) lb.showModal();
  }

  const go = (d) => {
    lbI = (lbI + d + lbList.length) % lbList.length;
    paint();
  };

  $("#lbPrev").onclick = () => go(-1);
  $("#lbNext").onclick = () => go(1);
  $("#lbClose").onclick = () => lb.close();
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target === stage) lb.close(); });
  lb.addEventListener("close", () => stage.replaceChildren());
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  });

  let sx = 0;
  lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    const d = e.changedTouches[0].clientX - sx;
    if (Math.abs(d) > 60) go(d < 0 ? 1 : -1);
  });

  /* ---------- contact ---------- */
  $("#mailText").textContent = S.email;
  $("#mailLink").href = "mailto:" + S.email;
  $("#copyMail").addEventListener("click", async (e) => {
    const b = e.currentTarget;
    try {
      await navigator.clipboard.writeText(S.email);
      b.textContent = "Copied ✓";
    } catch {
      b.textContent = S.email;
    }
    setTimeout(() => (b.textContent = "Copy email"), 1800);
  });

  const links = [
    ["LinkedIn", S.linkedin],
    ["GitHub", S.github],
    ["CV (PDF)", S.docs?.cv, true],
    ["Technical portfolio (PDF)", S.docs?.portfolio, true]
  ].filter((l) => l[1]);

  links.forEach(([t, h, dl]) => $("#linkList").append(el("li", {},
    el("a", {
      class: "btn",
      href: h,
      target: dl ? null : "_blank",
      rel: dl ? null : "noopener",
      download: dl || null
    }, t, dl ? " ↓" : " ↗")
  )));

  /* ---------- nav, gauge, reveal ---------- */
  const bar = $("#bar"), nav = $("#nav"), burger = $("#burger");

  burger.addEventListener("click", () => {
    const o = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", o);
  });
  nav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  const phases = [[0, "LIFTOFF"], [0.03, "ASCENT"], [0.25, "MAX-Q"], [0.45, "STAGING"], [0.65, "MECO"], [0.85, "COAST"], [0.985, "KÁRMÁN LINE"]];
  const secs = ["about", "experience", "projects", "gallery", "contact"].map((id) => $("#" + id));
  let ticking = false;

  function onScroll() {
    ticking = false;
    bar.classList.toggle("solid", scrollY > 24);
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    const h = $(".gauge-track").clientHeight;
    $("#gaugeMarker").style.top = p * h + "px";
    $("#gaugeFill").style.height = p * h + "px";
    $("#gaugeAlt").textContent = (p * 100).toFixed(1);
    $("#gaugePhase").textContent = phases.filter((x) => p >= x[0]).pop()[1];

    let cur = null;
    secs.forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = s.id; });
    $$("a", nav).forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + cur));
  }

  addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal").forEach((n) => io.observe(n));
})();