/* =========================================================
   Ian Digital Solutions: site behaviour.
   You normally do NOT need to edit this file.
   Edit js/config.js (details) and js/lessons.js (lessons) instead.
   ========================================================= */
(() => {
  "use strict";

  const CFG = window.SITE_CONFIG || {};
  const ALL_LESSONS = Array.isArray(window.LESSONS) ? window.LESSONS : [];
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
  const hints = CFG.showSetupHints !== false;

  /* ---------- Grade range ---------- */
  const gFrom = Number(get(CFG, "grades.from")) || 1;
  const gTo = Number(get(CFG, "grades.to")) || 9;
  // Show only sample lessons whose highest grade is within the grades taught
  // (lessons for other grades stay in js/lessons.js and return if the range is widened).
  const LESSONS = ALL_LESSONS.filter((l) => {
    const nums = String(l.grade || "").match(/\d+/g);
    return !nums || Number(nums[nums.length - 1]) <= gTo;
  });
  const gradeLabel = gFrom === gTo ? `Grade ${gFrom}` : `Grade ${gFrom}–${gTo}`;
  $$("[data-grade-range]").forEach((el) => (el.textContent = gradeLabel));
  const gradeSelect = $("#f-grade");
  if (gradeSelect) {
    for (let g = gFrom; g <= gTo; g++) gradeSelect.add(new Option(`Grade ${g}`, `Grade ${g}`));
    gradeSelect.add(new Option("Other / not sure", "Other / not sure"));
  }

  /* ---------- Editable text fields ---------- */
  const PLACEHOLDERS = {
    "tutor.name": "Tutor name (add in js/config.js)",
    "tutor.intro": "A short introduction about the tutor goes here.",
    "tutor.approach": "Teaching approach goes here.",
    "contact.phone": "Phone number to be added",
    "contact.email": "Email address to be added",
    "contact.location": "Location to be added",
    "ratesNote": ""
  };
  const missing = [];
  $$("[data-config]").forEach((el) => {
    const key = el.dataset.config;
    const value = String(get(CFG, key) ?? "").trim();
    if (value) {
      el.textContent = value;
      const kind = el.dataset.href;
      if (kind === "tel") el.href = "tel:" + value.replace(/[^\d+]/g, "");
      if (kind === "mailto") el.href = "mailto:" + value;
      return;
    }
    if (key !== "ratesNote" && !missing.includes(key)) missing.push(key);
    if (hints) {
      el.textContent = PLACEHOLDERS[key] || "";
      el.classList.add("is-placeholder");
      el.removeAttribute("href");
    } else {
      const row = el.closest(".tutor-facts > div, .contact-list > li") || el.closest("p") || el;
      row.hidden = true;
    }
  });
  if (hints) document.documentElement.classList.add("show-hints");

  const nameVal = String(get(CFG, "tutor.name") || "").trim();
  const initialsEl = $("[data-initials]");
  // Do not show a "Your tutor" heading with no name under it
  if (!nameVal && !hints && $(".tutor-label")) $(".tutor-label").hidden = true;
  if (initialsEl && nameVal) {
    initialsEl.textContent = nameVal.split(/\s+/).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
  }

  /* ---------- WhatsApp ---------- */
  function waNumber() {
    let n = String(get(CFG, "whatsapp.number") || "").replace(/\D/g, "");
    const cc = String(get(CFG, "whatsapp.countryCode") || "").replace(/\D/g, "");
    if (n.startsWith("00")) n = n.slice(2);
    else if (n.startsWith("0") && cc) n = cc + n.slice(1);
    return /^\d{10,15}$/.test(n) ? n : "";
  }
  const WA = waNumber();
  const waLink = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
  const defaultMsg = get(CFG, "whatsapp.message") || "Hello Ian Digital Solutions. I am interested in CBC Mathematics and English tutoring for my child. Kindly share more information.";
  const waNote = $("#waNote");

  function showWaNote() {
    if (!waNote) return;
    waNote.textContent = hints
      ? "WhatsApp is not connected yet. Add your WhatsApp number in js/config.js and this button will open a chat with a ready-written message."
      : "WhatsApp enquiries are opening soon. Please check back shortly.";
    waNote.hidden = false;
  }
  function wireWhatsApp(el, message) {
    if (WA) {
      el.href = waLink(message);
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    } else {
      el.addEventListener("click", () => {
        $("#lessonDialog")?.open && $("#lessonDialog").close();
        showWaNote();
      });
      if (!missing.includes("whatsapp.number")) missing.unshift("whatsapp.number");
    }
  }
  $$(".js-whatsapp").forEach((el) => wireWhatsApp(el, defaultMsg));
  if (!WA && !missing.includes("whatsapp.number")) missing.unshift("whatsapp.number");

  /* ---------- Setup banner (owner reminder) ---------- */
  const banner = $("#setupBanner");
  if (banner && hints && missing.length) {
    const labels = { "whatsapp.number": "WhatsApp number", "contact.phone": "phone", "contact.email": "email", "contact.location": "location", "tutor.name": "tutor name", "tutor.intro": "tutor introduction" };
    const list = missing.map((k) => labels[k]).filter(Boolean).join(", ");
    banner.innerHTML = `Setup reminder: add your ${esc(list)} in <code>js/config.js</code>. Set <code>showSetupHints</code> to <code>false</code> to hide this bar.`;
    banner.hidden = false;
  }

  /* ---------- Lesson arrangements ---------- */
  const arrGrid = $("#arrangementGrid");
  if (arrGrid) {
    const currency = get(CFG, "currency") || "KES";
    arrGrid.innerHTML = (CFG.arrangements || []).map((a) => {
      const hasRate = String(a.rate || "").trim() !== "";
      const rate = hasRate
        ? `<span class="rate-price">${esc(currency)} ${esc(a.rate)}</span><span class="rate-unit">${esc(a.unit || "")}</span>`
        : `<span class="rate-price on-request">${esc(a.rateLabel || "Rates on request")}</span><span class="rate-unit">${esc(a.unit || "Message us for the current rate")}</span>`;
      return `<article class="arrangement">
        <svg class="icon" aria-hidden="true"><use href="#i-${esc(a.icon || "check")}"/></svg>
        <h3>${esc(a.title)}</h3><p>${esc(a.description)}</p>
        <div class="rate">${rate}</div></article>`;
    }).join("");
  }

  /* ---------- Navigation ---------- */
  const header = $(".site-header");
  const nav = $("#siteNav");
  const toggle = $("#navToggle");
  const setNav = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle?.addEventListener("click", () => setNav(!nav.classList.contains("open")));
  nav?.addEventListener("click", (e) => { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".site-header")) setNav(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 920) setNav(false); });
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Highlight the current section in the menu
  const navLinks = $$('.site-nav ul a[href^="#"]');
  const spyTargets = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((a) => {
          const on = a.getAttribute("href") === "#" + en.target.id;
          a.classList.toggle("active", on);
          on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    spyTargets.forEach((t) => spy.observe(t));
  }

  /* ---------- Samples grid + filter ---------- */
  const grid = $("#sampleGrid");
  const SUBJECT_NAME = { math: "Mathematics", english: "English" };

  function renderCards() {
    if (!grid) return;
    if (!LESSONS.length) { grid.innerHTML = "<p>Sample lessons will appear here.</p>"; return; }
    grid.innerHTML = LESSONS.map((l) => {
      const parts = [`${l.objectives?.length || 0} objectives`, `${l.examples?.length || 0} worked examples`, `${l.practice?.length || 0} practice questions`, "Marking guide"];
      return `<article class="sample-card" data-subject="${esc(l.subject)}">
        <div class="sample-meta"><span class="chip chip-${esc(l.subject)}">${esc(SUBJECT_NAME[l.subject] || l.subject)}</span><span class="sample-grade">${esc(l.grade)}</span></div>
        <h3>${esc(l.title)}</h3>
        <p>${esc(l.summary)}</p>
        <ul class="sample-contents">${parts.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        <button class="btn btn-navy btn-sm" type="button" data-open="${esc(l.id)}" aria-label="Open sample: ${esc(l.title)}">
          <svg class="icon" aria-hidden="true"><use href="#i-book"/></svg>Open sample</button>
      </article>`;
    }).join("");
  }
  function setFilter(value) {
    $$(".filter button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.filter === value)));
    $$(".sample-card", grid).forEach((c) => c.classList.toggle("hide", value !== "all" && c.dataset.subject !== value));
  }
  renderCards();
  $$(".filter button").forEach((b) => b.addEventListener("click", () => setFilter(b.dataset.filter)));
  $$("[data-filter-link]").forEach((a) => a.addEventListener("click", () => setFilter(a.dataset.filterLink)));
  grid?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open]");
    if (btn) openLesson(btn.dataset.open);
  });

  /* ---------- Answer checking helpers ---------- */
  function clean(s) {
    return String(s ?? "").toLowerCase()
      .replace(/\b(ksh|kes|shs?)\b\.?/g, "").replace(/%/g, "")
      .replace(/[“”"‘’]/g, "").replace(/\s+/g, " ").trim()
      .replace(/[.!]+$/, "").replace(/^[a-z]\s*=\s*(?=-?[\d.,\s/]+$)/, "").trim();
  }
  // Turns "12", "1,200", "3/4" or "1 3/8" into a number, otherwise NaN
  function toValue(s) {
    let m;
    const t = s.trim();
    if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t) || /^-?\d+(\.\d+)?$/.test(t)) return Number(t.replace(/,/g, ""));
    if (/^-?\d{1,3}( \d{3})+(\.\d+)?$/.test(t)) return Number(t.replace(/ /g, ""));
    if ((m = t.match(/^(\d+)\s*\/\s*(\d+)$/)) && Number(m[2]) > 0) return Number(m[1]) / Number(m[2]);
    if ((m = t.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/)) && Number(m[3]) > 0) return Number(m[1]) + Number(m[2]) / Number(m[3]);
    return NaN;
  }
  const isFraction = (s) => /^\d+\s*\/\s*\d+$/.test(s.trim());

  function gradeText(q, raw) {
    const input = clean(raw);
    if (!input) return { status: "blank" };
    const accepted = (q.answer || []).map(clean);
    const iv = toValue(input);
    const compact = (s) => s.replace(/\s+/g, "");
    const hasDigitGap = /\d\s+\d/.test(input);
    // 1) exact wording (ignoring case/spacing)
    if (accepted.includes(input) || (!hasDigitGap && accepted.some((a) => compact(a) === compact(input)))) return { status: "correct" };
    // 2) same numeric value (0.50 = 0.5, 5 700 = 5700, 1 3/8 = 11/8)
    if (!Number.isNaN(iv) && accepted.some((a) => Math.abs(toValue(a) - iv) < 1e-9)) {
      // A fraction that has the right value but was not simplified when simplifying was asked for
      if (q.simplify && isFraction(input) && !accepted.includes(compact(input))) return { status: "wrong", note: "The value is right, but the question asks for the simplest form." };
      return { status: "correct" };
    }
    return { status: "wrong" };
  }
  function gradeKeywords(q, raw) {
    const input = String(raw || "").toLowerCase().trim();
    if (!input) return { status: "blank" };
    const ok = q.keywords.every((group) => group.some((w) => input.includes(w.toLowerCase())));
    return { status: ok ? "correct" : "wrong" };
  }

  /* ---------- Lesson viewer ---------- */
  const dialog = $("#lessonDialog");
  const body = $("#lessonBody");
  let current = null;

  const letter = (i) => String.fromCharCode(65 + i);
  const facts = (l) => `<div class="lesson-facts">
      <span><b>Subject:</b> ${esc(SUBJECT_NAME[l.subject] || l.subject)}</span>
      <span><b>Suggested level:</b> ${esc(l.grade)}</span>
      <span><b>Practice questions:</b> ${l.practice.length}</span></div>`;

  function renderQuestion(q, i, lessonId) {
    const name = `${lessonId}-q${i}`;
    const num = `<span class="q-num">${i + 1}.</span>`;
    let input = "";
    if (q.type === "choice") {
      input = `<div class="q-options" role="radiogroup" aria-label="Question ${i + 1} options">${q.options.map((o, k) =>
        `<label class="q-option"><input type="radio" name="${name}" value="${k}"><span><b>${letter(k)}.</b> ${o}</span></label>`).join("")}</div>`;
    } else if (q.type === "open") {
      input = `<div class="q-open"><textarea name="${name}" rows="8" aria-label="Your composition" placeholder="Write your composition here…"></textarea>
        <p class="word-count" aria-live="polite">0 words</p></div>`;
    } else {
      input = `<div class="q-input"><input type="text" name="${name}" aria-label="Answer to question ${i + 1}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer"></div>`;
    }
    return `<div class="question" data-i="${i}" data-type="${q.type}">
      <div class="q-text">${num}<span>${q.q}</span></div>${input}
      <div class="q-feedback" aria-live="polite"></div></div>`;
  }

  function renderGuide(l) {
    const items = l.practice.map((q, i) => {
      let ans;
      if (q.type === "choice") ans = `${letter(q.correct)}. ${q.options[q.correct]}`;
      else if (q.type === "open") ans = "Marked with the guide below";
      else ans = q.show;
      return `<li><div class="g-q">${q.q}</div><div class="g-ans">Answer: ${ans}</div><div class="g-why">${q.explain || ""}</div></li>`;
    }).join("");
    return `<section class="guide-wrap guide-print">
      <h3><span class="step-no">5</span>Answers and marking guide</h3>
      <p class="guide-locked no-print">Try the questions first, then open the guide to mark your work.</p>
      <button class="btn btn-ghost btn-sm no-print" type="button" data-toggle-guide aria-expanded="false">Show marking guide</button>
      <div class="guide" hidden><ol>${items}</ol>${l.guideExtra || ""}</div>
    </section>`;
  }

  function renderLesson(l) {
    const examples = l.examples.map((e) => `<div class="example">
        <p class="example-q">${e.q}</p>
        <ol class="example-steps">${e.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
        <p class="example-answer">Answer: ${e.answer}</p></div>`).join("");
    const passage = l.passage ? `<section><h3><span class="step-no">★</span>Read the passage</h3>
        <div class="passage">${l.passageTitle ? `<h4>${esc(l.passageTitle)}</h4>` : ""}${l.passage}</div></section>` : "";
    const hasAuto = l.practice.some((q) => q.type !== "open");
    return `${facts(l)}
      <section><h3><span class="step-no">1</span>Learning objectives</h3>
        <p class="objectives-lead">By the end of this lesson you should be able to:</p>
        <ul class="objectives">${l.objectives.map((o) => `<li>${o}</li>`).join("")}</ul></section>
      <section class="notes"><h3><span class="step-no">2</span>Lesson notes</h3>${l.notes}</section>
      <section><h3><span class="step-no">3</span>Worked examples</h3>${examples}</section>
      ${passage}
      <section class="practice"><h3><span class="step-no">4</span>Practice questions</h3>
        <p class="practice-intro">${l.practiceIntro || "Try each question, then press “Check answers”."}</p>
        <div class="questions">${l.practice.map((q, i) => renderQuestion(q, i, l.id)).join("")}</div>
        <div class="practice-actions no-print">
          <button class="btn btn-gold" type="button" data-check>Check answers</button>
          <button class="btn btn-ghost" type="button" data-reset>Try again</button>
          <span class="score" ${hasAuto ? "" : "hidden"} aria-live="polite"></span>
        </div></section>
      ${renderGuide(l)}
      <div class="lesson-foot no-print">
        <p><strong>Want this kind of support for your child?</strong> Message us to arrange a lesson.</p>
        <a class="btn btn-whatsapp btn-sm" data-lesson-wa href="#contact"><svg class="icon" aria-hidden="true"><use href="#i-chat"/></svg>Ask on WhatsApp</a>
      </div>`;
  }

  function checkQuestion(el, q) {
    const fb = $(".q-feedback", el);
    el.classList.remove("correct", "wrong", "partial");
    $$(".q-option", el).forEach((o) => o.classList.remove("is-answer", "is-wrong"));
    let res;
    if (q.type === "choice") {
      const sel = $("input:checked", el);
      if (!sel) res = { status: "blank" };
      else {
        const ok = Number(sel.value) === q.correct;
        res = { status: ok ? "correct" : "wrong" };
        sel.closest(".q-option").classList.add(ok ? "is-answer" : "is-wrong");
        if (!ok) $$(".q-option", el)[q.correct].classList.add("is-answer");
      }
    } else if (q.type === "keywords") {
      res = gradeKeywords(q, $("input", el).value);
    } else if (q.type === "open") {
      const text = $("textarea", el).value.trim();
      const words = text ? text.split(/\s+/).length : 0;
      el.classList.add("partial");
      fb.innerHTML = `<p class="fb-head">${words ? `You wrote ${words} words. Now check your work.` : "Write your composition first, then check it."}</p>
        <ul class="self-check">${(q.checklist || []).map((c, k) => `<li><label><input type="checkbox"> ${esc(c)}</label></li>`).join("")}</ul>
        <p class="fb-explain">${q.explain || ""}</p>`;
      return "open";
    } else {
      res = gradeText(q, $("input", el).value);
    }

    if (res.status === "blank") {
      fb.innerHTML = `<p class="fb-head">Not answered yet.</p>`;
      return "blank";
    }
    el.classList.add(res.status);
    const answerLine = q.type === "choice" ? `${letter(q.correct)}. ${q.options[q.correct]}` : q.show;
    fb.innerHTML = res.status === "correct"
      ? `<p class="fb-head">✓ Correct</p><p class="fb-explain">${q.explain || ""}</p>`
      : `<p class="fb-head">✗ Not quite.${res.note ? " " + esc(res.note) : ""}</p><p class="fb-explain">Correct answer: <b>${answerLine}</b>. ${q.explain || ""}</p>`;
    return res.status;
  }

  function checkAll() {
    const results = $$(".question", body).map((el) => checkQuestion(el, current.practice[Number(el.dataset.i)]));
    const total = current.practice.filter((q) => q.type !== "open").length;
    const right = results.filter((r) => r === "correct").length;
    const score = $(".score", body);
    if (score && total) {
      score.textContent = `Score: ${right} / ${total}` + (right === total ? "  Excellent work!" : "");
      score.hidden = false;
    }
  }
  function resetPractice() {
    $$(".question", body).forEach((el) => {
      el.classList.remove("correct", "wrong", "partial");
      $$("input[type=text], textarea", el).forEach((i) => (i.value = ""));
      $$("input[type=radio]", el).forEach((i) => (i.checked = false));
      $$(".q-option", el).forEach((o) => o.classList.remove("is-answer", "is-wrong"));
      $(".q-feedback", el).innerHTML = "";
      const wc = $(".word-count", el); if (wc) wc.textContent = "0 words";
    });
    const score = $(".score", body); if (score) score.textContent = "";
  }

  function openLesson(id) {
    const l = LESSONS.find((x) => x.id === id);
    if (!l || !dialog) return;
    current = l;
    $("#lessonSubject").textContent = SUBJECT_NAME[l.subject] || l.subject;
    $("#lessonTitle").textContent = l.title;
    body.innerHTML = renderLesson(l);
    body.scrollTop = 0;
    const wa = $("[data-lesson-wa]", body);
    if (wa) wireWhatsApp(wa, `Hello Ian Digital Solutions. I tried the "${l.title}" sample lesson and I am interested in CBC tutoring for my child. Kindly share more information.`);
    if (typeof dialog.showModal === "function") dialog.showModal(); else dialog.setAttribute("open", "");
    document.body.classList.add("dialog-open");
  }
  function closeLesson() {
    if (dialog.open) dialog.close();
  }
  dialog?.addEventListener("close", () => { document.body.classList.remove("dialog-open"); });
  dialog?.addEventListener("click", (e) => { if (e.target === dialog) closeLesson(); });
  $("#lessonClose")?.addEventListener("click", closeLesson);
  $("#lessonPrint")?.addEventListener("click", () => {
    if (!current) return;
    // Copy the lesson into a plain page area so the browser prints every page of it
    const area = document.createElement("div");
    area.id = "printArea";
    area.innerHTML = `<div class="print-head"><p class="print-brand">IAN DIGITAL SOLUTIONS · CBC Tutoring Services</p>
      <h1>${esc(current.title)}</h1><p>${esc(SUBJECT_NAME[current.subject] || current.subject)} · ${esc(current.grade)}</p></div>` + body.innerHTML;
    area.querySelectorAll(".guide").forEach((g) => g.removeAttribute("id"));
    document.body.appendChild(area);
    document.body.classList.add("printing-lesson");
    window.print();
  });
  window.addEventListener("afterprint", () => {
    document.body.classList.remove("printing-lesson");
    $("#printArea")?.remove();
  });

  body?.addEventListener("click", (e) => {
    if (e.target.closest("[data-check]")) checkAll();
    else if (e.target.closest("[data-reset]")) resetPractice();
    else {
      const t = e.target.closest("[data-toggle-guide]");
      if (t) {
        const guide = $(".guide", body);
        guide.hidden = !guide.hidden;
        t.textContent = guide.hidden ? "Show marking guide" : "Hide marking guide";
        t.setAttribute("aria-expanded", String(!guide.hidden));
      }
    }
  });
  body?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches("input[type=text]")) {
      e.preventDefault();
      const el = e.target.closest(".question");
      checkQuestion(el, current.practice[Number(el.dataset.i)]);
    }
  });
  body?.addEventListener("input", (e) => {
    if (e.target.matches("textarea")) {
      const n = e.target.value.trim() ? e.target.value.trim().split(/\s+/).length : 0;
      $(".word-count", e.target.closest(".q-open")).textContent = `${n} word${n === 1 ? "" : "s"}`;
    }
  });

  /* ---------- Enquiry form ---------- */
  const form = $("#enquiryForm");
  const status = $("#formStatus");
  const endpoint = String(get(CFG, "form.endpoint") || "").trim();
  const formMode = $("#formMode");
  if (formMode && !endpoint) {
    if (hints) formMode.textContent = "This form is a front-end demonstration and does not send enquiries yet. When you submit it, it prepares a WhatsApp message with your details instead.";
    else if (WA) formMode.textContent = "When you submit, your details are prepared as a WhatsApp message for you to send.";
    else {
      // No way to deliver an enquiry yet: say so and do not collect details
      formMode.textContent = "Online enquiries are opening soon. Please check back shortly.";
      $("#formSubmit").disabled = true;
    }
  }
  function fieldError(input, msg) {
    const wrap = input.closest(".field");
    wrap.classList.toggle("invalid", !!msg);
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    $(".field-error", wrap).textContent = msg || "";
  }
  function validate() {
    const f = form.elements;
    let first = null;
    const rules = [
      [f.parent_name, (v) => (v.trim().length < 2 ? "Enter the parent's name." : "")],
      [f.phone, (v) => (v.replace(/\D/g, "").length < 9 ? "Enter a phone number with at least 9 digits." : "")],
      [f.grade, (v) => (!v ? "Choose the learner's grade." : "")],
      [f.subject, (v) => (!v ? "Choose a subject." : "")]
    ];
    rules.forEach(([input, test]) => {
      const msg = test(input.value);
      fieldError(input, msg);
      if (msg && !first) first = input;
    });
    if (first) first.focus();
    return !first;
  }
  form?.addEventListener("input", (e) => { if (e.target.closest(".field.invalid")) fieldError(e.target, ""); });
  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const f = form.elements;
    const data = { parent_name: f.parent_name.value.trim(), phone: f.phone.value.trim(), grade: f.grade.value, subject: f.subject.value, message: f.message.value.trim() };
    const waText = `Hello Ian Digital Solutions. I would like to enquire about CBC tutoring.\n\nParent's name: ${data.parent_name}\nPhone: ${data.phone}\nLearner's grade: ${data.grade}\nSubject: ${data.subject}` + (data.message ? `\nMessage: ${data.message}` : "");
    const waButton = () => {
      const a = document.createElement("a");
      a.className = "btn btn-whatsapp btn-sm";
      a.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-chat"/></svg>Send these details on WhatsApp';
      wireWhatsApp(a, waText);
      if (!WA) a.href = "#contact";
      return a;
    };
    status.hidden = false;
    status.className = "form-status";
    status.replaceChildren();

    if (!endpoint) {
      status.classList.add("ok");
      status.innerHTML = "<p><b>One more step: nothing has been sent yet.</b> Your details are ready as a WhatsApp message, so you can send them now:</p>";
      status.appendChild(waButton());
      return;
    }
    const btn = $("#formSubmit");
    btn.disabled = true; btn.textContent = "Sending…";
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error("Request failed");
      status.classList.add("ok");
      status.innerHTML = "<p><b>Thank you, your enquiry has been sent.</b> We will get back to you as soon as we can.</p>";
      form.reset();
    } catch (err) {
      status.classList.add("err");
      status.innerHTML = "<p><b>Your enquiry could not be sent.</b> Please check your connection and try again, or send the same details on WhatsApp:</p>";
      status.appendChild(waButton());
    } finally {
      btn.disabled = false; btn.textContent = "Send enquiry";
    }
  });
})();
