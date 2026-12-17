(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Filtro de serviços ---------- */
  const filters = $('[data-filters]');
  const cards = $$('[data-services] .svc');
  if (filters) {
    filters.addEventListener('click', e => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      $$('.chip', filters).forEach(c => {
        const on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-selected', String(on));
      });
      const f = chip.dataset.filter;
      cards.forEach(card => {
        const show = f === 'todos' || card.dataset.cat === f;
        card.hidden = !show;
        if (show) {
          // reinicia a animação de entrada
          card.style.animation = 'none';
          void card.offsetWidth;
          card.style.animation = '';
        }
      });
    });
  }

  /* ---------- Depoimento: abre o WhatsApp da Mari com a mensagem preenchida ---------- */
  const form = $('[data-testimonial]');
  if (form) {
    const msg = $('.testi__msg', form);
    form.addEventListener('submit', e => {
      e.preventDefault();
      const fields = $$('input, textarea', form);
      let ok = true;
      fields.forEach(f => {
        const valid = f.checkValidity() && f.value.trim() !== '';
        f.classList.toggle('is-invalid', !valid);
        ok = ok && valid;
      });
      msg.hidden = false;
      if (!ok) { msg.textContent = 'Preencha todos os campos para enviar.'; return; }

      const d = Object.fromEntries(new FormData(form));
      const body = `${d.texto}\n\n— ${d.nome} ${d.sobrenome} (${d.email})`;
      window.location.href = `https://wa.me/5521967562110?text=${encodeURIComponent('Depoimento:\n' + body)}`;
      msg.textContent = 'Obrigada! Abrimos o seu WhatsApp para você finalizar o envio.';
      form.reset();
    });
  }
})();
