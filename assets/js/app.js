/* ============================================================================
   MARIEL — VARCATURO · APP (vanilla JS)
   Legge tutto da window.MARIEL (assets/js/data.js). Nessuna dipendenza.
   ========================================================================== */
(function () {
  "use strict";
  var D = window.MARIEL;
  if (!D) { console.error("data.js non caricato"); return; }
  var B = D.business;
  var DAYS = ["", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = function (n) { return D.menu.currency + " " + (Number(n) % 1 === 0 ? n : n.toFixed(2)); };
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];}); }

  /* ---- ISO weekday 1..7 (lun..dom) da un Date ---------------------------- */
  function isoDay(date) { var d = date.getDay(); return d === 0 ? 7 : d; } // JS: 0=dom
  function toMin(hhmm) { var p = hhmm.split(":"); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }

  /* ---- APERTO ORA? (gestisce chiusura dopo mezzanotte) ------------------- */
  function openState(now) {
    now = now || new Date();
    var cur = now.getHours() * 60 + now.getMinutes();
    var today = isoDay(now);
    var h = D.hours[today];
    if (h) {
      var o = toMin(h.open), c = toMin(h.close);
      if (c <= o) c += 1440; // chiude dopo mezzanotte
      if (cur >= o && cur < c) return { open: true, closeAt: h.close };
    }
    // controlla se è ancora "ieri" ma chiude dopo mezzanotte (es. 00:20)
    var yest = today === 1 ? 7 : today - 1;
    var hy = D.hours[yest];
    if (hy) {
      var oy = toMin(hy.open), cy = toMin(hy.close);
      if (cy <= oy) { // chiusura oltre mezzanotte
        if (cur < cy) return { open: true, closeAt: hy.close };
      }
    }
    // prossima apertura
    for (var i = 0; i < 7; i++) {
      var dd = ((today - 1 + i) % 7) + 1;
      var hh = D.hours[dd];
      if (hh && (i > 0 || cur < toMin(hh.open))) {
        return { open: false, nextDay: i === 0 ? "oggi" : (i === 1 ? "domani" : DAYS[dd]), nextOpen: hh.open };
      }
    }
    return { open: false };
  }

  /* ---- META TITLE helpers ------------------------------------------------ */
  var waBase = "https://wa.me/" + B.whatsapp;
  function waLink(msg) { return waBase + "?text=" + encodeURIComponent(msg); }

  /* ======================================================================= */
  /* RENDER                                                                   */
  /* ======================================================================= */
  function renderHeader() {
    $("#brandName").textContent = B.name;
    $$(".js-ig").forEach(function (a) { a.href = B.socials.instagram; });
    $(".js-call-nav").href = "tel:" + B.phone.replace(/\s/g, "");
  }

  function renderHero() {
    $("#heroName").textContent = B.name;
    $("#heroTag").textContent = B.tagline;
    $("#heroClaim").textContent = "“" + B.claim + "”";
    $("#heroDesc").textContent = "Pub, burgeria gourmet, grill & cocktail bar. Carne alla griglia, bun di patate e miscelati, nel cuore di " + B.city + ". Gruppi, aperitivi ed eventi — ogni sera.";
    $$(".js-call").forEach(function (a) { a.href = "tel:" + B.phone.replace(/\s/g, ""); });
    $$(".js-wa").forEach(function (a) { a.href = waLink("Ciao Mariel! Vorrei qualche informazione."); });
    // meta: rating + status + aperitivo
    var st = openState();
    var pill = $("#statusPill");
    pill.classList.add(st.open ? "is-open" : "is-closed");
    $("#statusText").textContent = st.open
      ? ("Aperto ora · chiude alle " + st.closeAt)
      : (st.nextOpen ? ("Chiuso · apre " + st.nextDay + " alle " + st.nextOpen) : "Chiuso ora");
  }

  function renderHeroVideo() {
    var m = B.media || {};
    if (!m.heroVideo) return;                       // nessun video impostato → resta lo sfondo grafico
    var hero = document.getElementById("heroSection");
    var vid = document.getElementById("heroVideo");
    if (!hero || !vid) return;
    if (m.heroPoster) vid.setAttribute("poster", m.heroPoster);
    // rispetta le preferenze dell'utente: niente video pesante se non gradito
    var conn = navigator.connection || {};
    var saveData = !!conn.saveData;
    var slow = /2g/.test(conn.effectiveType || "");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (saveData || slow || reduce) return;         // fallback grafico
    // sorgenti (webm prima, poi mp4)
    if (m.heroVideoWebm) { var sW = document.createElement("source"); sW.src = m.heroVideoWebm; sW.type = "video/webm"; vid.appendChild(sW); }
    var sM = document.createElement("source"); sM.src = m.heroVideo; sM.type = "video/mp4"; vid.appendChild(sM);
    vid.addEventListener("loadeddata", function () { hero.classList.add("has-video"); vid.play().catch(function(){}); });
    vid.addEventListener("error", function () { hero.classList.remove("has-video"); }); // file assente → fallback
    vid.preload = "auto";
    vid.load();
  }

  function renderPromo() {
    if (!D.promo || !D.promo.active) return;
    var band = $("#promoBand");
    band.hidden = false;
    $("#promoLabel").textContent = D.promo.label;
    $("#promoText").textContent = D.promo.text;
  }

  function renderSignature() {
    var box = $("#sigGrid");
    (D.signature || []).forEach(function (s) {
      var c = el("article", "sig__card reveal");
      c.appendChild(el("h3", null, esc(s.name)));
      c.appendChild(el("p", null, esc(s.line)));
      box.appendChild(c);
    });
  }

  function tagChips(tags) {
    if (!tags || !tags.length) return "";
    var labels = { signature: "Signature", piccante: "Piccante", vegetariano: "Veg", analcolico: "Analcolico", novita: "Novità" };
    return tags.map(function (t) {
      return '<span class="tagchip tag-' + t + '">' + (labels[t] || t) + "</span>";
    }).join("");
  }

  function renderMenu() {
    var tabsBox = $("#menuTabs");
    var panelBox = $("#menuPanels");
    D.menu.categories.forEach(function (cat, idx) {
      // tab
      var tab = el("button", "tab");
      tab.textContent = cat.label;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", idx === 0 ? "true" : "false");
      tab.setAttribute("aria-controls", "panel-" + cat.id);
      tab.dataset.target = cat.id;
      tabsBox.appendChild(tab);

      // panel
      var panel = el("div", "menu-panel");
      panel.id = "panel-" + cat.id;
      panel.setAttribute("role", "tabpanel");
      if (idx !== 0) panel.hidden = true;

      cat.lists.forEach(function (list) {
        var sec = el("section", "menu-list reveal");
        var head = el("div", "menu-list__title");
        head.appendChild(el("h3", null, esc(list.title)));
        if (list.note) head.appendChild(el("span", "menu-list__note", esc(list.note)));
        sec.appendChild(head);

        list.items.forEach(function (it) {
          var row = el("article", "item" + (it.soldout ? " is-soldout" : ""));
          var head2 = '<div class="item__head"><span class="item__name">' + esc(it.name) + "</span>" + tagChips(it.tags) + "</div>";
          var desc = it.desc ? '<p class="item__desc">' + esc(it.desc) + "</p>" : "";
          row.innerHTML =
            '<div>' + head2 + desc + "</div>" +
            '<div class="item__price">' + (it.soldout ? "—" : money(it.price)) + "</div>";
          sec.appendChild(row);
        });
        panel.appendChild(sec);
      });
      panelBox.appendChild(panel);
    });

    // interazione tab
    tabsBox.addEventListener("click", function (e) {
      var btn = e.target.closest(".tab"); if (!btn) return;
      $$(".tab", tabsBox).forEach(function (t) { t.setAttribute("aria-selected", "false"); });
      btn.setAttribute("aria-selected", "true");
      $$(".menu-panel", panelBox).forEach(function (p) { p.hidden = ("panel-" + btn.dataset.target) !== p.id; });
      revealNow();
      // porta il titolo menu appena sotto la barra tab
      var y = $("#menu").getBoundingClientRect().top + window.scrollY - 120;
      if (window.scrollY > y) window.scrollTo({ top: y, behavior: "smooth" });
    });
  }

  function renderAbout() {
    $$(".js-about-city").forEach(function (n) { n.textContent = B.city; });
  }

  function renderContact() {
    $("#cAddr").innerHTML = "<b>" + esc(B.name) + "</b><br>" + esc(B.address) + ", " + esc(B.zip) + " " + esc(B.city) + " (" + esc(B.province) + ")";
    var tel = $("#cPhone"); tel.textContent = B.phone; tel.href = "tel:" + B.phone.replace(/\s/g, "");
    // hours table
    var tbody = $("#hoursBody");
    var today = isoDay(new Date());
    for (var d = 1; d <= 7; d++) {
      var h = D.hours[d];
      var tr = el("tr", d === today ? "today" : "");
      tr.appendChild(el("td", null, DAYS[d]));
      tr.appendChild(el("td", null, h ? (h.open + " – " + h.close) : "Chiuso"));
      tbody.appendChild(tr);
    }
    // map
    var q = encodeURIComponent(B.address + ", " + B.zip + " " + B.city + " " + B.province + ", Italia");
    $("#map").src = "https://maps.google.com/maps?q=" + q + "&z=15&output=embed";
    $("#mapLink").href = "https://www.google.com/maps/search/?api=1&query=" + q;
    // socials
    var sc = $("#socialRow");
    var S = B.socials;
    function soc(href, label, svg){ if(!href) return; var a=el("a","social-btn"); a.href=href; a.target="_blank"; a.rel="noopener"; a.innerHTML=svg+"<span>"+label+"</span>"; sc.appendChild(a); }
    soc(S.instagram, "Instagram", IG_SVG);
    soc(S.facebook, "Facebook", FB_SVG);
    soc(S.tiktok, "TikTok", TT_SVG);
    soc(S.thefork, "Prenota su TheFork", FORK_SVG);
    // footer
    $("#fName").textContent = B.name;
    $("#fAddr").textContent = B.address + ", " + B.zip + " " + B.city + " (" + B.province + ")";
  }

  /* ---- BOOKING ----------------------------------------------------------- */
  function buildTimeOptions(dateStr) {
    var sel = $("#bTime");
    sel.innerHTML = '<option value="">Seleziona orario</option>';
    if (!dateStr) return;
    var d = new Date(dateStr + "T12:00:00");
    var day = isoDay(d);
    var h = D.hours[day];
    if (!h) {
      sel.innerHTML = '<option value="">Chiuso in questa data</option>';
      return;
    }
    var o = toMin(h.open), c = toMin(h.close);
    if (c <= o) c += 1440;
    var last = c - 30; // ultima prenotazione 30' prima della chiusura
    for (var m = o; m <= last; m += 30) {
      var mm = m % 1440;
      var label = ("0" + Math.floor(mm / 60)).slice(-2) + ":" + ("0" + (mm % 60)).slice(-2);
      var opt = el("option"); opt.value = label; opt.textContent = label;
      sel.appendChild(opt);
    }
  }

  function setupBooking() {
    var form = $("#bookForm");
    var dateInput = $("#bDate");
    // min = oggi
    var t = new Date(); t.setHours(0,0,0,0);
    var iso = t.getFullYear() + "-" + ("0"+(t.getMonth()+1)).slice(-2) + "-" + ("0"+t.getDate()).slice(-2);
    dateInput.min = iso;
    dateInput.addEventListener("change", function () {
      clearErr(dateInput);
      buildTimeOptions(dateInput.value);
    });

    function fieldOf(input){ return input.closest(".field"); }
    function showErr(input, msg){ var f=fieldOf(input); f.classList.add("invalid"); var e=$(".err",f); if(e&&msg) e.textContent=msg; }
    function clearErr(input){ fieldOf(input).classList.remove("invalid"); }

    [$("#bName"),$("#bPeople"),$("#bDate"),$("#bTime")].forEach(function(i){
      i.addEventListener("input", function(){ clearErr(i); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      var name = $("#bName"), people = $("#bPeople"), date = $("#bDate"), time = $("#bTime");

      if (!name.value.trim()) { showErr(name, "Inserisci il tuo nome."); ok = false; }
      var n = parseInt(people.value, 10);
      if (!people.value || isNaN(n) || n < 1 || n > 20) { showErr(people, "Indica da 1 a 20 persone."); ok = false; }
      if (!date.value) { showErr(date, "Scegli una data."); ok = false; }
      else {
        var chosen = new Date(date.value + "T00:00:00"); var today0 = new Date(); today0.setHours(0,0,0,0);
        if (chosen < today0) { showErr(date, "La data non può essere nel passato."); ok = false; }
        else if (!D.hours[isoDay(new Date(date.value+"T12:00:00"))]) { showErr(date, "Siamo chiusi in questa data."); ok = false; }
      }
      if (!time.value) { showErr(time, "Scegli un orario."); ok = false; }

      if (!ok) { var firstErr = $(".field.invalid"); if (firstErr) firstErr.scrollIntoView({behavior:"smooth",block:"center"}); return; }

      var msg = "Ciao Mariel! Vorrei prenotare un tavolo.\n"
        + "Nome: " + name.value.trim() + "\n"
        + "Persone: " + n + "\n"
        + "Data: " + formatDate(date.value) + "\n"
        + "Orario: " + time.value;
      var url = waLink(msg);

      $("#bookConfirm").classList.add("show");
      var opened = window.open(url, "_blank");
      if (!opened) { $("#bookConfirm").innerHTML = 'Tocca qui per aprire WhatsApp e confermare: <a href="'+url+'" style="color:var(--gold);text-decoration:underline">apri la chat →</a>'; }
    });
  }

  function formatDate(iso) {
    var p = iso.split("-");
    return p[2] + "/" + p[1] + "/" + p[0];
  }

  /* ---- REVEAL ON SCROLL -------------------------------------------------- */
  var io;
  function revealNow() {
    $$(".reveal:not(.in)").forEach(function (n) {
      var r = n.getBoundingClientRect();
      if (r.top < window.innerHeight - 40) n.classList.add("in");
    });
  }
  function setupReveal() {
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -8% 0px" });
      $$(".reveal").forEach(function (n) { io.observe(n); });
    } else { $$(".reveal").forEach(function (n) { n.classList.add("in"); }); }
    revealNow();
  }

  /* ---- JSON-LD (schema) iniettato da data per restare sincronizzato ------ */
  function injectSchema() {
    var spec = [];
    for (var d = 1; d <= 7; d++) {
      var h = D.hours[d]; if (!h) continue;
      spec.push({
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][d],
        "opens": h.open, "closes": h.close
      });
    }
    var schema = {
      "@context": "https://schema.org",
      "@type": "BarOrPub",
      "name": B.name,
      "description": B.shortDesc,
      "url": B.url,
      "telephone": B.phone,
      "priceRange": B.priceRange,
      "servesCuisine": ["Burger", "Grill", "Cocktail bar", "Pub"],
      "image": B.url + "/assets/img/og-cover.webp",
      "address": { "@type": "PostalAddress", "streetAddress": B.address, "postalCode": B.zip, "addressLocality": B.city, "addressRegion": B.province, "addressCountry": B.country },
      "geo": { "@type": "GeoCoordinates", "latitude": B.geo.lat, "longitude": B.geo.lng },
      "openingHoursSpecification": spec,
      "sameAs": [B.socials.instagram, B.socials.facebook, B.socials.tiktok, B.socials.thefork].filter(Boolean),
      "hasMenu": B.url + "/#menu",
      "acceptsReservations": "True"
    };
    var s = el("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(schema);
    document.head.appendChild(s);
  }

  /* ---- ICONE (SVG inline, niente richieste di rete) ---------------------- */
  var IG_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
  var FB_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2 0-3 1-3 3v2H8v3h3v7h3v-7h2.5l.5-3H14V9z"/></svg>';
  var TT_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15 4c.3 2 1.6 3.4 3.5 3.6V10c-1.3 0-2.5-.4-3.5-1v5.5A4.5 4.5 0 1 1 10.5 10v2.2a2.3 2.3 0 1 0 1.6 2.2V4H15z"/></svg>';
  var FORK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3v7a2 2 0 0 0 4 0V3M8 12v9M18 3c-2 0-3 2-3 5s1 4 3 4v9"/></svg>';

  /* ---- INIT -------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    document.title = B.name + " · " + B.tagline + " — " + B.city + " | Burger, Grill & Cocktail Bar";
    renderHeader();
    renderHero();
    renderHeroVideo();
    renderPromo();
    renderSignature();
    renderMenu();
    renderAbout();
    renderContact();
    setupBooking();
    injectSchema();
    setupReveal();

    // aggiorna lo stato "aperto ora" ogni minuto
    setInterval(function () {
      var st = openState();
      var pill = $("#statusPill");
      pill.className = "status " + (st.open ? "is-open" : "is-closed");
      pill.querySelector("#statusText").textContent = st.open
        ? ("Aperto ora · chiude alle " + st.closeAt)
        : (st.nextOpen ? ("Chiuso · apre " + st.nextDay + " alle " + st.nextOpen) : "Chiuso ora");
    }, 60000);
  });
})();
