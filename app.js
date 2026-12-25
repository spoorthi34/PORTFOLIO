/* ==========================================================================
   SPOORTHI K P — PORTFOLIO INTERACTIONS & ANIMATIONS
   ========================================================================== */
(() => {
  "use strict";
  const cfg = window.PORTFOLIO_CONFIG;
  if (!cfg) return;

  const STORAGE_KEY = "spoorthi_client_registrations_v1";
  const THEME_KEY = "spoorthi_portfolio_theme";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const escapeHtml = (str = "") =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ------------------------------------------------------------------------
     1. THEME TOGGLE (Dark obsidian lime / crisp light)
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const themeBtn = $("#theme-toggle");
  const themeIcon = $("#theme-icon");

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    if (themeIcon) {
      themeIcon.innerHTML =
        theme === "light"
          ? `<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>`
          : `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;
    }
  }
  applyTheme(localStorage.getItem(THEME_KEY) || "dark");
  themeBtn?.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  /* ------------------------------------------------------------------------
     2. MOBILE MENU & SCROLL PROGRESS + SLIDING NAVBAR PILL
     ------------------------------------------------------------------------ */
  const mobileBtn = $("#mobile-menu-btn");
  const mobileNav = $("#mobile-nav");
  mobileBtn?.addEventListener("click", () => mobileNav.classList.toggle("open"));
  $$("#mobile-nav a").forEach((a) =>
    a.addEventListener("click", () => mobileNav.classList.remove("open"))
  );

  const progressBar = $("#scroll-progress");
  const navbar = $("#navbar");
  const navLinks = $$(".nav-link");
  const navPillBg = $("#nav-pill-bg");
  const navLinksWrap = $("#nav-links");

  function moveNavPill(link) {
    if (!link || !navPillBg || !navLinksWrap) return;
    const wrapRect = navLinksWrap.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    if (!linkRect.width) return;
    navPillBg.style.width = `${linkRect.width}px`;
    navPillBg.style.transform = `translateX(${linkRect.left - wrapRect.left}px)`;
    navPillBg.style.opacity = "1";
  }

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) progressBar.style.width = `${(scrollTop / maxScroll) * 100}%`;
    navbar?.classList.toggle("scrolled", scrollTop > 40);

    let current = "";
    navLinks.forEach((link) => {
      const id = link.dataset.section;
      const sec = document.getElementById(id);
      if (sec && scrollTop >= sec.offsetTop - 220) current = id;
    });
    navLinks.forEach((link) => {
      const isActive = link.dataset.section === current;
      link.classList.toggle("active", isActive);
      if (isActive) moveNavPill(link);
    });
    if (!current && navPillBg) navPillBg.style.opacity = "0";
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI);
  setTimeout(updateScrollUI, 120);

  /* ------------------------------------------------------------------------
     3. HERO INTERACTIVE CONSTELLATION CANVAS + CLICK RIPPLES
     ------------------------------------------------------------------------ */
  function initConstellation() {
    const canvas = $("#constellation-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999, active: false };
    const ripples = [];
    const labels = cfg.floatingLabels || [];
    let nodes = [];

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(68, Math.max(30, Math.floor((width * height) / 18000)));
      nodes = Array.from({ length: targetCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 2 + 1.4,
        label: i < labels.length ? labels[i] : "",
        pulse: Math.random() * Math.PI * 2,
      }));
    }

    resize();
    window.addEventListener("resize", resize);

    const hero = canvas.parentElement;
    hero.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    });
    hero.addEventListener("mouseleave", () => (mouse.active = false));
    hero.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      const rect = canvas.getBoundingClientRect();
      const rx = e.clientX - rect.left;
      const ry = e.clientY - rect.top;
      ripples.push({ x: rx, y: ry, r: 0, alpha: 0.7 });
      nodes.forEach((n) => {
        const dx = n.x - rx;
        const dy = n.y - ry;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 240) {
          const force = (1 - dist / 240) * 3.4;
          n.vx += (dx / dist) * force;
          n.vy += (dy / dist) * force;
        }
      });
    });

    function draw() {
      const isLight = htmlEl.getAttribute("data-theme") === "light";
      const accentRGB = isLight ? "77, 124, 15" : "200, 255, 46";
      ctx.clearRect(0, 0, width, height);

      // Click ripple waves
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 5.5;
        rp.alpha -= 0.014;
        if (rp.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${accentRGB}, ${rp.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Move nodes
      for (const n of nodes) {
        if (!reduced) {
          n.x += n.vx;
          n.y += n.vy;
          n.vx *= 0.996;
          n.vy *= 0.996;
          const speed = Math.hypot(n.vx, n.vy);
          if (speed < 0.16) {
            n.vx += (Math.random() - 0.5) * 0.05;
            n.vy += (Math.random() - 0.5) * 0.05;
          }
          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          if (n.y > height + 10) n.y = -10;
          n.pulse += 0.03;
        }

        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180 && dist > 1) {
            n.x += (dx / dist) * 0.35;
            n.y += (dy / dist) * 0.35;
          }
        }
      }

      // Connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 145) {
            const alpha = (1 - d / 145) * (isLight ? 0.22 : 0.26);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${accentRGB}, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
        if (mouse.active) {
          const a = nodes[i];
          const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (dm < 190) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${accentRGB}, ${(1 - dm / 190) * 0.45})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Nodes & labels
      ctx.font = '500 10.5px "JetBrains Mono", monospace';
      for (const n of nodes) {
        const glow = 0.65 + Math.sin(n.pulse) * 0.3;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${accentRGB}, ${glow})`;
        ctx.fill();

        if (n.label) {
          const inTextZone = width > 720 && n.x < width * 0.56 && n.y > height * 0.16 && n.y < height * 0.86;
          if (!inTextZone) {
            ctx.fillStyle = isLight ? "rgba(16, 23, 18, 0.48)" : "rgba(220, 234, 218, 0.52)";
            ctx.fillText(n.label, n.x + 8, n.y + 3);
          }
        }
      }

      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }
  initConstellation();

  /* ------------------------------------------------------------------------
     4. CYCLING TERMINAL ROLE TYPEWRITER
     ------------------------------------------------------------------------ */
  function initTypewriter() {
    const el = $("#typing-role");
    const roles = cfg.owner.terminalRoles || [];
    if (!el || !roles.length) return;
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function tick() {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          return setTimeout(tick, 1900);
        }
        return setTimeout(tick, 52);
      } else {
        charIdx--;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          return setTimeout(tick, 320);
        }
        return setTimeout(tick, 28);
      }
    }
    setTimeout(tick, 1600);
  }
  initTypewriter();

  /* ------------------------------------------------------------------------
     5. CURSOR HALO, MAGNETIC BUTTONS & CARD SPOTLIGHT TILT
     ------------------------------------------------------------------------ */
  const halo = $("#cursor-halo");
  if (halo && window.matchMedia("(hover: hover)").matches) {
    let hx = -100, hy = -100, tx = -100, ty = -100;
    document.addEventListener("mousemove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      halo.classList.add("visible");
    });
    document.addEventListener("mouseleave", () => halo.classList.remove("visible"));
    document.addEventListener("mouseover", (e) => {
      halo.classList.toggle("hovering", !!e.target.closest("a, button, .skill-pill, .room-pin, .room-item, .service-chip"));
    });
    function animHalo() {
      hx += (tx - hx) * 0.16;
      hy += (ty - hy) * 0.16;
      halo.style.left = `${hx}px`;
      halo.style.top = `${hy}px`;
      requestAnimationFrame(animHalo);
    }
    requestAnimationFrame(animHalo);
  }

  // Spotlight radial hover on cards
  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });

  // Magnetic button pull
  $$(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const y = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });

  /* ------------------------------------------------------------------------
     6. IMPACT VISUALS (PULSE BARS, DOT MATRIX, RING, COUNTERS)
     ------------------------------------------------------------------------ */
  const pulseBars = $("#pulse-bars");
  if (pulseBars) {
    for (let i = 0; i < 39; i++) {
      const s = document.createElement("span");
      s.className = "lit";
      s.style.animationDelay = `${(i % 13) * 0.11}s`;
      pulseBars.appendChild(s);
    }
  }

  const dotMatrix = $("#dot-matrix");
  if (dotMatrix) {
    const litCount = 96; // 9.56 / 10 -> ~96%
    for (let i = 0; i < 100; i++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      if (i < litCount) {
        const tier = i % 3 === 0 ? "lit-3" : i % 2 === 0 ? "lit-2" : "lit-1";
        cell.dataset.lit = tier;
        cell.style.transitionDelay = `${(i % 20) * 18}ms`;
      }
      dotMatrix.appendChild(cell);
    }
  }

  function animateCounter(el) {
    const target = parseFloat(el.dataset.target || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const dur = 1350;
    const start = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");

        // Trigger nested counters once
        $$(".counter", entry.target).forEach((c) => {
          if (!c.dataset.done) {
            c.dataset.done = "1";
            animateCounter(c);
          }
        });

        // Impact ring
        if ($("#impact-ring", entry.target)) {
          $("#impact-ring").style.strokeDashoffset = String(314 * (1 - 0.65));
        }

        // Dot matrix ripple
        if ($("#dot-matrix", entry.target)) {
          $$("#dot-matrix .cell").forEach((c) => {
            if (c.dataset.lit) c.classList.add(c.dataset.lit);
          });
        }

        // Journey curve glow draw
        if ($("#journey-curve-glow", entry.target)) {
          $("#journey-curve-glow").style.strokeDashoffset = "0";
        }
      });
    },
    { threshold: 0.16 }
  );

  $$(".reveal").forEach((el) => revealObserver.observe(el));

  /* ------------------------------------------------------------------------
     7. 02 / SYSTEMS I'VE BUILT + LIVE ANIMATED REQUEST FLOW
     ------------------------------------------------------------------------ */
  const sysTabsWrap = $("#systems-tabs");
  const pipelineEl = $("#pipeline");
  const packetEl = $("#pipe-packet");
  const pipeLogText = $("#pipe-log-text");
  const stageBody = $("#stage-body");
  const replayBtn = $("#replay-flow-btn");

  let activeSysIdx = 0;
  let flowTimer = null;
  let flowStep = 0;

  function renderHackathons() {
    const grid = $("#hack-grid");
    if (!grid) return;
    grid.innerHTML = cfg.hackathons
      .map(
        (h) => `
        <article class="card hack-card reveal">
          <div class="hack-card-top">
            <span class="hack-card-title">${escapeHtml(h.name)}</span>
            <span class="hack-card-date">${escapeHtml(h.date)}</span>
          </div>
          <p>${escapeHtml(h.desc)}</p>
          <span class="hack-badge">${escapeHtml(h.badge)}</span>
        </article>`
      )
      .join("");
    $$("#hack-grid .reveal").forEach((el) => revealObserver.observe(el));
  }
  renderHackathons();

  function runFlow(sys) {
    clearTimeout(flowTimer);
    flowStep = 0;
    const nodeEls = $$(".pipe-node", pipelineEl);

    function step() {
      nodeEls.forEach((n, idx) => {
        n.classList.toggle("active", idx === flowStep);
        n.classList.toggle("passed", idx < flowStep);
      });

      if (packetEl && nodeEls[flowStep]) {
        const pipeRect = pipelineEl.getBoundingClientRect();
        const nodeRect = nodeEls[flowStep].getBoundingClientRect();
        packetEl.style.left = `${nodeRect.left - pipeRect.left + nodeRect.width / 2}px`;
      }

      if (pipeLogText && sys.nodes[flowStep]) {
        pipeLogText.textContent = `[Step ${flowStep + 1}/4] ${sys.nodes[flowStep].log}`;
      }

      flowStep = (flowStep + 1) % sys.nodes.length;
      flowTimer = setTimeout(step, flowStep === 0 ? 2200 : 1450);
    }
    step();
  }

  function selectSystem(idx) {
    activeSysIdx = idx;
    const sys = cfg.systems[idx];
    $$(".sys-tab", sysTabsWrap).forEach((t, i) => t.classList.toggle("active", i === idx));

    stageBody?.classList.add("switching");
    setTimeout(() => {
      $("#sys-tag").textContent = sys.tag;
      $("#sys-title").textContent = sys.title;
      $("#sys-subtitle").textContent = sys.subtitle;
      $("#sys-desc").textContent = sys.description;
      $("#sys-bullets").innerHTML = sys.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("");
      $("#sys-stack").innerHTML = sys.stack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join("");
      stageBody?.classList.remove("switching");
    }, 180);

    // Rebuild nodes keeping packet element
    $$(".pipe-node", pipelineEl).forEach((el) => el.remove());
    sys.nodes.forEach((n, i) => {
      const div = document.createElement("div");
      div.className = "pipe-node";
      div.innerHTML = `
        <div class="node-idx">0${i + 1}</div>
        <div class="node-title">${escapeHtml(n.title)}</div>
        <div class="node-sub">${escapeHtml(n.sub)}</div>
      `;
      pipelineEl.appendChild(div);
    });

    requestAnimationFrame(() => runFlow(sys));
  }

  if (sysTabsWrap) {
    sysTabsWrap.innerHTML = cfg.systems
      .map(
        (s, i) => `
        <button type="button" class="sys-tab ${i === 0 ? "active" : ""}" data-idx="${i}">
          <span>${s.index}</span>
          <span>${escapeHtml(s.tab)}</span>
        </button>`
      )
      .join("");
    $$(".sys-tab", sysTabsWrap).forEach((btn) =>
      btn.addEventListener("click", () => selectSystem(Number(btn.dataset.idx)))
    );
    selectSystem(0);
  }

  replayBtn?.addEventListener("click", () => {
    replayBtn.classList.remove("spinning");
    void replayBtn.offsetWidth;
    replayBtn.classList.add("spinning");
    runFlow(cfg.systems[activeSysIdx]);
  });

  /* ------------------------------------------------------------------------
     8. 03 / JOURNEY CURVED TIMELINE
     ------------------------------------------------------------------------ */
  const journeyCards = $("#journey-cards");
  const orbCoords = [
    { cx: 166, cy: 78 },
    { cx: 500, cy: 22 },
    { cx: 834, cy: 78 },
  ];

  function selectJourney(idx) {
    const j = cfg.journey[idx];
    $$(".j-node-card", journeyCards).forEach((c, i) => c.classList.toggle("active", i === idx));
    $("#j-meta").textContent = `${j.period} · ${j.location}`;
    $("#j-title").textContent = `${j.role} @ ${j.org}`;
    $("#j-badge").textContent = j.badge;
    $("#j-desc").textContent = j.description;
    $("#j-bullets").innerHTML = j.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("");
    $("#j-stack").innerHTML = j.stack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join("");

    const orb = $("#journey-orb");
    if (orb && orbCoords[idx]) {
      orb.setAttribute("cx", String(orbCoords[idx].cx));
      orb.setAttribute("cy", String(orbCoords[idx].cy));
    }
  }

  if (journeyCards) {
    journeyCards.innerHTML = cfg.journey
      .map(
        (j, i) => `
        <button type="button" class="j-node-card ${i === 2 ? "active" : ""}" data-idx="${i}">
          <div class="j-node-label">${escapeHtml(j.label)}</div>
          <div class="j-node-org">${escapeHtml(j.org)}</div>
          <div class="j-node-role">${escapeHtml(j.role)}</div>
          <div class="j-node-date">${escapeHtml(j.period)}</div>
        </button>`
      )
      .join("");
    $$(".j-node-card", journeyCards).forEach((btn) =>
      btn.addEventListener("click", () => selectJourney(Number(btn.dataset.idx)))
    );
    selectJourney(2);
  }

  /* ------------------------------------------------------------------------
     9. 04 / SKILLS MATRIX WITH RECEIPTS
     ------------------------------------------------------------------------ */
  const tierLabels = {
    prod: "Primary / Production",
    proj: "Project-proven",
    cert: "Certified",
    core: "Core / Working",
  };
  const skillsMatrix = $("#skills-matrix");

  function inspectSkill(item, pillEl) {
    $$(".skill-pill").forEach((p) => p.classList.remove("active"));
    pillEl?.classList.add("active");
    $("#insp-name").textContent = item.name;
    $("#insp-tier").innerHTML = `<span class="tier-dot tier-${item.tier}"></span><span>${tierLabels[item.tier] || "Verified"} · ${item.level}%</span>`;
    $("#insp-where").textContent = item.where;
    $("#insp-meter").style.width = `${item.level}%`;
  }

  if (skillsMatrix) {
    skillsMatrix.innerHTML = cfg.skills
      .map(
        (group) => `
        <div class="skill-group">
          <div class="skill-group-label">${escapeHtml(group.category)}</div>
          <div class="skill-pills">
            ${group.items
              .map(
                (item) => `
                <button type="button" class="skill-pill" data-skill='${escapeHtml(JSON.stringify(item))}'>
                  <span class="tier-dot tier-${item.tier}"></span>
                  <span>${escapeHtml(item.name)}</span>
                </button>`
              )
              .join("")}
          </div>
        </div>`
      )
      .join("");

    $$(".skill-pill", skillsMatrix).forEach((pill, i) => {
      const data = JSON.parse(pill.dataset.skill);
      pill.addEventListener("mouseenter", () => inspectSkill(data, pill));
      pill.addEventListener("click", () => inspectSkill(data, pill));
      if (i === 0) inspectSkill(data, pill);
    });
  }

  /* ------------------------------------------------------------------------
     10. 05 / THE ROOM (TRUE 3D ORBIT DIORAMA + INSTANT POPUP CALLOUT)
     ------------------------------------------------------------------------ */
  const roomGroupsWrap = $("#room-groups");
  const roomCallout = $("#room-callout");
  const roomStage = $("#room-svg-stage");
  const roomWorld = $("#room-3d-world");
  const roomResetBtn = $("#room-reset-btn");

  const flatRoomItems = [];
  cfg.roomGroups.forEach((g) => {
    g.items.forEach((item) => {
      flatRoomItems.push({ ...item, groupTitle: g.title, dot: g.dot });
    });
  });
  let currentRoomPin = 1;

  // 3D Orbit Camera
  let camPitch = 60;
  let camYaw = -42;
  let isDragging3D = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragMoved = false;

  function apply3DCamera() {
    if (!roomWorld) return;
    roomWorld.style.transform = `translateY(62px) rotateX(${camPitch}deg) rotateZ(${camYaw}deg)`;
    // Billboard every pin so numbers always face the camera sharply!
    $$(".r3d-pin", roomWorld).forEach((pinEl) => {
      const x = pinEl.dataset.x || 0;
      const y = pinEl.dataset.y || 0;
      const z = pinEl.dataset.z || 0;
      pinEl.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateZ(${-camYaw}deg) rotateX(${-camPitch}deg)`;
    });
  }
  apply3DCamera();

  if (roomStage && roomWorld) {
    roomStage.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".r3d-pin") || e.target.closest(".room-callout")) return;
      isDragging3D = true;
      dragMoved = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      roomStage.classList.add("dragging");
      roomStage.setPointerCapture?.(e.pointerId);
    });
    roomStage.addEventListener("pointermove", (e) => {
      if (!isDragging3D) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (Math.hypot(dx, dy) > 4) dragMoved = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      camYaw = Math.max(-72, Math.min(-12, camYaw - dx * 0.35));
      camPitch = Math.max(44, Math.min(72, camPitch - dy * 0.28));
      apply3DCamera();
    });
    const endDrag = () => {
      isDragging3D = false;
      roomStage.classList.remove("dragging");
    };
    roomStage.addEventListener("pointerup", endDrag);
    roomStage.addEventListener("pointercancel", endDrag);
  }

  roomResetBtn?.addEventListener("click", () => {
    camPitch = 60;
    camYaw = -42;
    apply3DCamera();
  });

  function positionRoomCallout(pin) {
    if (!roomCallout || !roomStage) return;
    const pinEl = $(`.room-pin[data-pin="${pin}"]`);
    if (!pinEl) return;
    const stageRect = roomStage.getBoundingClientRect();
    const pinRect = pinEl.getBoundingClientRect();
    if (!stageRect.width || !stageRect.height) return;

    const cardW = Math.min(296, stageRect.width - 24);
    const cardH = Math.max(150, roomCallout.offsetHeight || 168);
    const px = pinRect.left - stageRect.left + pinRect.width / 2;
    const py = pinRect.top - stageRect.top + pinRect.height / 2;

    let cx = px < stageRect.width * 0.5 ? px + cardW * 0.52 : px - cardW * 0.52;
    let cy = py < stageRect.height * 0.5 ? py + cardH * 0.45 : py - cardH * 0.45;
    cx = Math.max(cardW / 2 + 12, Math.min(stageRect.width - cardW / 2 - 12, cx));
    cy = Math.max(cardH / 2 + 12, Math.min(stageRect.height - cardH / 2 - 12, cy));

    roomCallout.style.left = `${cx}px`;
    roomCallout.style.top = `${cy}px`;
  }

  function renderRoomCallout(pin, show = true) {
    const info = flatRoomItems.find((i) => i.pin === Number(pin));
    if (!info || !roomCallout) return;
    currentRoomPin = info.pin;

    $("#callout-dot").style.background = info.dot;
    $("#callout-dot").style.boxShadow = `0 0 8px ${info.dot}`;
    $("#callout-cat").textContent = `${info.groupTitle} · ${info.year || ""}`;
    $("#callout-title").textContent = info.title;
    $("#callout-sub").textContent = info.sub;
    $("#callout-story").textContent = info.story || "";
    $("#callout-badge").textContent = info.badge || "Highlight";
    $("#callout-counter").textContent = `${info.pin} / ${flatRoomItems.length}`;
    roomCallout.style.borderColor = `${info.dot}70`;

    if (show) {
      roomCallout.classList.remove("hidden");
      positionRoomCallout(info.pin);
      roomCallout.classList.remove("pop");
      void roomCallout.offsetWidth;
      roomCallout.classList.add("pop");
    } else {
      roomCallout.classList.add("hidden");
    }
  }

  function activatePin(pin, showCard = true) {
    $$(".room-pin").forEach((p) => p.classList.toggle("active", p.dataset.pin === String(pin)));
    $$(".room-item").forEach((item) => item.classList.toggle("active", item.dataset.pin === String(pin)));
    renderRoomCallout(pin, showCard);
  }

  if (roomGroupsWrap) {
    roomGroupsWrap.innerHTML = cfg.roomGroups
      .map(
        (g) => `
        <div class="card room-group-card reveal">
          <div class="room-group-title">
            <span class="tier-dot" style="background:${g.dot};box-shadow:0 0 8px ${g.dot}"></span>
            <span>${escapeHtml(g.title)}</span>
          </div>
          ${g.items
            .map(
              (item) => `
              <div class="room-item ${item.pin === 1 ? "active" : ""}" data-pin="${item.pin}">
                <span class="room-item-num">${item.pin}</span>
                <div>
                  <div class="room-item-title">${escapeHtml(item.title)}</div>
                  <div class="room-item-sub">${escapeHtml(item.sub)}</div>
                </div>
              </div>`
            )
            .join("")}
        </div>`
      )
      .join("");

    $$("#room-groups .reveal").forEach((el) => revealObserver.observe(el));

    // Direct instant popup on click (no jarring scroll jump!)
    $$(".room-item").forEach((item) => {
      item.addEventListener("click", () => activatePin(item.dataset.pin, true));
    });
    $$(".room-pin").forEach((pin) => {
      pin.addEventListener("click", (e) => {
        e.stopPropagation();
        activatePin(pin.dataset.pin, true);
      });
    });

    // Click empty room area (not drag) to dismiss popup
    roomStage?.addEventListener("click", (e) => {
      if (dragMoved || e.target.closest(".room-pin") || e.target.closest(".room-callout")) return;
      roomCallout?.classList.add("hidden");
    });

    $("#callout-close")?.addEventListener("click", (e) => {
      e.stopPropagation();
      roomCallout?.classList.add("hidden");
    });
    $("#callout-prev")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const next = currentRoomPin <= 1 ? flatRoomItems.length : currentRoomPin - 1;
      activatePin(next, true);
    });
    $("#callout-next")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const next = currentRoomPin >= flatRoomItems.length ? 1 : currentRoomPin + 1;
      activatePin(next, true);
    });
    window.addEventListener("resize", () => {
      if (roomCallout && !roomCallout.classList.contains("hidden")) {
        positionRoomCallout(currentRoomPin);
      }
    });
    renderRoomCallout(1, false);
  }

  /* ------------------------------------------------------------------------
     11. 06 / SERVICES & CLIENT REGISTRATION PORTAL (NO LINKEDIN REQUIRED)
     ------------------------------------------------------------------------ */
  const iconMap = {
    cpu: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
    globe: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    database: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
  };

  const servicesGrid = $("#services-grid");
  const serviceChipsWrap = $("#service-chips");
  const allChipOptions = [
    ...cfg.services.map((s) => s.title),
    "AI Agents / Data Automation Add-on",
  ];
  const defaultService = cfg.services[1]?.title || cfg.services[0]?.title || "Full Stack Web Development";
  const selectedServices = new Set([defaultService]);

  function syncServiceSelectionUI() {
    $$(".service-chip").forEach((chip) => {
      chip.classList.toggle("selected", selectedServices.has(chip.dataset.service));
    });
    $$(".service-card").forEach((card) => {
      card.classList.toggle("selected", selectedServices.has(card.dataset.service));
    });
  }

  if (servicesGrid) {
    servicesGrid.innerHTML = cfg.services
      .map(
        (s, i) => `
        <article class="service-card reveal reveal-delay-${i + 1}" data-service="${escapeHtml(s.title)}">
          <div>
            <div class="service-top">
              <div class="service-icon">${iconMap[s.icon] || iconMap.cpu}</div>
              <span class="service-idx">SERVICE ${s.index}</span>
            </div>
            <h3>${escapeHtml(s.title)}</h3>
            <p class="service-tagline">${escapeHtml(s.tagline)}</p>
            <ul class="service-list">
              ${s.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
            <div class="tag-row">
              ${s.stack.map((st) => `<span class="tag">${escapeHtml(st)}</span>`).join("")}
            </div>
          </div>
          <div>
            <div class="service-meta">
              <span>TYPICAL DELIVERY</span>
              <strong style="color:var(--accent)">${escapeHtml(s.turnaround)}</strong>
            </div>
            <button type="button" class="btn btn-primary service-select-btn" data-select-service="${escapeHtml(s.title)}">
              <span>Register for this service →</span>
            </button>
          </div>
        </article>`
      )
      .join("");
    $$("#services-grid .reveal").forEach((el) => revealObserver.observe(el));

    $$("[data-select-service]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedServices.add(btn.dataset.selectService);
        syncServiceSelectionUI();
        $("#register")?.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => $("#reg-name")?.focus({ preventScroll: true }), 480);
        showToast(`Selected: ${btn.dataset.selectService}`);
      });
    });
  }

  if (serviceChipsWrap) {
    serviceChipsWrap.innerHTML = allChipOptions
      .map(
        (name) => `
        <button type="button" class="service-chip" data-service="${escapeHtml(name)}">
          <span>${escapeHtml(name)}</span>
        </button>`
      )
      .join("");
    $$(".service-chip", serviceChipsWrap).forEach((chip) => {
      chip.addEventListener("click", () => {
        const s = chip.dataset.service;
        if (selectedServices.has(s)) selectedServices.delete(s);
        else selectedServices.add(s);
        syncServiceSelectionUI();
      });
    });
    syncServiceSelectionUI();
  }

  // Confetti burst
  function launchConfetti() {
    const canvas = $("#confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#c8ff2e", "#22d3ee", "#ffffff", "#60a5fa", "#a3e635"];
    const pieces = Array.from({ length: 90 }, () => ({
      x: canvas.width / 2,
      y: canvas.height * 0.45,
      vx: (Math.random() - 0.5) * 14,
      vy: Math.random() * -12 - 4,
      size: Math.random() * 7 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 12,
      life: 1,
    }));
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.36;
        p.rot += p.vr;
        p.life -= 0.012;
        if (p.life > 0) {
          alive = true;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.globalAlpha = p.life;
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      }
      if (alive) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  function loadRegistrations() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveRegistration(entry) {
    const list = loadRegistrations();
    list.unshift(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    updateSavedCount();
  }

  function updateSavedCount() {
    const el = $("#saved-count");
    if (el) el.textContent = String(loadRegistrations().length);
  }
  updateSavedCount();

  function formatBriefText(entry) {
    return [
      `Client Project Registration — ${entry.refId}`,
      `========================================`,
      `Client: ${entry.name}`,
      `Email: ${entry.email}`,
      `Phone/WhatsApp: ${entry.phone}`,
      `Preferred Channel: ${entry.preferredChannel}`,
      `Services: ${entry.services.join(", ")}`,
      `Timeline: ${entry.timeline}`,
      `Budget: ${entry.projectType}`,
      `Project Title: ${entry.projectTitle}`,
      ``,
      `Requirements:`,
      entry.details,
      ``,
      `Submitted: ${entry.createdAt}`,
    ].join("\n");
  }

  const budgetModeSelect = $("#reg-budget-mode");
  const customBudgetWrap = $("#custom-budget-wrap");
  const customBudgetInput = $("#reg-budget-custom");
  budgetModeSelect?.addEventListener("change", () => {
    const showCustom = budgetModeSelect.value === "Specify my budget";
    if (customBudgetWrap) customBudgetWrap.style.display = showCustom ? "flex" : "none";
    if (showCustom) customBudgetInput?.focus();
  });

  const backend = cfg.registrationBackend || {};
  const statusPill = $("#backend-status-pill");
  const statusText = $("#backend-status-text");
  let backendOnline = false;

  async function probeBackendHealth() {
    if (!statusPill || !statusText || backend.provider !== "api" || !backend.healthEndpoint) return;
    if (window.location.protocol === "file:") {
      statusPill.classList.add("backend-offline");
      statusText.textContent = "LOCAL MODE · EMAIL & WHATSAPP DISPATCH";
      return;
    }
    try {
      const res = await fetch(backend.healthEndpoint, { method: "GET", headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error("not ok");
      const info = await res.json();
      backendOnline = true;
      statusPill.classList.remove("backend-offline");
      statusPill.classList.add("backend-online");
      const storeLabel = (info.storage || "api").toUpperCase();
      statusText.textContent = `BACKEND ONLINE (${storeLabel}) · NO LINKEDIN NEEDED`;
    } catch {
      backendOnline = false;
      statusPill.classList.add("backend-offline");
      statusText.textContent = "OFFLINE FALLBACK · LOCAL + EMAIL / WHATSAPP";
    }
  }
  probeBackendHealth();

  const form = $("#client-reg-form");
  const errorBox = $("#reg-error");
  const successBox = $("#reg-success");
  const syncStatusEl = $("#reg-sync-status");
  let lastBriefText = "";

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorBox.classList.remove("show");

    const services = Array.from(selectedServices);
    const name = $("#reg-name").value.trim();
    const email = $("#reg-email").value.trim();
    const phone = $("#reg-phone").value.trim();
    const projectTitle = $("#reg-title").value.trim();
    const details = $("#reg-details").value.trim();

    if (!services.length) {
      errorBox.textContent = "Please select at least one service (Custom Software, Full Stack Web, or Database Development).";
      return errorBox.classList.add("show");
    }
    if (!name || !email || !phone || !projectTitle || !details) {
      errorBox.textContent = "Please complete all required fields marked with *.";
      return errorBox.classList.add("show");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorBox.textContent = "Please enter a valid email address.";
      return errorBox.classList.add("show");
    }

    const resolvedBudget =
      budgetModeSelect?.value === "Specify my budget"
        ? (customBudgetInput?.value.trim() || "Let's discuss")
        : "Let's discuss";

    let refId = `SKP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const entry = {
      refId,
      services,
      name,
      email,
      phone,
      timeline: $("#reg-timeline").value,
      projectType: resolvedBudget,
      budget: resolvedBudget,
      preferredChannel: $("#reg-contact-pref").value,
      projectTitle,
      details,
      createdAt: new Date().toLocaleString(),
      synced: false,
      storage: "local",
    };

    const submitBtn = $("#reg-submit-btn");
    submitBtn.disabled = true;
    submitBtn.textContent = "Registering...";

    let syncMessage = "Saved in browser · Send via Email or WhatsApp below.";
    let isSynced = false;

    if (backend.endpoint && backend.provider !== "none" && window.location.protocol !== "file:") {
      try {
        const isWeb3 = backend.provider === "web3forms" || !!backend.web3formsAccessKey;
        const payload = isWeb3
          ? {
              access_key: backend.web3formsAccessKey,
              subject: `New Client Registration: ${refId}`,
              ...entry,
              services: services.join(", "),
            }
          : {
              ...entry,
              services,
            };

        const res = await fetch(backend.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });

        if (res.ok) {
          const data = await res.json().catch(() => ({}));
          if (data.refId) {
            refId = data.refId;
            entry.refId = refId;
          }
          if (data.createdAt) entry.createdAt = data.createdAt;
          entry.synced = true;
          entry.storage = data.storage || backend.provider || "server";
          isSynced = true;
          syncMessage = `✓ Stored on backend (${String(entry.storage).toUpperCase()}) · Reference saved permanently`;
        } else {
          const errData = await res.json().catch(() => ({}));
          if (res.status === 400 && errData.error) {
            errorBox.textContent = errData.error;
            errorBox.classList.add("show");
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<span>Complete Client Registration</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;
            return;
          }
          syncMessage = "Backend returned an error — saved locally as backup. Please also send via Email or WhatsApp.";
        }
      } catch {
        syncMessage = "Backend unreachable — saved locally as backup. Send via Email or WhatsApp below.";
      }
    }

    saveRegistration(entry);
    lastBriefText = formatBriefText(entry);

    $("#reg-ref-id").textContent = refId;
    if (syncStatusEl) {
      syncStatusEl.textContent = syncMessage;
      syncStatusEl.classList.toggle("synced", isSynced);
    }
    const mailSubject = encodeURIComponent(`[Client Registration ${refId}] ${projectTitle}`);
    const mailBody = encodeURIComponent(lastBriefText);
    $("#dispatch-email-btn").href = `mailto:${cfg.owner.email}?subject=${mailSubject}&body=${mailBody}`;
    $("#dispatch-wa-btn").href = `https://wa.me/${cfg.owner.whatsapp}?text=${mailBody}`;

    form.style.display = "none";
    successBox.classList.add("show");
    submitBtn.disabled = false;
    submitBtn.innerHTML = `<span>Complete Client Registration</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;
    launchConfetti();
    showToast(isSynced ? `Registered on backend · ${refId}` : `Saved locally · ${refId}`);
  });

  $("#dispatch-copy-btn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(lastBriefText);
      showToast("Project brief copied to clipboard!");
    } catch {
      showToast("Copy failed — please use Email or WhatsApp.");
    }
  });

  $("#reg-new-btn")?.addEventListener("click", () => {
    form.reset();
    if (customBudgetWrap) customBudgetWrap.style.display = "none";
    successBox.classList.remove("show");
    form.style.display = "block";
    selectedServices.clear();
    selectedServices.add(defaultService);
    syncServiceSelectionUI();
  });

  /* ------------------------------------------------------------------------
     12. MODALS: SAVED REGISTRATIONS & PRINTABLE RESUME
     ------------------------------------------------------------------------ */
  const savedModal = $("#saved-modal");
  function renderSavedList() {
    const list = loadRegistrations();
    const wrap = $("#saved-list");
    if (!wrap) return;
    if (!list.length) {
      wrap.innerHTML = `<p style="color:var(--text-muted);text-align:center;padding:24px 0;">No saved registrations yet. Submit the form to test your client onboarding flow!</p>`;
      return;
    }
    wrap.innerHTML = list
      .map(
        (e) => `
        <div class="saved-entry">
          <div class="saved-entry-top">
            <span>${escapeHtml(e.refId)} · ${e.synced ? `SERVER (${escapeHtml(String(e.storage || "DB").toUpperCase())})` : "LOCAL ONLY"}</span>
            <span>${escapeHtml(e.createdAt)}</span>
          </div>
          <div style="font-weight:700;margin-bottom:2px;">${escapeHtml(e.projectTitle)}</div>
          <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:6px;">
            ${escapeHtml(e.name)} · ${escapeHtml(e.email)} · ${escapeHtml(e.phone)}
          </div>
          <div class="tag-row" style="margin-bottom:6px;">
            ${(e.services || []).map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join("")}
            <span class="tag">${escapeHtml(e.projectType || e.budget || "Custom Scope")}</span>
          </div>
          <p style="font-size:0.82rem;color:var(--text-muted);margin:0;">${escapeHtml(e.details)}</p>
        </div>`
      )
      .join("");
  }

  $("#open-saved-btn")?.addEventListener("click", () => {
    renderSavedList();
    savedModal.classList.add("open");
    savedModal.setAttribute("aria-hidden", "false");
  });
  $("#close-saved-btn")?.addEventListener("click", () => {
    savedModal.classList.remove("open");
    savedModal.setAttribute("aria-hidden", "true");
  });
  savedModal?.addEventListener("click", (e) => {
    if (e.target === savedModal) $("#close-saved-btn").click();
  });

  $("#clear-saved-btn")?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    updateSavedCount();
    renderSavedList();
    showToast("Cleared saved browser registrations.");
  });

  $("#export-csv-btn")?.addEventListener("click", () => {
    const list = loadRegistrations();
    if (!list.length) return showToast("Nothing to export yet.");
    const headers = ["Ref ID", "Date", "Name", "Email", "Phone", "Services", "Timeline", "Budget", "Channel", "Project Title", "Details"];
    const rows = list.map((e) =>
      [e.refId, e.createdAt, e.name, e.email, e.phone, (e.services || []).join(" | "), e.timeline, e.projectType || e.budget || "", e.preferredChannel, e.projectTitle, e.details]
        .map((v) => `"${String(v || "").replace(/"/g, '""')}"`)
        .join(",")
    );
    const blob = new Blob([[headers.join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "spoorthi-client-registrations.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported registrations CSV!");
  });

  // Printable Resume Modal
  const resumeModal = $("#resume-modal");
  function buildResumeSheet() {
    const sheet = $("#resume-sheet");
    if (!sheet) return;
    sheet.innerHTML = `
      <h2>${escapeHtml(cfg.owner.name)}</h2>
      <p style="margin:0 0 12px;">
        ${escapeHtml(cfg.owner.location)} · ${escapeHtml(cfg.owner.phone)} ·
        <a href="mailto:${cfg.owner.email}" style="color:var(--accent)">${cfg.owner.email}</a> ·
        ${escapeHtml(cfg.owner.linkedinLabel)} · ${escapeHtml(cfg.owner.githubLabel)}
      </p>
      <h4>Summary</h4>
      <p>${escapeHtml(cfg.owner.summary)}</p>
      <h4>Education</h4>
      ${cfg.education
        .map(
          (ed) => `<p style="margin:4px 0;"><strong>${escapeHtml(ed.school)}</strong> (${escapeHtml(ed.period)}) — ${escapeHtml(ed.degree)} · <strong>${escapeHtml(ed.score)}</strong></p>`
        )
        .join("")}
      <h4>Experience</h4>
      ${cfg.journey
        .filter((j) => j.id !== "gmu")
        .reverse()
        .map(
          (j) => `
          <p style="margin:6px 0 2px;"><strong>${escapeHtml(j.role)}</strong>, ${escapeHtml(j.org)} (${escapeHtml(j.period)} · ${escapeHtml(j.location)})</p>
          <ul>${j.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
        )
        .join("")}
      <h4>Selected Projects</h4>
      ${cfg.systems
        .slice(0, 3)
        .map(
          (p) => `
          <p style="margin:6px 0 2px;"><strong>${escapeHtml(p.title)}</strong></p>
          <ul>${p.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>
          <p style="font-size:0.78rem;margin:0 0 8px;"><em>Tech: ${escapeHtml(p.stack.join(", "))}</em></p>`
        )
        .join("")}
      <h4>Awards, Leadership &amp; Certifications</h4>
      <ul>
        ${cfg.roomGroups.flatMap((g) => g.items.map((i) => `<li><strong>${escapeHtml(i.title)}</strong> — ${escapeHtml(i.sub)}</li>`)).join("")}
      </ul>
      <h4>Services Offered</h4>
      <p>${cfg.services.map((s) => `<strong>${escapeHtml(s.title)}</strong>`).join(" · ")} — Direct registration available on portfolio.</p>
    `;
  }

  $("#open-resume-btn")?.addEventListener("click", () => {
    buildResumeSheet();
    resumeModal.classList.add("open");
    resumeModal.setAttribute("aria-hidden", "false");
  });
  $("#close-resume-btn")?.addEventListener("click", () => {
    resumeModal.classList.remove("open");
    resumeModal.setAttribute("aria-hidden", "true");
  });
  resumeModal?.addEventListener("click", (e) => {
    if (e.target === resumeModal) $("#close-resume-btn").click();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      savedModal?.classList.remove("open");
      resumeModal?.classList.remove("open");
    }
  });

  $("#year").textContent = String(new Date().getFullYear());
})();
