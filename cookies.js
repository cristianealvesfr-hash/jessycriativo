/* ==========================================================================
   Jessy Criativa Personalizados - Consentimento de Cookies e Páginas Legais
   ========================================================================== */
(() => {
  'use strict';

  const KEY = 'jessy_cookie_consent_v1';

  const readConsent = () => {
    try { return JSON.parse(localStorage.getItem(KEY) || 'null'); }
    catch { return null; }
  };

  const saveConsent = (choice) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ choice, updatedAt: new Date().toISOString() }));
    } catch { /* ignore */ }
  };

  function buildBar() {
    let bar = document.getElementById('cookie-bar');
    if (bar) return bar;
    bar = document.createElement('aside');
    bar.id = 'cookie-bar';
    bar.className = 'cookie-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Aviso de privacidade e cookies');
    bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = `
      <div class="cookie-in">
        <div class="cookie-copy">
          <p class="cookie-title">Privacidade e cookies</p>
          <p>Usamos cookies essenciais e armazenamento local para guardar os itens da sua sacola e melhorar a sua navegação. Saiba mais na nossa <a href="politica-de-privacidade.html">Política de Privacidade</a> e nos <a href="termos-de-uso.html">Termos de Uso</a>.</p>
          <p class="cookie-status" id="cookie-status" hidden></p>
        </div>
        <div class="cookie-actions">
          <button type="button" class="cookie-btn cookie-btn-ghost" data-cookie-set="essential">Apenas essenciais</button>
          <button type="button" class="cookie-btn cookie-btn-main" data-cookie-set="accepted">Aceitar e continuar</button>
        </div>
      </div>`;
    document.body.appendChild(bar);
    return bar;
  }

  function showBar(showStatus) {
    const bar = buildBar();
    const status = bar.querySelector('#cookie-status');
    const current = readConsent();
    if (showStatus && current) {
      status.textContent = current.choice === 'accepted'
        ? 'Preferência atual: todos os cookies aceitos.'
        : 'Preferência atual: apenas cookies essenciais.';
      status.hidden = false;
    } else {
      status.hidden = true;
    }
    document.body.classList.add('has-cookie-bar');
    bar.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => bar.classList.add('show'));
  }

  function hideBar() {
    const bar = document.getElementById('cookie-bar');
    if (!bar) return;
    bar.classList.remove('show');
    bar.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('has-cookie-bar');
  }

  document.addEventListener('click', (e) => {
    const setBtn = e.target.closest('[data-cookie-set]');
    if (setBtn) {
      saveConsent(setBtn.dataset.cookieSet);
      hideBar();
      const note = document.getElementById('legal-cookie-note');
      if (note) updateLegalNote(note);
      return;
    }
    if (e.target.closest('[data-cookie-prefs]')) {
      e.preventDefault();
      showBar(true);
    }
  });

  function updateLegalNote(el) {
    const c = readConsent();
    if (!c) { el.textContent = 'Você ainda não escolheu uma preferência de cookies.'; return; }
    el.textContent = c.choice === 'accepted'
      ? 'Sua escolha atual: todos os cookies aceitos.'
      : 'Sua escolha atual: apenas cookies essenciais.';
  }

  function hydrateLegalPage() {
    if (typeof LOJA === 'undefined' || typeof WHATSAPP_NUMBER === 'undefined') return;
    const msg = typeof MSG_SAUDACAO !== 'undefined' ? MSG_SAUDACAO : 'Olá Jessy Criativa!';
    const generic = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`${msg} Vim pelo site e tenho uma dúvida sobre privacidade ou termos de uso.`)}`;
    document.querySelectorAll('[data-legal-wa]').forEach((a) => { a.href = generic; });
    document.querySelectorAll('[data-legal-phone]').forEach((el) => { el.textContent = LOJA.telefoneExibicao; });
    document.querySelectorAll('[data-legal-hours]').forEach((el) => { el.textContent = LOJA.horario; });
    const y = document.getElementById('year');
    if (y && !y.textContent) y.textContent = new Date().getFullYear();
    const note = document.getElementById('legal-cookie-note');
    if (note) updateLegalNote(note);
  }

  function init() {
    hydrateLegalPage();
    if (!readConsent()) {
      setTimeout(() => showBar(false), 350);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
