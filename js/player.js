(function () {
  var C = window.CURSO, CL = window.CLIENTE || {}, S = window.SCORM;
  var seq = [], finalStart = -1;
  C.unidades.forEach(function (u, ui) {
    u.pantallas.forEach(function (p, pi) { if (u.final && pi === 0) finalStart = seq.length; seq.push({ u: ui, p: pi, s: p }); });
  });
  seq.push({ u: C.unidades.length - 1, p: -1, s: { tipo: "resultados" } });
  var st = { i: 0, xp: 0, streak: 0, best: 0, hearts: 3, pre: [], post: [], lessonErr: 0, badges: [], t0: 0 };

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function T(s) { return String(s == null ? "" : s).replace(/\{\{CLIENTE_(\w+)\}\}/g, function (m, k) { var v = CL[k.toLowerCase()]; return v != null ? v : m; }); }
  function $(id) { return document.getElementById(id); }

  /* ---------- persistence (compact suspend_data) ---------- */
  function bits(a) { return a.map(function (x) { return x.ok ? 1 : 0; }).join(""); }
  function save() {
    S.set("cmi.core.lesson_location", String(st.i));
    var sd = JSON.stringify({ i: st.i, x: st.xp, b: st.best, h: st.hearts, pr: bits(st.pre), po: bits(st.post) });
    S.set("cmi.suspend_data", sd); S.commit();
  }
  function restore() {
    var status = S.get("cmi.core.lesson_status");
    if (status === "passed" || status === "completed" || status === "failed") return;
    try {
      var sd = JSON.parse(S.get("cmi.suspend_data") || "{}");
      if (typeof sd.i === "number" && sd.i > 0 && sd.i < seq.length - 1) {
        st.i = sd.i; st.xp = sd.x || 0; st.best = sd.b || 0; st.hearts = sd.h || 3;
        var temas = function (u) { var r = []; u.pantallas.forEach(function (p) { if (p.id && p.tema) r.push(p.tema); }); return r; };
        var pt = temas(C.unidades[0]), ft = temas(C.unidades[C.unidades.length - 1]);
        (sd.pr || "").split("").forEach(function (c, k) { st.pre.push({ tema: pt[k], ok: c === "1" }); });
        (sd.po || "").split("").forEach(function (c, k) { st.post.push({ tema: ft[k], ok: c === "1" }); });
      }
    } catch (e) {}
  }

  /* ---------- HUD ---------- */
  function hud(u) {
    var total = seq.length - 1, pct = Math.min(100, Math.round(st.i / total * 100));
    $("fill").style.width = pct + "%";
    $("bar").setAttribute("aria-valuenow", pct);
    $("xp").textContent = "⭐ " + st.xp + " XP";
    $("streak").textContent = st.streak > 1 ? "🔥 " + st.streak : "";
    $("hearts").textContent = u && u.final && seq[st.i].s.tipo !== "resultados" ? "❤️".repeat(Math.max(0, st.hearts)) + "🖤".repeat(3 - Math.max(0, st.hearts)) : "";
  }

  /* ---------- grading ---------- */
  function grade(u, s, ok, first, resp, type) {
    var rec = { tema: s.tema, ok: ok && first };
    if (u.pre) { st.pre.push(rec); }
    else if (u.final) {
      st.post.push(rec);
      if (ok) { st.xp += 15; } else { st.hearts--; }
    } else if (ok) { st.xp += first ? 10 : 5; }
    if (ok && first) { st.streak++; st.best = Math.max(st.best, st.streak); } else { st.streak = 0; if (!ok) st.lessonErr++; if (ok && !first) st.lessonErr++; }
    if (u.pre || u.final) S.interaction((u.pre ? "pre_" : "post_") + s.id + "_" + s.tema, type, String(resp), (ok && first) ? "correct" : "wrong", (Date.now() - st.t0) / 1000);
  }

  /* ---------- rendering ---------- */
  var card, nextBtn;
  function setNext(label, enabled, fn) {
    nextBtn.textContent = label || "Continuar"; nextBtn.disabled = !enabled; nextBtn.onclick = fn || function () { go(1); };
  }
  function fb(msg, good) { var f = $("fb"); f.className = "fb " + (good ? "good" : "bad"); f.innerHTML = (good ? "✔ " : "✖ ") + T(msg); f.style.display = "block"; hud(C.unidades[seq[st.i].u]); }
  function go(d) { st.i = Math.max(0, Math.min(seq.length - 1, st.i + d)); render(); }
  function heartsGate(u) {
    if (u.final && st.hearts <= 0) {
      var f = $("fb"); f.className = "fb bad"; f.style.display = "block";
      f.innerHTML = "Te quedaste sin corazones. Repasa y vuelve a intentarlo.";
      setNext("Reintentar el reto", true, function () { st.post = []; st.hearts = 3; st.streak = 0; st.i = finalStart; render(); });
      return true;
    }
    return false;
  }

  function render() {
    var cur = seq[st.i], u = C.unidades[cur.u], s = cur.s, m = $("main");
    m.innerHTML = ""; card = el("div", "card"); m.appendChild(card);
    if (cur.p === 0 || s.tipo === "resultados") card.appendChild(el("p", "unit", s.tipo === "resultados" ? "Resultados" : (u.id + " · " + T(u.titulo))));
    if (cur.p === 0) st.lessonErr = 0;
    st.t0 = Date.now();
    hud(u);
    var body = el("div", "body"); card.appendChild(body);
    var f = el("div", "fb"); f.id = "fb"; f.setAttribute("role", "status"); f.setAttribute("aria-live", "polite");
    var nav = el("div", "nav"); nextBtn = el("button", "primary", "Continuar"); nav.appendChild(nextBtn);
    var types = { concepto: concepto, opcion_multiple: opcion, verdadero_falso: vf, clasificar: clasificar, ordenar: ordenar, escenario: escenario, resumen: resumen, resultados: resultados };
    card.appendChild(f); card.appendChild(nav);
    types[s.tipo](body, s, u, f, nav);
    save();
    var h = card.querySelector("h2,p"); window.scrollTo(0, 0);
  }

  function concepto(b, s) {
    b.appendChild(el("div", "icon", s.icono || "💡")); b.appendChild(el("p", "texto", T(s.texto)));
    setNext("Continuar", true);
  }

  function choiceFlow(b, s, u, labels, onPick) { /* shared by opcion/vf/escenario */ }

  function opcion(b, s, u) {
    b.appendChild(el("h2", null, T(s.pregunta)));
    var list = el("div", "opts"); b.appendChild(list);
    var tries = 0, single = u.pre || u.final, btns = [];
    s.opciones.forEach(function (o, k) {
      var bt = el("button", "opt", T(o.t)); btns.push(bt);
      bt.onclick = function () {
        if (bt.disabled) return;
        tries++;
        var good = !!o.ok;
        if (good) { bt.classList.add("right"); btns.forEach(function (x) { x.disabled = true; }); grade(u, s, true, tries === 1, k, "choice"); fb(o.f, true); finish(u); }
        else {
          bt.classList.add("wrong"); bt.disabled = true; fb(o.f, false);
          if (single || tries >= 2) {
            s.opciones.forEach(function (oo, kk) { if (oo.ok) btns[kk].classList.add("right"); });
            btns.forEach(function (x) { x.disabled = true; }); grade(u, s, false, false, k, "choice"); finish(u);
          }
        }
      };
      list.appendChild(bt);
    });
    setNext("Continuar", false);
  }

  function vf(b, s, u) {
    b.appendChild(el("h2", null, T(s.pregunta)));
    var list = el("div", "opts two"); b.appendChild(list);
    var tries = 0, single = u.pre || u.final, btns = [];
    [true, false].forEach(function (val) {
      var bt = el("button", "opt", val ? "Verdadero" : "Falso"); btns.push(bt);
      bt.onclick = function () {
        if (bt.disabled) return; tries++;
        if (val === s.correcta) { bt.classList.add("right"); btns.forEach(function (x) { x.disabled = true; }); grade(u, s, true, tries === 1, val, "true-false"); fb(s.f_ok, true); finish(u); }
        else {
          bt.classList.add("wrong"); bt.disabled = true; fb(s.f_mal, false);
          if (single || tries >= 2) { btns[s.correcta ? 0 : 1].classList.add("right"); btns.forEach(function (x) { x.disabled = true; }); grade(u, s, false, false, val, "true-false"); finish(u); }
        }
      };
      list.appendChild(bt);
    });
    setNext("Continuar", false);
  }

  function escenario(b, s, u) {
    b.appendChild(el("div", "icon", "💬")); b.appendChild(el("p", "texto story", T(s.situacion)));
    var list = el("div", "opts"); b.appendChild(list);
    var tries = 0, single = u.pre || u.final, btns = [];
    s.decisiones.forEach(function (d, k) {
      var bt = el("button", "opt", T(d.t)); btns.push(bt);
      bt.onclick = function () {
        if (bt.disabled) return; tries++;
        if (d.ok) { bt.classList.add("right"); btns.forEach(function (x) { x.disabled = true; }); grade(u, s, true, tries === 1, k, "choice"); fb(d.r, true); finish(u); }
        else {
          bt.classList.add("wrong"); bt.disabled = true; fb(d.r, false);
          if (single || tries >= 2) { s.decisiones.forEach(function (dd, kk) { if (dd.ok) btns[kk].classList.add("right"); }); btns.forEach(function (x) { x.disabled = true; }); grade(u, s, false, false, k, "choice"); finish(u); }
        }
      };
      list.appendChild(bt);
    });
    setNext("Continuar", false);
  }

  function clasificar(b, s, u) {
    b.appendChild(el("h2", null, T(s.pregunta)));
    var errors = 0, k = 0, area = el("div", "classify"); b.appendChild(area);
    function show() {
      area.innerHTML = ""; var it = s.items[k];
      area.appendChild(el("p", "counter", (k + 1) + " de " + s.items.length));
      area.appendChild(el("div", "item", T(it.t)));
      var row = el("div", "opts two");
      s.grupos.forEach(function (g, gi) {
        var bt = el("button", "opt", g);
        bt.onclick = function () {
          var good = gi === it.g;
          Array.prototype.forEach.call(row.children, function (x) { x.disabled = true; });
          bt.classList.add(good ? "right" : "wrong");
          if (!good) { errors++; row.children[it.g].classList.add("right"); }
          fb(it.f, good);
          k++;
          if (k < s.items.length) { setNext("Siguiente", true, show); }
          else { var ok = errors === 0; setNext("Continuar", false); grade(u, s, true, ok, errors, "choice"); finish(u); }
        };
        row.appendChild(bt);
      });
      area.appendChild(row); $("fb").style.display = "none"; setNext("Siguiente", false);
    }
    show();
  }

  function ordenar(b, s, u) {
    b.appendChild(el("h2", null, T(s.pregunta)));
    var chosen = el("ol", "chosen"), pool = el("div", "opts"), errors = 0, n = 0;
    b.appendChild(chosen); b.appendChild(pool);
    s.mostrar.forEach(function (idx) {
      var bt = el("button", "opt", T(s.pasos[idx]));
      bt.onclick = function () {
        if (idx === n) {
          n++; bt.disabled = true; bt.classList.add("right"); chosen.appendChild(el("li", null, T(s.pasos[idx])));
          bt.style.display = "none"; fb("Muy bien.", true);
          if (n === s.pasos.length) { grade(u, s, true, errors === 0, errors, "sequencing"); fb(errors === 0 ? "¡Orden perfecto!" : "Lo lograste. Repasa el orden correcto.", true); finish(u); }
        } else { errors++; bt.classList.add("wrong"); fb("Ese paso va después. Piensa qué se hace primero.", false); setTimeout(function () { bt.classList.remove("wrong"); }, 700); }
      };
      pool.appendChild(bt);
    });
    setNext("Continuar", false);
  }

  function resumen(b, s, u) {
    var bonus = st.lessonErr === 0 ? 20 : 0; st.xp += bonus;
    if (u.insignia) st.badges.push(u.insignia);
    b.appendChild(el("div", "icon", "🏅"));
    b.appendChild(el("h2", null, "Lección completada"));
    var ul = el("ul", "ideas"); s.ideas.forEach(function (t) { ul.appendChild(el("li", null, T(t))); }); b.appendChild(ul);
    if (bonus) b.appendChild(el("p", "bonus", "🎉 Sin errores: +20 XP de bonus"));
    if (u.insignia) b.appendChild(el("p", "badge", "Insignia: " + T(u.insignia)));
    if (s.apoyo) b.appendChild(el("p", "support", T(s.apoyo)));
    hud(u); setNext("Continuar", true);
  }

  function finish(u) {
    if (heartsGate(u)) return;
    var last = seq[st.i + 1] && seq[st.i + 1].s.tipo === "resultados";
    setNext(last ? "Ver resultados" : "Continuar", true);
  }

  function pct(a) { return a.length ? Math.round(a.filter(function (x) { return x.ok; }).length / a.length * 100) : 0; }

  function resultados(b, s, u, f, nav) {
    var pre = pct(st.pre), post = pct(st.post), pass = post >= C.pase;
    S.set("cmi.core.score.min", "0"); S.set("cmi.core.score.max", "100"); S.set("cmi.core.score.raw", String(post));
    S.set("cmi.core.lesson_status", pass ? "passed" : "failed"); S.commit();
    b.appendChild(el("div", "icon", pass ? "🏆" : "📚"));
    b.appendChild(el("h2", null, pass ? "¡Aprobaste el curso!" : "Casi lo logras"));
    b.appendChild(el("p", "texto", "Calificación del reto final: <b>" + post + "%</b> (mínimo " + C.pase + "%)."));
    b.appendChild(el("p", "texto", "Diagnóstico inicial: " + pre + "%  →  Reto final: " + post + "%  (" + (post - pre >= 0 ? "+" : "") + (post - pre) + " puntos)"));
    b.appendChild(el("p", "texto", "XP total: <b>" + st.xp + "</b> · Mejor racha: <b>" + st.best + "</b>"));
    var map = el("div", "heat"); map.appendChild(el("h3", null, "Mapa de temas (reto final)"));
    var names = { norma: "La norma", factores: "Factores de riesgo", violencia: "Violencia laboral", reporte: "Cómo reportar" }, agg = {};
    st.post.forEach(function (x) { agg[x.tema] = agg[x.tema] || [0, 0]; agg[x.tema][1]++; if (x.ok) agg[x.tema][0]++; });
    Object.keys(agg).forEach(function (t) {
      var p = Math.round(agg[t][0] / agg[t][1] * 100), row = el("div", "hrow");
      row.appendChild(el("span", "hl", names[t] || t));
      var bar = el("span", "hb"); var fill = el("span", "hf"); fill.style.width = p + "%"; fill.className += p >= 80 ? " g" : p >= 50 ? " y" : " r"; bar.appendChild(fill); row.appendChild(bar);
      row.appendChild(el("span", "hp", p + "%")); map.appendChild(row);
    });
    b.appendChild(map);
    if (st.badges.length) b.appendChild(el("p", "badge", "Insignias: " + st.badges.map(T).join(" · ")));
    b.appendChild(el("p", "small", "Este curso informa sobre la NOM-035-STPS-2018. No sustituye la identificación y evaluación de riesgos que cada centro de trabajo debe realizar."));
    if (!pass) setNext("Reintentar el reto", true, function () { st.post = []; st.hearts = 3; st.streak = 0; st.i = finalStart; render(); });
    else setNext("Finalizar curso", true, function () { S.finish(); $("main").innerHTML = '<div class="card"><div class="icon">🎓</div><h2>Curso finalizado</h2><p class="texto">Ya puedes cerrar esta ventana.</p></div>'; });
    hud(u);
  }

  /* ---------- start ---------- */
  window.addEventListener("pagehide", function () { if (S.connected()) S.finish(); });
  S.init();
  $("status").textContent = S.connected() ? "Conectado al LMS (SCORM 1.2)" : "Modo demo: sin LMS, el progreso no se reporta.";
  if (S.connected()) { var cs = S.get("cmi.core.lesson_status"); if (cs === "not attempted" || cs === "") S.set("cmi.core.lesson_status", "incomplete"); }
  else if (S.get("cmi.core.lesson_status") === "") S.set("cmi.core.lesson_status", "incomplete");
  restore();
  $("reset").onclick = function () { S.reset(); location.reload(); };
  $("reset").style.display = S.connected() ? "none" : "inline";
  render();
  window.__nom = { state: st, seq: seq };
})();
