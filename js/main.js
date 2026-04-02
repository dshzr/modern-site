(function () {
  var header = document.querySelector("[data-header]");
  var nav = document.querySelector(".nav");
  var toggle = document.querySelector("[data-nav-toggle]");
  var form = document.querySelector("[data-contact-form]");
  var statusEl = document.querySelector("[data-form-status]");
  var yearEl = document.querySelector("[data-year]");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function setHeaderScrolled() {
    if (!header) return;
    if (window.scrollY > 24) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  setHeaderScrolled();
  window.addEventListener("scroll", setHeaderScrolled, { passive: true });

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll(".reveal");

  if (!reduceMotion && revealEls.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );

    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  if (form && statusEl) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      statusEl.hidden = false;
      statusEl.classList.remove("is-error");

      var fd = new FormData(form);
      var nome = (fd.get("nome") || "").toString().trim();
      var email = (fd.get("email") || "").toString().trim();
      var mensagem = (fd.get("mensagem") || "").toString().trim();

      if (!nome || !email || !mensagem) {
        statusEl.classList.add("is-error");
        statusEl.textContent = "Preencha todos os campos para enviar.";
        return;
      }

      var subject = encodeURIComponent("Áurea Mobiliário — contato de " + nome);
      var body = encodeURIComponent(
        "Nome: " + nome + "\nE-mail: " + email + "\n\n" + mensagem
      );
      var mailto =
        "mailto:contato@aureamobiliario.com.br?subject=" + subject + "&body=" + body;

      statusEl.innerHTML =
        "Obrigado! Em produção, ligue este formulário ao seu backend. " +
        '<a href="' +
        mailto +
        '">Abrir no aplicativo de e-mail</a> para enviar agora.';

      form.querySelector("button[type='submit']")?.blur();
    });
  }
})();
