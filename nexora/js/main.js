/* ===== Nexora — scripts ===== */
(function () {
  "use strict";

  /* ---------- PROJETOS ----------
     Para trocar por projetos reais, edite esta lista.
     Campos: segmento, titulo, descricao, c1/c2 (cores do preview),
     e opcionalmente "imagem" (caminho de um print) e "link". */
  var PROJETOS = [
    { segmento: "Projeto demonstrativo — Restaurante", titulo: "Cardápio e reservas", descricao: "Site com cardápio, fotos dos pratos e contato rápido.", c1: "#8a3b12", c2: "#1a0b05" },
    { segmento: "Projeto demonstrativo — Barbearia", titulo: "Serviços e agendamento", descricao: "Página com serviços, valores e botão de agendamento.", c1: "#1f2a44", c2: "#050816" },
    { segmento: "Projeto demonstrativo — Empresa", titulo: "Site institucional", descricao: "Apresentação da empresa, serviços e formulário de contato.", c1: "#0a4fe0", c2: "#031033" },
    { segmento: "Projeto demonstrativo — Profissional", titulo: "Página profissional", descricao: "Perfil, áreas de atuação e canais de atendimento.", c1: "#0e6b6b", c2: "#021a22" }
  ];

  var grid = document.getElementById("projects-grid");
  if (grid) {
    grid.innerHTML = PROJETOS.map(function (p) {
      var thumb = p.imagem
        ? '<img class="thumb" src="' + p.imagem + '" alt="' + p.titulo + '" loading="lazy">'
        : '<div class="thumb" style="--c1:' + p.c1 + ";--c2:" + p.c2 + '" aria-hidden="true"><i></i><i></i><i></i></div>';
      var tag = p.link ? "a" : "article";
      var href = p.link ? ' href="' + p.link + '" target="_blank" rel="noopener"' : "";
      return "<" + tag + ' class="proj reveal"' + href + ">" + thumb +
        '<div class="proj-body"><small>' + p.segmento + "</small><h3>" + p.titulo + "</h3><p>" + p.descricao + "</p></div></" + tag + ">";
    }).join("");
  }

  /* ---------- HEADER E MENU MOBILE ---------- */
  var header = document.getElementById("header");
  var nav = document.getElementById("nav");
  var burger = document.getElementById("burger");

  function setMenu(open) {
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }
  burger.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", function () { if (window.innerWidth > 860) setMenu(false); });
  window.addEventListener("scroll", function () { header.classList.toggle("scrolled", window.scrollY > 10); }, { passive: true });

  /* ---------- ENTRADA SUAVE DAS SEÇÕES ---------- */
  var targets = document.querySelectorAll(".card, .diffs li, .steps li, .head, .about > *, .cta-in, .contact > *, .reveal");
  targets.forEach(function (el) { el.classList.add("reveal"); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- FORMULÁRIO ---------- */
  var form = document.getElementById("form");
  var statusEl = document.getElementById("status");
  var submitBtn = document.getElementById("submit");

  /* Integração futura:
     - Netlify Forms: já funciona ao publicar no Netlify (atributo data-netlify no HTML).
     - Outro serviço (Formspree, e-mail, API própria): coloque a URL abaixo. */
  var FORM_ENDPOINT = "/";
  var isLocal = ["localhost", "127.0.0.1", ""].indexOf(location.hostname) !== -1;

  var rules = {
    nome: function (v) { return v.trim().length >= 2 || "Informe seu nome."; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Informe um e-mail válido, como nome@exemplo.com."; },
    whatsapp: function (v) { var d = v.replace(/\D/g, ""); return (d.length >= 10 && d.length <= 13) || "Informe o WhatsApp com DDD, como (84) 90000-0000."; },
    tipo: function (v) { return v !== "" || "Escolha o tipo de projeto."; },
    mensagem: function (v) { return v.trim().length >= 10 || "Conte um pouco mais sobre o que você precisa (mínimo de 10 caracteres)."; }
  };

  function check(input) {
    var field = input.closest(".field");
    var res = rules[input.name](input.value);
    var ok = res === true;
    field.classList.toggle("invalid", !ok);
    field.classList.toggle("valid", ok);
    field.querySelector(".err").textContent = ok ? "" : res;
    input.setAttribute("aria-invalid", String(!ok));
    return ok;
  }

  var fields = Array.prototype.slice.call(form.querySelectorAll("input[name],select,textarea")).filter(function (i) { return rules[i.name]; });
  fields.forEach(function (input) {
    input.addEventListener("blur", function () { check(input); });
    input.addEventListener("input", function () { if (input.closest(".field").classList.contains("invalid")) check(input); });
  });

  function show(msg, type) { statusEl.textContent = msg; statusEl.className = "status full " + type; }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    statusEl.className = "status full";
    var results = fields.map(check);
    if (results.indexOf(false) !== -1) {
      show("Revise os campos destacados e envie novamente.", "bad");
      fields[results.indexOf(false)].focus();
      return;
    }
    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando…";

    function done(ok) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Enviar solicitação";
      if (ok) {
        show("Solicitação enviada! A Nexora entrará em contato em breve.", "ok");
        form.reset();
        fields.forEach(function (i) { i.closest(".field").classList.remove("valid", "invalid"); });
      } else {
        show("Não foi possível enviar agora. Tente novamente em alguns instantes.", "bad");
      }
    }

    if (isLocal) { setTimeout(function () { done(true); }, 700); return; } // simulação para testes locais

    var body = new URLSearchParams(new FormData(form)).toString();
    fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body })
      .then(function (r) { done(r.ok); })
      .catch(function () { done(false); });
  });
})();
