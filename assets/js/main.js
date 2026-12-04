/* =========================================================
   Personal info — edit these values to update the whole site.
   Leave a value empty ("") to hide that link automatically.
   ========================================================= */
const CONFIG = {
  name: "Pham Quang Huy",
  github: "https://github.com/phamquanghuy-data12",
  linkedin: "",          // e.g. "https://www.linkedin.com/in/your-profile/"
  email: "",             // e.g. "you@gmail.com"
  resume: "",            // e.g. "assets/Pham_Quang_Huy_Resume.pdf"
};

(function () {
  /* ---------- Fill / hide contact links ---------- */
  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.dataset.link;
    let val = CONFIG[key];
    if (!val) { el.style.display = "none"; return; }
    if (key === "email") val = "mailto:" + val;
    if (key === "resume" && document.body.dataset.depth === "1") val = "../" + val;
    el.setAttribute("href", val);
    if (key !== "email") { el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener"); }
  });
  document.querySelectorAll("[data-email-text]").forEach((el) => {
    if (CONFIG.email) el.textContent = CONFIG.email; else el.style.display = "none";
  });
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Particle network background ---------- */
  const canvas = document.getElementById("bg-canvas");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const COLORS = ["34,211,238", "139,92,246", "244,114,182"];
    let w, h, dpr, particles = [];
    const mouse = { x: -9999, y: -9999 };
    const LINK = 140, MOUSE_LINK = 190;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(140, Math.floor((w * h) / 11000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 0.8,
        c: COLORS[Math.random() < 0.6 ? 0 : Math.random() < 0.7 ? 1 : 2],
      }));
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        // gentle pull toward the cursor
        const mdx = mouse.x - p.x, mdy = mouse.y - p.y;
        const md = Math.hypot(mdx, mdy);
        if (md < MOUSE_LINK) {
          p.x += mdx * 0.004; p.y += mdy * 0.004;
          ctx.strokeStyle = `rgba(${p.c},${(1 - md / MOUSE_LINK) * 0.55})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d = dx * dx + dy * dy;
          if (d < LINK * LINK) {
            const a = (1 - Math.sqrt(d) / LINK) * 0.28;
            ctx.strokeStyle = `rgba(${p.c},${a})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(${p.c},0.9)`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduce) requestAnimationFrame(frame);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
    window.addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });
    resize(); frame();
  }

  /* ---------- Cursor glow ---------- */
  const glow = document.querySelector(".cursor-glow");
  if (glow && !reduce) {
    window.addEventListener("mousemove", (e) => {
      glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
    });
  }

  /* ---------- Nav ---------- */
  const nav = document.querySelector(".nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll); onScroll();
  const menuBtn = document.querySelector(".menu-btn");
  const links = document.querySelector(".nav-links");
  if (menuBtn && links) {
    menuBtn.addEventListener("click", () => links.classList.toggle("open"));
    links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));
  }

  /* ---------- Typing effect ---------- */
  const typed = document.querySelector(".typed");
  if (typed) {
    const words = JSON.parse(typed.dataset.words);
    let wi = 0, ci = 0, del = false;
    const tick = () => {
      const word = words[wi];
      typed.textContent = word.slice(0, ci);
      if (!del && ci < word.length) { ci++; setTimeout(tick, 70); }
      else if (!del) { del = true; setTimeout(tick, 1800); }
      else if (ci > 0) { ci--; setTimeout(tick, 35); }
      else { del = false; wi = (wi + 1) % words.length; setTimeout(tick, 300); }
    };
    if (reduce) typed.textContent = words[0]; else tick();
  }

  /* ---------- Count-up numbers ---------- */
  const countUp = (el) => {
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.dec || "0", 10);
    const pre = el.dataset.pre || "", suf = el.dataset.suf || "";
    const t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const v = target * (1 - Math.pow(1 - k, 3));
      el.textContent = pre + v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      en.target.querySelectorAll("[data-count]").forEach(countUp);
      if (en.target.dataset.count) countUp(en.target);
      io.unobserve(en.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- Lightbox for charts ---------- */
  const lb = document.querySelector(".lightbox");
  if (lb) {
    const img = lb.querySelector("img");
    document.querySelectorAll("[data-zoom]").forEach((el) =>
      el.addEventListener("click", () => { img.src = el.src; img.alt = el.alt; lb.classList.add("open"); })
    );
    lb.addEventListener("click", () => lb.classList.remove("open"));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.classList.remove("open"); });
  }
})();
