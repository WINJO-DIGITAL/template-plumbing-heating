/* =====================================================================
   Plumbing & Heating template — app.js
   Reads window.SITE_CONFIG (site-config.js) and fills the page.
   No data is sent to a server: the quote selector builds a summary that
   the visitor can send on WhatsApp, by email, or copy.
   ===================================================================== */
(function () {
  "use strict";

  var C = window.SITE_CONFIG || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, C);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function icon(name, cls) {
    return '<svg class="icon ' + (cls || "") + '" aria-hidden="true"><use href="#i-' + esc(name) + '"/></svg>';
  }
  var features = C.features || {};
  var contact = C.contact || {};
  var waEnabled = features.whatsapp !== false && !!contact.whatsappIntl;

  /* ---------- Theme ---------- */
  if (C.theme) {
    var map = { blue: "--blue", blueDark: "--blue-dark", blueLight: "--blue-light", ice: "--ice", accent: "--accent", accentDark: "--accent-dark", ink: "--ink" };
    Object.keys(map).forEach(function (k) {
      if (C.theme[k]) document.documentElement.style.setProperty(map[k], C.theme[k]);
    });
  }

  /* ---------- Simple text bindings ---------- */
  $$("[data-bind]").forEach(function (el) {
    var v = get(el.getAttribute("data-bind"));
    if (typeof v === "string" || typeof v === "number") el.textContent = v;
  });

  /* Hero headline with highlighted phrase */
  if (C.hero && C.hero.headline) {
    var h = $("[data-hero-headline]");
    var hl = C.hero.highlight;
    if (h) {
      var text = C.hero.headline;
      var idx = hl ? text.indexOf(hl) : -1;
      h.innerHTML = idx >= 0
        ? esc(text.slice(0, idx)) + '<span class="hl">' + esc(hl) + "</span>" + esc(text.slice(idx + hl.length))
        : esc(text);
    }
  }
  if (C.hero && Array.isArray(C.hero.points)) {
    var hp = $("#hero-points");
    if (hp) hp.innerHTML = C.hero.points.map(function (p) { return "<li>" + icon("check") + " " + esc(p) + "</li>"; }).join("");
  }

  /* ---------- Contact links ---------- */
  if (contact.phoneTel) $$("[data-tel]").forEach(function (a) { a.setAttribute("href", "tel:" + contact.phoneTel); });
  if (contact.email) $$("[data-mailto]").forEach(function (a) { a.setAttribute("href", "mailto:" + contact.email); });
  function waLink(message) {
    return "https://wa.me/" + encodeURIComponent(contact.whatsappIntl || "") + (message ? "?text=" + encodeURIComponent(message) : "");
  }
  $$("[data-wa]").forEach(function (a) {
    if (!waEnabled) { var li = a.closest("[data-wa-item]"); (li || a).hidden = true; return; }
    a.setAttribute("href", waLink("Hello " + ((C.brand && C.brand.name) || "") + ", I'd like to ask about a plumbing or heating job."));
  });

  /* ---------- Template preview bar ---------- */
  var pb = $("#preview-bar");
  if (pb) {
    if (C.templatePreview && C.templatePreview.enabled === false) pb.hidden = true;
    else if (C.templatePreview && C.templatePreview.text) pb.textContent = C.templatePreview.text;
  }

  /* ---------- Feature switches ---------- */
  var strip = $("#emergency-strip");
  if (strip && features.emergencyStrip === false) strip.hidden = true;
  [["pricing", "#pricing"], ["reviews", "#reviews"], ["areas", "#areas"], ["faq", "#faq"]].forEach(function (pair) {
    if (features[pair[0]] === false) {
      var sec = $(pair[1]); if (sec) sec.hidden = true;
      $$('a[href="' + pair[1] + '"]').forEach(function (a) { var li = a.closest("li"); (li || a).hidden = true; });
    }
  });
  var bar = $("#mobile-bar");
  if (bar) {
    if (features.stickyMobileBar === false) bar.hidden = true;
    else {
      document.body.classList.add("has-mobile-bar");
      if (!waEnabled) bar.classList.add("cols-2");
    }
  }

  /* ---------- Triage card ---------- */
  var triage = C.triage || {};
  var triageGrid = $("#triage-grid");
  if (triageGrid && Array.isArray(triage.options)) {
    triageGrid.innerHTML = triage.options.map(function (o) {
      var tone = o.tone || "planned";
      return '<button class="triage-btn tone-' + esc(tone) + '" type="button" data-triage="' + esc(o.id) + '">' +
        '<span class="triage-ico">' + icon(o.icon || "spanner") + "</span>" +
        '<span class="triage-label">' + esc(o.label) + "</span>" +
        (o.hint ? '<span class="pill pill-' + esc(tone) + '">' + esc(o.hint) + "</span>" : "") +
        "</button>";
    }).join("");
  }

  /* ---------- Trust bar ---------- */
  var trustGrid = $("#trust-grid");
  if (trustGrid && Array.isArray(C.trust)) {
    trustGrid.innerHTML = C.trust.map(function (t) {
      return '<div class="trust-item"><span class="trust-ico">' + icon(t.icon || "shield") + "</span><div><strong>" + esc(t.title) + "</strong><span>" + esc(t.text) + "</span></div></div>";
    }).join("");
  }

  /* ---------- Services ---------- */
  var servicesGrid = $("#services-grid");
  if (servicesGrid && Array.isArray(C.services)) {
    servicesGrid.innerHTML = C.services.map(function (s) {
      return '<article class="service-card"><span class="service-ico">' + icon(s.icon || "spanner") + "</span><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p>" +
        '<button class="card-link" type="button" data-service="' + esc(s.service || "") + '">Get a quote ' + icon("arrow") + "</button></article>";
    }).join("");
  }

  /* ---------- Process ---------- */
  var processList = $("#process-list");
  if (processList && Array.isArray(C.process)) {
    processList.innerHTML = C.process.map(function (p) { return "<li><h3>" + esc(p.title) + "</h3><p>" + esc(p.text) + "</p></li>"; }).join("");
  }

  /* ---------- Photo gallery ---------- */
  var galleryGrid = $("#gallery-grid");
  if (features.gallery === false) { var gs = $("#gallery"); if (gs) gs.hidden = true; }
  if (galleryGrid && C.images && Array.isArray(C.images.gallery)) {
    galleryGrid.innerHTML = C.images.gallery.map(function (g) {
      return '<figure class="gallery-item"><img src="' + esc(g.src) + '" alt="' + esc(g.alt || "") + '" decoding="async">' +
        (g.caption ? "<figcaption>" + esc(g.caption) + "</figcaption>" : "") + "</figure>";
    }).join("");
    var gt = $("#gallery-title"); if (gt && C.images.galleryTitle) gt.textContent = C.images.galleryTitle;
    var gi = $("#gallery-intro"); if (gi && C.images.galleryIntro) gi.textContent = C.images.galleryIntro;
  }

  /* ---------- Pricing ---------- */
  var pricingGrid = $("#pricing-grid");
  if (pricingGrid && C.pricing && Array.isArray(C.pricing.plans)) {
    pricingGrid.innerHTML = C.pricing.plans.map(function (p) {
      return '<article class="price-card' + (p.featured ? " featured" : "") + '">' +
        (p.featured ? '<span class="price-badge">Popular with landlords</span>' : "") +
        "<h3>" + esc(p.name) + "</h3>" +
        '<div class="price">' + (p.from ? "<small>from</small>" : "") + esc(p.price) + "</div>" +
        "<p>" + esc(p.summary) + "</p>" +
        '<div class="included-title">What\'s included</div>' +
        '<ul class="included">' + (p.included || []).map(function (i) { return "<li>" + icon("check") + " " + esc(i) + "</li>"; }).join("") + "</ul>" +
        '<button class="btn ' + (p.featured ? "btn-blue" : "btn-outline") + ' btn-block" type="button" data-service="' + esc(p.service || "") + '">' + esc(p.cta || "Get a quote") + "</button></article>";
    }).join("");
    var pn = $("#pricing-note");
    if (pn && C.pricing.note) pn.innerHTML = '<span class="example-tag">Example</span>' + esc(C.pricing.note);
  }

  /* ---------- Reviews ---------- */
  var reviewsGrid = $("#reviews-grid");
  if (reviewsGrid && C.reviews && Array.isArray(C.reviews.items)) {
    reviewsGrid.innerHTML = C.reviews.items.map(function (r) {
      var n = Math.max(0, Math.min(5, r.rating || 5));
      return '<figure class="review"><div class="stars" aria-label="' + n + ' out of 5 stars">' + "★".repeat(n) + "☆".repeat(5 - n) + "</div>" +
        "<blockquote>" + esc(r.text) + "</blockquote><figcaption>" + esc(r.name) + "<span>Example review</span></figcaption></figure>";
    }).join("");
    var rn = $("#reviews-note");
    if (rn && C.reviews.note) rn.innerHTML = '<span class="example-tag">Example</span>' + esc(C.reviews.note);
  }

  /* ---------- Areas ---------- */
  var areasList = $("#areas-list");
  if (areasList && C.areas && Array.isArray(C.areas.towns)) {
    areasList.innerHTML = C.areas.towns.map(function (t) { return "<li>" + icon("pin") + " " + esc(t) + "</li>"; }).join("");
  }

  /* ---------- FAQ ---------- */
  var faqList = $("#faq-list");
  if (faqList && Array.isArray(C.faqs)) {
    faqList.innerHTML = C.faqs.map(function (f, i) {
      return '<div class="faq-item"><h3><button class="faq-q" type="button" aria-expanded="' + (i === 0 ? "true" : "false") + '" aria-controls="faq-a-' + i + '" id="faq-q-' + i + '">' + esc(f.q) + icon("chev", "chev") + "</button></h3>" +
        '<div class="faq-a" id="faq-a-' + i + '" role="region" aria-labelledby="faq-q-' + i + '"' + (i === 0 ? "" : " hidden") + "><p>" + esc(f.a) + "</p></div></div>";
    }).join("");
    // Keep FAQ structured data in step with the config
    var ld = $("#ld-faq");
    if (ld) {
      ld.textContent = JSON.stringify({
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: C.faqs.map(function (f) { return { "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }; })
      });
    }
  }
  if (faqList) {
    faqList.addEventListener("click", function (e) {
      var btn = e.target.closest(".faq-q");
      if (!btn) return;
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      var panel = btn.closest(".faq-item").querySelector(".faq-a");
      if (panel) panel.hidden = open;
    });
  }

  /* Keep business structured data in step with the config */
  (function () {
    var ld = $("#ld-business");
    if (!ld || !C.brand) return;
    try {
      var data = JSON.parse(ld.textContent);
      data.name = C.brand.name || data.name;
      if (C.brand.siteUrl) { data.url = C.brand.siteUrl; }
      if (contact.phoneTel) data.telephone = "+44" + String(contact.phoneTel).replace(/^0/, "");
      if (contact.email) data.email = contact.email;
      if (contact.baseTown) data.address.addressLocality = contact.baseTown;
      if (C.areas && Array.isArray(C.areas.towns)) data.areaServed = C.areas.towns.map(function (t) { return { "@type": "City", name: t }; });
      ld.textContent = JSON.stringify(data, null, 2);
    } catch (err) { /* leave static fallback */ }
  })();

  /* ---------- Mobile nav ---------- */
  var navToggle = $(".nav-toggle");
  var nav = $("#nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { nav.classList.remove("open"); navToggle.setAttribute("aria-expanded", "false"); }
    });
  }

  var year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* =====================================================================
     Quote selector (wizard)
     ===================================================================== */
  var Q = C.quote || {};
  var wizard = $("#wizard");
  var STEPS = ["Service", "Property", "Boiler", "Urgency", "Contact"];
  var state = { step: 0, service: "", bedrooms: "", bathrooms: "", boiler: "", urgency: "", prefill: "", done: false, result: null };

  function labelFor(list, id, key) {
    var found = (list || []).filter(function (x) { return (typeof x === "string" ? x : x.id) === id; })[0];
    if (found == null) return "";
    return typeof found === "string" ? found : found[key || "label"];
  }

  function choice(group, value, label, opts) {
    opts = opts || {};
    var id = "q-" + group + "-" + String(value).replace(/[^a-z0-9]/gi, "");
    var checked = state[group] === value ? " checked" : "";
    return '<div class="choice' + (opts.center ? " center" : "") + '">' +
      '<input type="radio" name="' + group + '" id="' + id + '" value="' + esc(value) + '"' + checked + ">" +
      '<label for="' + id + '">' + (opts.icon ? icon(opts.icon) : "") + "<span>" + esc(label) + (opts.hint ? "<small>" + esc(opts.hint) + "</small>" : "") + "</span></label></div>";
  }

  function progress() {
    return '<ol class="steps" aria-label="Quote progress">' + STEPS.map(function (s, i) {
      var cls = i < state.step ? "done" : i === state.step ? "current" : "";
      return '<li class="' + cls + '"' + (i === state.step ? ' aria-current="step"' : "") + '><span class="bar"></span><span class="label">' + (i + 1) + ". " + s + "</span></li>";
    }).join("") + "</ol>";
  }

  function renderStep(focusHeading) {
    if (!wizard) return;
    if (state.done) return renderDone();
    var html = progress();
    if (state.prefill) html += '<p class="prefill-note">' + icon("check") + " " + esc(state.prefill) + "</p>";
    var body = "";
    if (state.step === 0) {
      body = '<p class="step-title" tabindex="-1">What can we help with?</p><p class="step-hint">Choose the service you need.</p>' +
        '<div class="choices" role="radiogroup" aria-label="Service">' + (Q.services || []).map(function (s) { return choice("service", s.id, s.label, { icon: s.icon }); }).join("") + "</div>";
    } else if (state.step === 1) {
      body = '<p class="step-title" tabindex="-1">Tell us about the property</p><p class="step-hint">This helps us size the job.</p>' +
        '<div class="field-group"><span class="field-label" id="lbl-bed">Bedrooms</span><div class="choices compact" role="radiogroup" aria-labelledby="lbl-bed">' +
        (Q.bedrooms || []).map(function (b) { return choice("bedrooms", b, b, { center: true }); }).join("") + "</div></div>" +
        '<div class="field-group"><span class="field-label" id="lbl-bath">Bathrooms</span><div class="choices three" role="radiogroup" aria-labelledby="lbl-bath">' +
        (Q.bathrooms || []).map(function (b) { return choice("bathrooms", b, b, { center: true }); }).join("") + "</div></div>";
    } else if (state.step === 2) {
      body = '<p class="step-title" tabindex="-1">What type of boiler do you have now?</p><p class="step-hint">Not sure? Pick "Not sure" and we\'ll help.</p>' +
        '<div class="choices" role="radiogroup" aria-label="Current boiler type">' + (Q.boilerTypes || []).map(function (b) { return choice("boiler", b.id, b.label); }).join("") + "</div>";
    } else if (state.step === 3) {
      body = '<p class="step-title" tabindex="-1">How soon do you need us?</p>' +
        '<div class="choices" role="radiogroup" aria-label="Urgency">' + (Q.urgency || []).map(function (u) { return choice("urgency", u.id, u.label, { hint: u.hint }); }).join("") + "</div>" +
        (state.urgency === "emergency" ? '<p class="prefill-note" style="margin-top:1rem">' + icon("phone") + ' For emergencies, call <a data-tel-inline href="tel:' + esc(contact.phoneTel || "") + '">' + esc(contact.phoneDisplay || "") + "</a> now.</p>" : "");
    } else if (state.step === 4) {
      body = '<p class="step-title" tabindex="-1">Where should we send your quote?</p><p class="step-hint">Last step — your details stay with the business.</p>' +
        '<div class="summary"><dl>' + summaryRows().map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") + "</dl></div>" +
        '<form id="quote-form" novalidate><div class="fields">' +
        '<div class="field"><label for="f-name">Name</label><input id="f-name" name="name" autocomplete="name" required value="' + esc(state.name || "") + '"></div>' +
        '<div class="field"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required value="' + esc(state.phone || "") + '"></div>' +
        '<div class="field"><label for="f-postcode">Postcode</label><input id="f-postcode" name="postcode" autocomplete="postal-code" required value="' + esc(state.postcode || "") + '"></div>' +
        '<div class="field"><label for="f-email">Email <span class="opt">(optional)</span></label><input id="f-email" name="email" type="email" autocomplete="email" value="' + esc(state.email || "") + '"></div>' +
        '<div class="field full"><label for="f-notes">Anything else? <span class="opt">(optional)</span></label><textarea id="f-notes" name="notes" rows="3">' + esc(state.notes || "") + "</textarea></div>" +
        '</div><div class="hp-field" aria-hidden="true"><label for="f-hp">Leave this field empty</label><input id="f-hp" name="_hp" type="text" tabindex="-1" autocomplete="off"></div>' +
        '<p class="error" id="form-error" hidden></p></form>';
    }
    var nav = '<div class="wizard-nav">' +
      (state.step > 0 ? '<button type="button" class="btn btn-outline" data-wiz="back">Back</button>' : "<span></span>") +
      (state.step < 4
        ? '<button type="button" class="btn btn-blue" data-wiz="next">Continue ' + icon("arrow") + "</button>"
        : '<button type="button" class="btn btn-primary" data-wiz="finish">' + esc((C.enquiry && C.enquiry.sendLabel) || "Send my request") + ' ' + icon("arrow") + "</button>") +
      "</div><p class=\"error\" id=\"step-error\" role=\"alert\" hidden></p>";
    wizard.innerHTML = html + body + nav;
    if (focusHeading) { var t = $(".step-title", wizard); if (t) t.focus({ preventScroll: true }); }
  }

  function summaryRows() {
    return [
      ["Service", labelFor(Q.services, state.service)],
      ["Property", (state.bedrooms ? state.bedrooms + " bed" : "") + (state.bathrooms ? ", " + state.bathrooms + " bath" : "")],
      ["Current boiler", labelFor(Q.boilerTypes, state.boiler)],
      ["Urgency", labelFor(Q.urgency, state.urgency)]
    ];
  }

  function summaryText() {
    var lines = ["Quote request for " + ((C.brand && C.brand.name) || "your business"), ""];
    summaryRows().forEach(function (r) { lines.push(r[0] + ": " + r[1]); });
    lines.push("", "Name: " + (state.name || ""), "Phone: " + (state.phone || ""), "Postcode: " + (state.postcode || ""));
    if (state.email) lines.push("Email: " + state.email);
    if (state.notes) lines.push("Notes: " + state.notes);
    return lines.join("\n");
  }

  function setStatus(kind, msg) {
    var el = $("#send-status", wizard);
    if (!el) return;
    el.className = "send-status " + kind;
    el.textContent = msg;
    el.hidden = false;
  }

  function sendEnquiry(btn) {
    var endpoint = (C.enquiry && C.enquiry.endpoint) || "/api/enquiry";
    setStatus("demo", "Sending your request…");
    var payload = {
      name: state.name || "", phone: state.phone || "", email: state.email || "", postcode: state.postcode || "", notes: state.notes || "",
      service: labelFor(Q.services, state.service),
      property: (state.bedrooms ? state.bedrooms + " bed" : "") + (state.bathrooms ? ", " + state.bathrooms + " bath" : ""),
      boiler: labelFor(Q.boilerTypes, state.boiler),
      urgency: labelFor(Q.urgency, state.urgency),
      business: (C.brand && C.brand.name) || "",
      page: location.href,
      _hp: state.hp || ""
    };
    fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(payload) })
      .then(function (res) { return res.json().catch(function () { return {}; }).then(function (data) { return { ok: res.ok, data: data }; }); })
      .then(function (r) {
        var d = r.data || {};
        if (r.ok && d.ok && d.mode === "demo") {
          setStatus("demo", "Template preview: your request was checked but not emailed, because email isn't connected yet. You can still send it on WhatsApp or call.");
        } else if (r.ok && d.ok) {
          setStatus("ok", "Thanks — your request has been sent. We'll be in touch shortly.");
          var t = $(".step-title", wizard); if (t) t.textContent = "Thanks, " + (state.name || "").split(" ")[0] + " — your request has been sent";
        } else {
          setStatus("fail", (d.error ? d.error + " " : "Sorry, we couldn't send your request. ") + "Please try WhatsApp or call us instead.");
        }
      })
      .catch(function () {
        setStatus("fail", "Sorry, we couldn't send your request. Please try WhatsApp or call us instead.");
      });
  }

  function renderDone() {
    var text = summaryText();
    var subject = "Quote request: " + labelFor(Q.services, state.service);
    var html = '<p class="step-title" tabindex="-1">Thanks, ' + esc((state.name || "").split(" ")[0]) + " — here's your summary</p>" +
      '<div class="summary"><dl>' + summaryRows().map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") +
      "<dt>Name</dt><dd>" + esc(state.name) + "</dd><dt>Phone</dt><dd>" + esc(state.phone) + "</dd><dt>Postcode</dt><dd>" + esc(state.postcode) + "</dd>" +
      (state.notes ? "<dt>Notes</dt><dd>" + esc(state.notes) + "</dd>" : "") + "</dl></div>" +
      '<p class="send-status demo" id="send-status" role="status" aria-live="polite" hidden></p>' +
      '<div class="done-actions">' +
      (waEnabled ? '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + waLink(text) + '">' + icon("chat") + " Send on WhatsApp</a>" : "") +
      (contact.email ? '<a class="btn btn-blue" href="mailto:' + esc(contact.email) + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text) + '">Send by email</a>' : "") +
      '<button type="button" class="btn btn-outline" data-wiz="copy">Copy summary</button>' +
      '<a class="btn btn-outline" href="tel:' + esc(contact.phoneTel || "") + '">' + icon("phone") + " Call instead</a>" +
      "</div>" +
      '<p class="demo-note">Prefer to talk? Send your summary on WhatsApp or call us.</p>' +
      '<div class="wizard-nav"><button type="button" class="btn btn-outline" data-wiz="restart">Start again</button><span></span></div>';
    wizard.innerHTML = html;
    var t = $(".step-title", wizard); if (t) t.focus({ preventScroll: true });
  }

  function showError(id, msg) {
    var el = $(id, wizard);
    if (el) { el.textContent = msg; el.hidden = !msg; }
  }

  function validateStep() {
    if (state.step === 0 && !state.service) return "Please choose a service.";
    if (state.step === 1 && (!state.bedrooms || !state.bathrooms)) return "Please choose bedrooms and bathrooms.";
    if (state.step === 2 && !state.boiler) return "Please choose your current boiler type.";
    if (state.step === 3 && !state.urgency) return "Please choose how soon you need us.";
    return "";
  }

  function saveContact() {
    var f = $("#quote-form", wizard);
    if (!f) return;
    ["name", "phone", "postcode", "email", "notes"].forEach(function (k) { if (f.elements[k]) state[k] = f.elements[k].value.trim(); });
  }

  if (wizard) {
    wizard.addEventListener("change", function (e) {
      var inp = e.target;
      if (inp.type !== "radio") return;
      state[inp.name] = inp.value;
      state.prefill = "";
      showError("#step-error", "");
      if (inp.name === "urgency") renderStep(false);
    });
    wizard.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-wiz]");
      if (!btn) return;
      var action = btn.getAttribute("data-wiz");
      if (action === "next") {
        var err = validateStep();
        if (err) { showError("#step-error", err); return; }
        state.prefill = "";
        state.step++;
        renderStep(true);
      } else if (action === "back") {
        if (state.step === 4) saveContact();
        state.prefill = "";
        state.step = Math.max(0, state.step - 1);
        renderStep(true);
      } else if (action === "finish") {
        saveContact();
        var f = $("#quote-form", wizard);
        var missing = [];
        [["name", "your name"], ["phone", "a phone number"], ["postcode", "your postcode"]].forEach(function (p) {
          var input = f.elements[p[0]];
          var bad = !state[p[0]];
          input.setAttribute("aria-invalid", bad ? "true" : "false");
          if (bad) missing.push(p[1]);
        });
        if (missing.length) { showError("#form-error", "Please add " + missing.join(", ") + "."); return; }
        var hpEl = f.elements["_hp"];
        state.hp = hpEl ? hpEl.value : "";
        state.done = true;
        renderStep(true);
        sendEnquiry(btn);
      } else if (action === "copy") {
        var txt = summaryText();
        var done = function () { btn.textContent = "Copied"; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () {});
        else {
          var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select();
          try { document.execCommand("copy"); done(); } catch (err2) {}
          document.body.removeChild(ta);
        }
      } else if (action === "restart") {
        state = { step: 0, service: "", bedrooms: "", bathrooms: "", boiler: "", urgency: "", prefill: "", done: false };
        renderStep(true);
      }
    });
    wizard.addEventListener("submit", function (e) { e.preventDefault(); });
    renderStep(false);
  }

  /* Jump to the quote selector with a service (and optional urgency) pre-selected */
  function startQuote(service, urgency, note) {
    var known = (Q.services || []).some(function (s) { return s.id === service; });
    state.done = false;
    if (known) state.service = service;
    if (urgency) state.urgency = urgency;
    state.step = known ? 1 : 0;
    state.prefill = note || (known ? "We've selected " + labelFor(Q.services, service) + " for you — change it with Back." : "");
    renderStep(false);
    var target = $("#quote");
    if (target) target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    setTimeout(function () { var t = $(".step-title", wizard); if (t) t.focus({ preventScroll: true }); }, 450);
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-triage]");
    if (t) {
      var opt = (triage.options || []).filter(function (o) { return o.id === t.getAttribute("data-triage"); })[0];
      if (opt) startQuote(opt.service, opt.urgency, opt.label + " selected — just a few quick details and we'll tailor your quote.");
      return;
    }
    var s = e.target.closest("[data-service]");
    if (s) startQuote(s.getAttribute("data-service"), "", "");
  });
})();
