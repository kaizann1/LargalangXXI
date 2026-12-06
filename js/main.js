/* LARGALANG XXI — site behaviour. Content lives in js/data.js. */
(function () {
  "use strict";
  const D = window.SITE_DATA;
  const $ = (sel, root = document) => root.querySelector(sel);

  // Escape text before inserting into HTML.
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONS = {
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    flag: '<path d="M4 22V3"/><path d="M4 4h12l-2 4 2 4H4"/>',
    medkit: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M12 11v5M9.5 13.5h5"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h1V4z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h-1V4z"/>',
    tent: '<path d="M3 20L12 4l9 16z"/><path d="M12 20v-7"/>',
    rope: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
    megaphone: '<path d="M3 10v4h4l9 5V5L7 10z"/><path d="M19 9a4 4 0 0 1 0 6"/>',
    group: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M15 20a5 5 0 0 1 6-4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    camera: '<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 11l5-3v8l-5-3z"/>'
  };
  const icon = (name) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.target}</svg>`;

  const fmtDate = (iso) => {
    if (!iso) return "";
    const d = new Date(iso + "T00:00:00+07:00");
    return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
  };
  const todayJakarta = () => new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" }));
  const list = (items, cls = "check-list") =>
    `<ul class="${cls}">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;

  /* ---------- Categories ---------- */
  function renderCategories() {
    const grid = $("#cat-grid");
    if (!grid) return;
    grid.innerHTML = D.categories.map((c, i) => `
      <button class="cat-card reveal" type="button" data-cat="${esc(c.id)}" aria-haspopup="dialog">
        <div class="cat-icon">${icon(c.icon)}</div>
        <div class="cat-num">MATA LOMBA ${String(i + 1).padStart(2, "0")}</div>
        <span class="cat-name">${esc(c.name)}</span>
        <span class="cat-more">Lihat detail →</span>
      </button>`).join("");

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-card");
      if (!btn) return;
      const cat = D.categories.find((c) => c.id === btn.dataset.cat);
      if (cat) openCategory(cat, btn);
    });
  }

  function categoryBody(cat) {
    const section = (title, html) => html ? `<h4>${title}</h4>${html}` : "";
    const facts = `<dl class="facts">${cat.facts.map(([k, v]) =>
      `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`;
    return `
      <p class="modal-summary">${esc(cat.summary)}</p>
      ${facts}
      ${section("Ketentuan & Teknis", cat.rules?.length ? list(cat.rules) : "")}
      ${section("Kriteria Penilaian", cat.scoring?.length ? list(cat.scoring) : "")}
      ${section("Pengurangan Nilai & Diskualifikasi", cat.penalties?.length ? list(cat.penalties) : "")}
      <h4>Panduan Resmi</h4>
      ${D.guidelineFile
        ? `<a class="btn btn-gold btn-small" href="${esc(D.guidelineFile)}" download>Unduh Juklak-Juknis (PDF)</a>
           <p class="small">Teknis lengkap ada pada Juklak-Juknis halaman sesuai mata lomba.</p>`
        : `<span class="btn btn-ghost btn-small is-disabled" aria-disabled="true">Panduan belum tersedia</span>`}`;
  }

  let lastFocus = null;
  function openCategory(cat, trigger) {
    lastFocus = trigger;
    const modal = document.createElement("div");
    modal.className = "modal open";
    modal.innerHTML = `
      <div class="modal-backdrop" data-close></div>
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="m-title">
        <button class="modal-close" type="button" aria-label="Tutup" data-close>×</button>
        <div class="cat-icon">${icon(cat.icon)}</div>
        <h3 id="m-title">${esc(cat.name)}</h3>
        ${categoryBody(cat)}
      </div>`;
    document.body.appendChild(modal);
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close").focus();

    const close = () => {
      modal.remove();
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
      document.removeEventListener("keydown", onKey);
    };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    modal.addEventListener("click", (e) => { if (e.target.hasAttribute("data-close")) close(); });
    document.addEventListener("keydown", onKey);
  }

  /* ---------- Theme, objectives, awards, facilities ---------- */
  function renderAbout() {
    const E = D.event;
    const theme = $("#theme-block");
    if (theme) theme.innerHTML = `
      <p><span class="meta-label">Tema</span> <strong class="gold-text">${esc(E.tema)}</strong></p>
      <p><span class="meta-label">Motto</span> <em>${esc(E.motto)}</em></p>`;
    const obj = $("#objective-list");
    if (obj) obj.innerHTML = E.objectives?.length
      ? E.objectives.map((o) => `<li>${esc(o)}</li>`).join("")
      : `<li class="placeholder">Akan diumumkan panitia.</li>`;
  }

  function renderAwards() {
    const awards = $("#award-list");
    if (awards) awards.innerHTML = D.awards.map((a) => `<li>${esc(a)}</li>`).join("");
    const fac = $("#facility-list");
    if (fac) fac.innerHTML = D.facilities.map((f) => `<li>${esc(f)}</li>`).join("");
  }

  /* ---------- Registration ---------- */
  function renderRegistration() {
    const E = D.event;
    const R = D.requirements;
    const set = (id, fn) => { const el = $(id); if (el) fn(el); };

    set("#reg-period", (el) => (el.textContent = E.registrationPeriodText));
    set("#reg-fee", (el) => (el.textContent = `${E.fee} ${E.feeNote}`));
    set("#req-general", (el) => (el.innerHTML = R.general.map((r) => `<li>${esc(r)}</li>`).join("")));
    set("#req-specific", (el) => (el.innerHTML = R.specific.map((r) => `<li>${esc(r)}</li>`).join("")));
    set("#req-offline", (el) => (el.textContent = R.offline));
    set("#req-tm", (el) => {
      const when = R.technicalMeeting.date
        ? fmtDate(R.technicalMeeting.date)
        : "Tanggal akan diumumkan panitia";
      el.innerHTML = `${esc(R.technicalMeeting.text)}<br><strong>${esc(when)} · ${esc(R.technicalMeeting.time)}</strong><br><span class="small">${esc(R.technicalMeeting.place)}</span>`;
    });

    const juklak = $("#juklak-link");
    if (juklak && D.guidelineFile) juklak.href = D.guidelineFile;

    const btn = $("#reg-btn");
    const box = $("#qr-box");
    if (E.registrationUrl && btn) {
      btn.href = E.registrationUrl;
      btn.target = "_blank";
      btn.rel = "noopener";
      btn.textContent = "Daftar Regu (Formulir Online)";
    }
    if (E.registrationUrl && box) {
      box.innerHTML = `<div><p>Formulir pendaftaran online</p><a class="btn btn-gold" href="${esc(E.registrationUrl)}" target="_blank" rel="noopener">Buka Formulir</a></div>`;
    }
  }

  /* ---------- Timeline ---------- */
  function renderTimeline() {
    const ol = $("#timeline");
    if (!ol) return;
    const today = todayJakarta();
    today.setHours(0, 0, 0, 0);
    ol.innerHTML = D.schedule.map((s) => {
      let badge = "";
      if (s.date) {
        const d = new Date(s.date + "T00:00:00");
        if (d < today) badge = `<span class="badge done">Selesai</span>`;
        else if (d.getTime() === today.getTime()) badge = `<span class="badge live">Hari ini</span>`;
      }
      const dateText = s.date ? fmtDate(s.date) + (s.time ? " · " + esc(s.time) : "") : (s.time ? esc(s.time) : "Akan diumumkan");
      return `
        <li class="reveal">
          <div class="t-date">${dateText}${badge}</div>
          <div class="t-title">${esc(s.title)}</div>
          <p class="t-note ${s.note ? "" : "placeholder"}">${esc(s.note || "Akan diumumkan panitia.")}</p>
        </li>`;
    }).join("");
  }

  function renderProgram() {
    const body = $("#program-body");
    if (!body) return;
    body.innerHTML = D.program.map((p) => `
      <tr>
        <td class="p-time">${esc(p.time)}</td>
        <td>${esc(p.activity)}</td>
        <td class="small">${esc(p.note)}</td>
      </tr>`).join("");
  }

  /* ---------- Sponsors ---------- */
  function renderSponsors() {
    const slots = $("#sponsor-list");
    if (slots) {
      slots.innerHTML = D.sponsors.length
        ? D.sponsors.map((s) => `
            <a class="sponsor-logo" href="${esc(s.url || "#sponsor")}" ${s.url ? 'target="_blank" rel="noopener"' : ""} aria-label="${esc(s.name)}">
              <img src="${esc(s.logo)}" alt="${esc(s.name)}" loading="lazy">
            </a>`).join("")
        : `<div class="sponsor-slot">Who'll be our sponsor?</div>
           <div class="sponsor-slot">Ruang sponsor tersedia</div>`;
    }
    const partners = $("#partner-list");
    if (partners) {
      partners.innerHTML = D.mediaPartners.map((p) => `
        <div class="partner-tile" title="${esc(p.name)}">
          <img src="${esc(p.logo)}" alt="${esc(p.name)}" loading="lazy">
        </div>`).join("");
    }
  }

  /* ---------- News ---------- */
  function renderNews() {
    const el = $("#news-list");
    if (!el) return;
    if (!D.news.length) {
      el.innerHTML = `
        <div class="empty-state">
          <p>Belum ada pengumuman resmi.</p>
          <p class="small">Pantau Instagram <a href="https://instagram.com/largalangofficial" target="_blank" rel="noopener">@largalangofficial</a> dan TikTok <a href="https://www.tiktok.com/@largalang_21" target="_blank" rel="noopener">@largalang_21</a>.</p>
        </div>`;
      return;
    }
    el.innerHTML = D.news.map((n) => `
      <article class="news-item reveal">
        <time datetime="${esc(n.date)}">${fmtDate(n.date)}</time>
        <h3>${esc(n.title)}</h3>
        <p>${esc(n.body)}</p>
      </article>`).join("");
  }

  /* ---------- FAQ ---------- */
  function renderFaq() {
    const el = $("#faq-list");
    if (!el) return;
    el.innerHTML = D.faq.map((f, i) => `
      <div class="faq-item">
        <button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a-${i}" id="faq-q-${i}">${esc(f.q)}</button>
        <div class="faq-a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}">
          <p class="${f.a ? "" : "placeholder"}">${f.a ? esc(f.a) : "Jawaban akan diumumkan panitia."}</p>
        </div>
      </div>`).join("");
    el.addEventListener("click", (e) => {
      const q = e.target.closest(".faq-q");
      if (!q) return;
      const open = q.parentElement.classList.toggle("open");
      q.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------- Contact ---------- */
  function renderContact() {
    const C = D.contact;
    const committee = $("#committee-list");
    if (committee) {
      committee.innerHTML = C.committee.map((p) => {
        const digits = p.phone.replace(/\D/g, "").replace(/^0/, "62");
        return `<li>
          <span class="who">${esc(p.role)}</span>
          <strong>${esc(p.name)}</strong><br>
          <a href="tel:+${esc(digits)}">${esc(p.phone)}</a>
          <a class="wa" href="https://wa.me/${esc(digits)}" target="_blank" rel="noopener">WhatsApp ↗</a>
        </li>`;
      }).join("");
    }
    const social = $("#social-list");
    if (social) {
      social.innerHTML = `
        <li><a href="${C.instagram.url}" target="_blank" rel="noopener">Instagram: ${esc(C.instagram.label)}</a></li>
        <li><a href="${C.tiktok.url}" target="_blank" rel="noopener">TikTok: ${esc(C.tiktok.label)}</a></li>
        <li><a href="mailto:${esc(C.email)}">Email: ${esc(C.email)}</a></li>`;
    }
  }

  /* ---------- Hero countdown ---------- */
  function startCountdown() {
    const target = new Date(D.event.startISO).getTime();
    const el = {
      d: $("#cd-days"), h: $("#cd-hours"), m: $("#cd-mins"), s: $("#cd-secs"),
      status: $("#cd-status"), box: document.querySelector(".countdown")
    };
    if (!el.d) return;
    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        el.box.hidden = true;
        el.status.hidden = false;
        el.status.textContent = "LARGALANG XXI sedang berlangsung!";
        clearInterval(timer);
        return;
      }
      el.d.textContent = Math.floor(diff / 86400000);
      el.h.textContent = pad(Math.floor((diff % 86400000) / 3600000));
      el.m.textContent = pad(Math.floor((diff % 3600000) / 60000));
      el.s.textContent = pad(Math.floor((diff % 60000) / 1000));
    };
    const timer = setInterval(tick, 1000);
    tick();
  }

  /* ---------- Navigation ---------- */
  function setupNav() {
    const toggle = $(".nav-toggle");
    const nav = $("#nav-menu");
    if (!toggle || !nav) return;
    const setOpen = (open) => {
      nav.classList.toggle("open", open);
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    };
    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  /* ---------- Reveal on scroll ---------- */
  function setupReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { items.forEach((i) => i.classList.add("visible")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach((i) => io.observe(i));
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    try {
      renderAbout();
      renderCategories();
      renderAwards();
      renderRegistration();
      renderTimeline();
      renderProgram();
      renderSponsors();
      renderNews();
      renderFaq();
      renderContact();
      startCountdown();
      setupNav();
      setupReveal();
      const y = $("#year");
      if (y) y.textContent = new Date().getFullYear();
    } catch (err) {
      console.error("LARGALANG: gagal memuat konten.", err);
      const main = $("#konten");
      if (main) main.insertAdjacentHTML("afterbegin",
        `<p class="noscript">Sebagian konten gagal dimuat. Silakan muat ulang halaman.</p>`);
    }
  });
})();
