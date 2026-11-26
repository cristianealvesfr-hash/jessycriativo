/* ==========================================================================
   Jessy Criativa Personalizados - lógica da loja
   Os dados (produtos, número do WhatsApp, textos) ficam em catalogo-dados.js
   ========================================================================== */
(() => {
  'use strict';

  /* ---------- utilidades ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }).replace(/\u00a0/g, ' ');
  const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const round2 = (n) => Math.round(n * 100) / 100;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const byId = (id) => PRODUTOS.find((p) => p.id === id);
  const catName = (id) => (CATEGORIAS.find((c) => c.id === id) || {}).nome || '';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- ícones (traçado Lucide, embutidos) ---------- */
  const ICONS = {
    'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    'shopping-bag': '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'sliders': '<path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/>',
    'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
    'minus': '<path d="M5 12h14"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'printer': '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    'magnet': '<path d="m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15"/><path d="m5 8 4 4"/><path d="m12 15 4 4"/>',
    'palette': '<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    'mail': '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    'credit-card': '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    'qr': '<rect x="3" y="3" width="5" height="5" rx="1"/><rect x="16" y="3" width="5" height="5" rx="1"/><rect x="3" y="16" width="5" height="5" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
    'arrow-down': '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    'headset': '<path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/><path d="M21 16v2a4 4 0 0 1-4 4h-5"/>',
    'instagram': '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
    'tiktok': '<path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>',
    'whatsapp': '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>'
  };
  function hydrateIcons(root = document) {
    $$('i[data-i]:not([data-done])', root).forEach((el) => {
      const d = ICONS[el.dataset.i];
      if (!d) return;
      el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${d}</svg>`;
      el.dataset.done = '1';
    });
  }
  const ic = (name, cls = '') => `<i data-i="${name}" class="${cls}"></i>`;

  /* ---------- preço e WhatsApp ---------- */
  function defaultSel(p) {
    const sel = {};
    (p.grupos || []).forEach((g) => { sel[g.id] = g.opcoes[0].id; });
    return sel;
  }
  function precoUnit(p, qtd, sel) {
    let base = p.preco.base;
    (p.grupos || []).forEach((g) => {
      const o = g.opcoes.find((x) => x.id === sel[g.id]);
      if (o && o.preco != null) base = o.preco;
    });
    if (p.preco.faixas) {
      for (const f of p.preco.faixas) if (qtd >= f.de) return { valor: f.valor, faixa: f };
    }
    return { valor: base, faixa: null };
  }
  const totalDe = (p, qtd, sel) => round2(precoUnit(p, qtd, sel).valor * qtd);
  function precoMin(p) {
    const v = [p.preco.base];
    (p.preco.faixas || []).forEach((f) => v.push(f.valor));
    (p.grupos || []).forEach((g) => g.opcoes.forEach((o) => o.preco != null && v.push(o.preco)));
    return Math.min(...v);
  }
  function opcaoTexto(p, sel) {
    const partes = [];
    (p.grupos || []).forEach((g) => {
      const o = g.opcoes.find((x) => x.id === sel[g.id]);
      if (!o) return;
      partes.push(g.tipo === 'variacao' ? o.rotulo : `${g.rotulo}: ${o.rotulo}`);
    });
    return partes.join(' | ');
  }
  const qtdLabel = (p, q) => (p.unidade === 'kit' ? `${q} ${q === 1 ? 'kit' : 'kits'}` : `${q} un.`);
  const waUrl = (texto) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
  function msgProduto(p, sel, qtd) {
    const opc = opcaoTexto(p, sel);
    const linhas = [
      `${MSG_SAUDACAO} Gostaria de fazer um pedido pelo site:`,
      `• Produto: ${p.nome}`
    ];
    if (opc) linhas.push(`• Opção/Acabamento: ${opc}`);
    linhas.push(`• Quantidade: ${qtdLabel(p, qtd)}`, `• Valor estimado: ${brl(totalDe(p, qtd, sel))}`, '', 'Como faço para enviar as fotos para personalização?');
    return linhas.join('\n');
  }
  const waProduto = (p, sel, qtd) => waUrl(msgProduto(p, sel, qtd));

  /* ---------- estado ---------- */
  const state = { cat: 'todos', tipos: new Set(), min: null, max: null, sort: 'popular', q: '' };
  const els = {
    header: $('#header'), grid: $('#grid'), empty: $('#empty'), count: $('#result-count'),
    sidebar: $('#sidebar'), drawerBody: $('#drawer-filters-body'), pills: $('#pills'),
    crumb: $('#crumb-current'), sort: $('#sort'), dot: $('#filter-dot'), backdrop: $('#backdrop'),
    qv: $('#qv'), toast: $('#toast'), bagCount: $('#bag-count'), bagBody: $('#bag-body'), bagFoot: $('#bag-foot')
  };

  /* ---------- filtros / lista ---------- */
  function matches(p, { ignoreCat = false } = {}) {
    if (!ignoreCat && state.cat !== 'todos' && !p.cats.includes(state.cat)) return false;
    if (state.tipos.size && ![...state.tipos].some((t) => p.tipos.includes(t))) return false;
    const pm = precoMin(p);
    if (state.min != null && pm < state.min) return false;
    if (state.max != null && pm > state.max) return false;
    if (state.q) {
      const hay = norm([p.nome, p.descricao, ...p.cats.map(catName)].join(' '));
      if (!norm(state.q).split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  }
  function getList() {
    const list = PRODUTOS.filter((p) => matches(p));
    const s = state.sort;
    list.sort((a, b) =>
      s === 'price-asc' ? precoMin(a) - precoMin(b) :
      s === 'price-desc' ? precoMin(b) - precoMin(a) :
      s === 'az' ? a.nome.localeCompare(b.nome, 'pt-BR') :
      a.ranking - b.ranking);
    return list;
  }
  const hasFilters = () => state.tipos.size > 0 || state.min != null || state.max != null;
  const parseMoney = (v) => {
    const n = parseFloat(String(v).replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, ''));
    return Number.isFinite(n) ? n : null;
  };
  const moneyVal = (n) => (n == null ? '' : String(n).replace('.', ','));

  function filtersHTML() {
    const cats = CATEGORIAS.map((c) => {
      const n = PRODUTOS.filter((p) => matches(p, { ignoreCat: true }) && (c.id === 'todos' || p.cats.includes(c.id))).length;
      return `<li><button type="button" data-set-cat="${c.id}" class="${state.cat === c.id ? 'active' : ''}" aria-pressed="${state.cat === c.id}">${c.nome}<small>${n}</small></button></li>`;
    }).join('');
    const tipos = TIPOS.map((t) => `
      <label class="check"><input type="checkbox" data-set-tipo="${t.id}" ${state.tipos.has(t.id) ? 'checked' : ''}><span class="box">${ic('check')}</span>${t.nome}</label>`).join('');
    return `
      <div class="f-block"><h3>Categorias</h3><ul class="f-cats">${cats}</ul></div>
      <div class="f-block"><h3>Filtrar por Acabamento/Tipo</h3>${tipos}</div>
      <div class="f-block"><h3>Filtrar por Faixa de Preço</h3>
        <div class="price-row">
          <div><label>De R$</label><div class="money"><span>R$</span><input type="text" inputmode="decimal" data-price="min" placeholder="0,00" value="${moneyVal(state.min)}" aria-label="Preço mínimo"></div></div>
          <div><label>Até R$</label><div class="money"><span>R$</span><input type="text" inputmode="decimal" data-price="max" placeholder="0,00" value="${moneyVal(state.max)}" aria-label="Preço máximo"></div></div>
        </div>
        ${hasFilters() || state.q ? '<button type="button" class="f-clear" data-clear-filters>Limpar filtros</button>' : ''}
      </div>`;
  }
  function renderFilters() {
    const html = filtersHTML();
    els.sidebar.innerHTML = html;
    els.drawerBody.innerHTML = html;
    hydrateIcons(els.sidebar); hydrateIcons(els.drawerBody);
    els.dot.hidden = !hasFilters();
  }

  function mediaHTML(p) {
    if (!p.imagens.length) {
      return `<div class="ph"><img src="assets/logo-jessy-criativa.jpg" alt="" width="200" height="219"><span>Foto em breve</span></div>`;
    }
    const f = (i) => `style="object-position:${(p.focos && p.focos[i]) || '50% 50%'}"`;
    const alt = p.imagens[1] ? `<img class="alt" src="${p.imagens[1]}" alt="" loading="lazy" ${f(1)}>` : '';
    return `<img class="main" src="${p.imagens[0]}" alt="${esc(p.nome)}" loading="lazy" ${f(0)}>${alt}`;
  }
  function cardHTML(p, i) {
    const sel = defaultSel(p);
    const n = p.card.kitInicial ? `Kit inicial ${p.qtdMin} un. = ${brl(round2(p.qtdMin * p.card.preco))}` : p.card.nota;
    const badge = p.badge ? `<span class="badge ${p.badge.tom}"><b>${p.badge.l1}</b>${p.badge.l2 ? `<b>${p.badge.l2}</b>` : ''}</span>` : '';
    return `
      <article class="card" style="--i:${Math.min(i, 12)}" data-id="${p.id}">
        <div class="card-media ${p.imagens[1] ? 'has-alt' : ''}">
          <button type="button" class="media-btn" data-quick="${p.id}" aria-label="Espiar ${esc(p.nome)}">${mediaHTML(p)}</button>
          ${badge}
        </div>
        <div class="card-body">
          <h3 class="card-title"><button type="button" data-quick="${p.id}">${esc(p.nome)}</button></h3>
          <p class="card-price">${p.card.prefixo ? `<span class="pre">${p.card.prefixo}</span>` : ''}<strong>${brl(p.card.preco)}</strong><span class="suf">${p.card.sufixo}</span></p>
          <p class="card-note">${n.startsWith('mín') ? `(${n})` : n}</p>
          <div class="card-actions">
            <a class="btn btn-wa" href="${waProduto(p, sel, p.qtdMin)}" target="_blank" rel="noopener">${ic('whatsapp')}<span>Pedir no WhatsApp</span></a>
            <button type="button" class="btn btn-outline" data-quick="${p.id}">Espiar</button>
            <button type="button" class="btn-bag" data-add="${p.id}" aria-label="Adicionar ${esc(p.nome)} à sacola" title="+ Sacola">${ic('plus')}</button>
          </div>
        </div>
      </article>`;
  }
  function renderGrid() {
    const list = getList();
    els.grid.innerHTML = list.map(cardHTML).join('');
    hydrateIcons(els.grid);
    els.empty.hidden = list.length > 0;
    els.grid.hidden = list.length === 0;
    let t = `${list.length} ${list.length === 1 ? 'produto' : 'produtos'}`;
    if (state.q) t += ` para “${esc(state.q)}” · <button type="button" class="f-clear" data-clear-search style="margin:0">limpar busca</button>`;
    els.count.innerHTML = t;
    const applyBtn = $('#apply-filters');
    if (applyBtn) applyBtn.textContent = list.length ? `Ver ${list.length} ${list.length === 1 ? 'produto' : 'produtos'}` : 'Ver produtos';
  }
  function renderPills() {
    els.pills.innerHTML = CATEGORIAS.map((c) => `<button type="button" class="pill ${state.cat === c.id ? 'active' : ''}" data-cat="${c.id}" aria-pressed="${state.cat === c.id}">${c.curto}</button>`).join('');
    const a = $('.pill.active', els.pills);
    if (a) els.pills.scrollTo({ left: a.offsetLeft - (els.pills.clientWidth - a.offsetWidth) / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  function renderNavState() {
    $$('.main-nav a[data-cat]').forEach((a) => a.classList.toggle('active', state.cat !== 'todos' && a.dataset.cat === state.cat));
    els.crumb.textContent = state.cat === 'todos' ? 'Catálogo Personalizado' : `Catálogo Personalizado › ${catName(state.cat)}`;
  }
  function renderAll() { renderFilters(); renderGrid(); renderPills(); renderNavState(); }
  function setCat(id) { state.cat = id; renderAll(); }
  function clearFilters() {
    state.tipos.clear(); state.min = state.max = null; state.q = ''; state.cat = 'todos';
    $('#q-desktop').value = '';
    renderAll();
  }
  const goCatalog = () => $('#catalogo').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });

  /* ---------- camadas (modal / drawers) ---------- */
  let current = null, lastTrigger = null, scrollbarW = 0;
  const layerOf = (name) => $(`#layer-${name}`);
  function openLayer(layer, trigger) {
    if (current && current !== layer) closeLayer(current, true);
    if (current === layer) return;
    current = layer; lastTrigger = trigger || document.activeElement;
    scrollbarW = window.innerWidth - document.documentElement.clientWidth;
    document.body.classList.add('lock');
    if (scrollbarW) document.body.style.paddingRight = scrollbarW + 'px';
    layer.classList.add('open'); layer.setAttribute('aria-hidden', 'false');
    els.backdrop.classList.add('show');
    const focusEl = $('input[type="search"]', layer) || $('.qv-close, .icon-btn', layer) || layer;
    setTimeout(() => focusEl.focus({ preventScroll: true }), 60);
  }
  function closeLayer(layer, keepBackdrop) {
    if (!layer) return;
    layer.classList.remove('open'); layer.setAttribute('aria-hidden', 'true');
    if (current === layer) current = null;
    if (!keepBackdrop) {
      els.backdrop.classList.remove('show');
      document.body.classList.remove('lock');
      document.body.style.paddingRight = '';
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
    }
  }
  function trapFocus(e) {
    if (!current || e.key !== 'Tab') return;
    const f = $$('a[href], button:not([disabled]), input:not([disabled]), select, [tabindex]:not([tabindex="-1"])', current).filter((x) => x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------- animação numérica ---------- */
  function setNum(el, value, animate = true) {
    const prev = el.dataset.v === undefined ? null : parseFloat(el.dataset.v);
    el.dataset.v = value;
    if (el._raf) cancelAnimationFrame(el._raf);
    if (prev === null || prev === value || !animate || reduceMotion) { el.textContent = brl(value); return; }
    const t0 = performance.now(), dur = 420;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = brl(prev + (value - prev) * e);
      if (k < 1) el._raf = requestAnimationFrame(step);
    };
    el._raf = requestAnimationFrame(step);
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  }

  /* ---------- quick view (Espiar) ---------- */
  const qv = { p: null, sel: {}, qtd: 1, img: 0 };
  function qvHTML(p) {
    const thumbs = p.imagens.length > 1
      ? `<div class="qv-thumbs">${p.imagens.map((src, i) => `<button type="button" class="qv-thumb" data-qv-thumb="${i}" aria-label="Ver foto ${i + 1}"><img src="${src}" alt=""></button>`).join('')}</div>` : '';
    const main = p.imagens.length
      ? `<img id="qv-img" src="${p.imagens[0]}" alt="${esc(p.nome)}" style="object-position:${(p.focos && p.focos[0]) || '50% 50%'}">`
      : `<div class="ph"><img src="assets/logo-jessy-criativa.jpg" alt="" width="200" height="219"><span>Foto em breve</span></div>`;
    const grupos = (p.grupos || []).map((g) => `
      <div class="qv-sec"><h3 id="g-${g.id}">${g.rotulo}</h3>
        <div class="chips" role="radiogroup" aria-labelledby="g-${g.id}">
          ${g.opcoes.map((o) => `<button type="button" role="radio" class="chip" data-qv-opt="${g.id}:${o.id}" aria-checked="false">${o.rotulo}${o.preco != null ? `<small>${brl(o.preco)}${p.unidade === 'kit' ? '' : '/' + p.unidade}</small>` : ''}</button>`).join('')}
        </div>
      </div>`).join('');
    const faixas = p.preco.faixas && p.preco.faixas.length > 1 ? [...p.preco.faixas].sort((a, b) => a.de - b.de) : null;
    const tiers = faixas ? `
      <div class="qv-sec"><h3>Preço por quantidade</h3>
        <table class="tiers"><tbody>${faixas.map((f, i) => {
          const nx = faixas[i + 1];
          return `<tr data-tier="${f.de}"><td>${nx ? `${f.de} a ${nx.de - 1} unidades` : `A partir de ${f.de} unidades`}${f.atacado ? ' (atacado)' : ''}</td><td>${brl(f.valor)}/un</td></tr>`;
        }).join('')}</tbody></table>
      </div>` : '';
    const presets = p.qtdAtalhos.map((q) => `<button type="button" class="chip" data-qv-preset="${q}" aria-pressed="false">${(p.qtdRotulos && p.qtdRotulos[q]) ? `${p.qtdRotulos[q]}<small>${qtdLabel(p, q)}</small>` : qtdLabel(p, q)}</button>`).join('');
    return `
      <button type="button" class="icon-btn qv-close" data-close aria-label="Fechar"><i data-i="x"></i></button>
      <div class="qv-grid">
        <div class="qv-gallery"><div class="qv-main">${main}</div>${thumbs}</div>
        <div class="qv-info">
          <p class="qv-cats">${p.cats.map(catName).join(' · ')}</p>
          <h2 id="qv-title">${esc(p.nome)}</h2>
          <div class="qv-price">
            <span class="num qv-unit" data-qv-unit></span><span class="qv-unit-suf">/${p.unidade}</span>
            <span class="tag-atacado" data-qv-tag hidden>${ic('check')} Desconto Atacado Aplicado!</span>
          </div>
          <p class="qv-hint" data-qv-hint aria-live="polite"></p>
          <p class="qv-desc">${esc(p.descricao)}</p>
          <ul class="qv-list">${p.detalhes.map((d) => `<li>${ic('check')}<span>${esc(d)}</span></li>`).join('')}</ul>
          ${grupos}
          <div class="qv-sec"><h3>Quantidade</h3>
            <div class="chips" style="margin-bottom:10px">${presets}</div>
            <div class="qty-row">
              <div class="stepper"><button type="button" data-qv-step="-1" aria-label="Diminuir quantidade">${ic('minus')}</button><input type="number" inputmode="numeric" min="${p.qtdMin}" max="9999" step="1" data-qv-qty aria-label="Quantidade"><button type="button" data-qv-step="1" aria-label="Aumentar quantidade">${ic('plus')}</button></div>
              <span class="qty-min" data-qv-min>${p.qtdMin > 1 ? `Mínimo de ${p.qtdMin} un.` : ''}</span>
            </div>
          </div>
          ${tiers}
          <div class="qv-total"><span>Valor estimado<small data-qv-calc></small></span><span class="num" data-qv-total></span></div>
          <div class="qv-actions">
            <a class="btn btn-wa" data-qv-wa href="#" target="_blank" rel="noopener">${ic('whatsapp')} Pedir no WhatsApp</a>
            <button type="button" class="btn btn-outline" data-qv-add>${ic('plus')} Sacola</button>
          </div>
          <p class="qv-note">Você envia as fotos pelo WhatsApp depois de abrir a conversa.</p>
        </div>
      </div>`;
  }
  function openQV(id, trigger) {
    const p = byId(id); if (!p) return;
    Object.assign(qv, { p, sel: defaultSel(p), qtd: p.qtdMin, img: 0 });
    els.qv.innerHTML = qvHTML(p);
    hydrateIcons(els.qv);
    els.qv.scrollTop = 0;
    updateQV(true);
    openLayer(layerOf('qv'), trigger);
  }
  function updateQV(first) {
    const { p, sel } = qv; const qtd = Math.max(qv.qtd, p.qtdMin);
    const { valor, faixa } = precoUnit(p, qtd, sel);
    setNum($('[data-qv-unit]', els.qv), valor, !first);
    setNum($('[data-qv-total]', els.qv), totalDe(p, qtd, sel), !first);
    $('[data-qv-calc]', els.qv).textContent = `${qtdLabel(p, qtd)} × ${brl(valor)}`;
    $('[data-qv-tag]', els.qv).hidden = !(faixa && faixa.atacado);
    const at = (p.preco.faixas || []).find((f) => f.atacado);
    const hint = $('[data-qv-hint]', els.qv);
    hint.textContent = at ? (qtd >= at.de ? `Atacado aplicado: ${brl(at.valor)} por unidade.` : `Faltam ${at.de - qtd} un. para o preço de atacado: ${brl(at.valor)}/un.`) : '';
    $$('[data-tier]', els.qv).forEach((tr) => {
      const f = [...p.preco.faixas].sort((a, b) => a.de - b.de);
      const idx = f.findIndex((x) => x.de === +tr.dataset.tier);
      tr.classList.toggle('on', qtd >= f[idx].de && (!f[idx + 1] || qtd < f[idx + 1].de));
    });
    $$('[data-qv-opt]', els.qv).forEach((b) => { const [g, o] = b.dataset.qvOpt.split(':'); b.setAttribute('aria-checked', String(sel[g] === o)); });
    $$('[data-qv-preset]', els.qv).forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.qvPreset === qtd)));
    const input = $('[data-qv-qty]', els.qv);
    if (document.activeElement !== input) input.value = qtd;
    $('[data-qv-step="-1"]', els.qv).disabled = qtd <= p.qtdMin;
    const minEl = $('[data-qv-min]', els.qv);
    minEl.classList.toggle('warn', qv.qtd < p.qtdMin);
    $$('.qv-thumb', els.qv).forEach((t, i) => t.classList.toggle('active', i === qv.img));
    $('[data-qv-wa]', els.qv).href = waProduto(p, sel, qtd);
  }

  /* ---------- sacola ---------- */
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem('jessy_sacola_v1') || '[]').filter((i) => byId(i.id)); } catch (e) { bag = []; }
  const saveBag = () => { try { localStorage.setItem('jessy_sacola_v1', JSON.stringify(bag)); } catch (e) { /* ignore */ } };
  const bagKey = (i) => i.id + '|' + JSON.stringify(i.sel);
  const bagQtd = () => bag.reduce((s, i) => s + i.qtd, 0);
  const bagItems = () => bag.reduce((s, i) => s + 1, 0);
  function addToBag(p, sel, qtd) {
    const item = { id: p.id, sel: { ...sel }, qtd };
    const ex = bag.find((i) => bagKey(i) === bagKey(item));
    if (ex) ex.qtd = Math.min(9999, ex.qtd + qtd); else bag.push(item);
    saveBag(); renderBag(true);
  }
  function renderBag(bump) {
    const n = bagItems();
    els.bagCount.hidden = n === 0; els.bagCount.textContent = n;
    if (bump && n) { els.bagCount.classList.remove('bump'); void els.bagCount.offsetWidth; els.bagCount.classList.add('bump'); }
    if (!bag.length) {
      els.bagBody.innerHTML = `<div class="bag-empty">${ic('shopping-bag')}<h3>Sua sacola está vazia</h3><p>Use o botão <strong>+</strong> nos produtos para montar um combo e enviar tudo de uma vez pelo WhatsApp.</p></div>`;
      els.bagFoot.innerHTML = `<button type="button" class="btn btn-primary btn-block" data-close>Ver produtos</button>`;
      hydrateIcons(els.bagBody);
      return;
    }
    let total = 0;
    els.bagBody.innerHTML = bag.map((it, idx) => {
      const p = byId(it.id); const qtd = Math.max(it.qtd, p.qtdMin);
      const t = totalDe(p, qtd, it.sel); total += t;
      const thumb = p.imagens.length ? `<div class="bag-thumb"><img src="${p.imagens[0]}" alt="" style="object-position:${(p.focos && p.focos[0]) || '50% 50%'}"></div>` : `<div class="bag-thumb ph-t"><img src="assets/logo-jessy-criativa.jpg" alt=""></div>`;
      return `
        <div class="bag-item">${thumb}
          <div>
            <h3>${esc(p.nome)}</h3>
            ${opcaoTexto(p, it.sel) ? `<p class="bag-opt">${esc(opcaoTexto(p, it.sel))}</p>` : ''}
            <div class="bag-line">
              <div class="stepper"><button type="button" data-bag-step="-1" data-idx="${idx}" aria-label="Diminuir" ${qtd <= p.qtdMin ? 'disabled' : ''}>${ic('minus')}</button><input type="number" inputmode="numeric" min="${p.qtdMin}" max="9999" value="${qtd}" data-bag-qty data-idx="${idx}" aria-label="Quantidade de ${esc(p.nome)}"><button type="button" data-bag-step="1" data-idx="${idx}" aria-label="Aumentar">${ic('plus')}</button></div>
              <span class="bag-price">${brl(t)}</span>
            </div>
            <button type="button" class="bag-rm" data-bag-rm="${idx}">Remover</button>
          </div>
        </div>`;
    }).join('');
    els.bagFoot.innerHTML = `
      <div class="bag-sum"><span>Total estimado</span><span class="num" id="bag-total"></span></div>
      <a class="btn btn-wa btn-block" id="bag-send" href="${waUrl(bagMessage())}" target="_blank" rel="noopener" style="min-height:50px">${ic('whatsapp', 'fill')} Enviar pedido no WhatsApp</a>
      <small>Valores estimados. Confirmamos tudo com você no atendimento e você envia as fotos pelo chat.</small>
      <button type="button" class="bag-clear" data-bag-clear>Esvaziar sacola</button>`;
    $('#bag-total').textContent = brl(round2(total));
    hydrateIcons(els.bagBody); hydrateIcons(els.bagFoot);
  }
  function bagMessage() {
    let total = 0;
    const blocos = bag.map((it, i) => {
      const p = byId(it.id); const qtd = Math.max(it.qtd, p.qtdMin); const t = totalDe(p, qtd, it.sel); total += t;
      const opc = opcaoTexto(p, it.sel);
      return [`*${i + 1}) ${p.nome}*`, opc ? `• Opção/Acabamento: ${opc}` : null, `• Quantidade: ${qtdLabel(p, qtd)}`, `• Valor estimado: ${brl(t)}`].filter(Boolean).join('\n');
    });
    return [`${MSG_SAUDACAO} Gostaria de fazer um pedido combinado pelo site:`, '', blocos.join('\n\n'), '', `*Total estimado: ${brl(round2(total))}*`, '', 'Como faço para enviar as fotos para personalização?'].join('\n');
  }
  function bagChange(idx, qtd) {
    const it = bag[idx]; if (!it) return;
    const p = byId(it.id);
    it.qtd = Math.min(9999, Math.max(p.qtdMin, Number.isFinite(qtd) ? qtd : p.qtdMin));
    saveBag(); renderBag();
  }

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg, withBag) {
    els.toast.innerHTML = `<span>${esc(msg)}</span>${withBag ? '<button type="button" data-open="bag">Ver sacola</button>' : ''}`;
    els.toast.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => els.toast.classList.remove('show'), 3600);
  }

  /* ---------- busca (modal mobile) ---------- */
  function renderSearchResults(q) {
    const box = $('#search-results');
    if (!q.trim()) {
      box.innerHTML = `<p class="sr-title">Categorias</p><div class="sr-cats">${CATEGORIAS.filter((c) => c.id !== 'todos').map((c) => `<button type="button" class="pill" data-cat="${c.id}" data-close-go>${c.curto}</button>`).join('')}</div>`;
      return;
    }
    const words = norm(q).split(/\s+/);
    const list = PRODUTOS.filter((p) => { const h = norm([p.nome, p.descricao, ...p.cats.map(catName)].join(' ')); return words.every((w) => h.includes(w)); }).slice(0, 6);
    if (!list.length) {
      box.innerHTML = `<p class="sr-title">Nada encontrado</p><p style="padding:0 4px 8px">Não achamos “${esc(q)}”. Que tal pedir um orçamento personalizado?</p><a class="btn btn-wa btn-block" href="${waUrl(`${MSG_SAUDACAO} Vim pelo site e gostaria de um orçamento: ${q}`)}" target="_blank" rel="noopener">${ic('whatsapp')} Pedir no WhatsApp</a>`;
      hydrateIcons(box); return;
    }
    box.innerHTML = `<p class="sr-title">Produtos</p>${list.map((p) => `
      <button type="button" class="sr-item" data-quick="${p.id}">
        <span class="sr-thumb ${p.imagens.length ? '' : 'ph-t'}"><img src="${p.imagens[0] || 'assets/logo-jessy-criativa.jpg'}" alt="" ${p.imagens.length ? `style="object-position:${(p.focos && p.focos[0]) || '50% 50%'}"` : ''}></span>
        <span><strong>${esc(p.nome)}</strong><small>${p.card.prefixo ? p.card.prefixo + ' ' : ''}${brl(p.card.preco)}${p.card.sufixo}</small></span>
      </button>`).join('')}
      <button type="button" class="btn btn-primary btn-block" style="margin-top:10px" data-search-all>Ver todos os resultados</button>`;
  }
  function applySearch(q) {
    state.q = q.trim(); $('#q-desktop').value = state.q; $('#q-mobile').value = state.q;
    state.cat = 'todos'; renderAll();
  }

  /* ---------- FAQ ---------- */
  function renderFAQ() {
    $('#faq-list').innerHTML = FAQ.map((f, i) => `
      <div class="acc-item">
        <h3><button type="button" class="acc-q" aria-expanded="false" aria-controls="faq-a-${i}" id="faq-q-${i}"><span>${f.q}</span>${ic('chevron-down')}</button></h3>
        <div class="acc-a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}"><div><p>${f.a}</p></div></div>
      </div>`).join('');
    hydrateIcons($('#faq-list'));
  }

  /* ---------- eventos ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target;
    const c = (sel) => t.closest(sel);
    let el;

    if ((el = c('[data-quick]'))) { openQV(el.dataset.quick, el); return; }
    if ((el = c('[data-add]'))) {
      const p = byId(el.dataset.add); addToBag(p, defaultSel(p), p.qtdMin);
      toast('Adicionado à sacola', true); return;
    }
    if ((el = c('[data-open]'))) {
      const name = el.dataset.open; const layer = layerOf(name);
      if (name === 'search') { renderSearchResults($('#q-mobile').value); }
      if (name === 'bag') renderBag();
      els.toast.classList.remove('show');
      openLayer(layer, el); return;
    }
    if (c('[data-search-all]')) { const q = $('#q-mobile').value; closeLayer(current); applySearch(q); setTimeout(goCatalog, 320); return; }
    if ((el = c('[data-close-go]'))) { closeLayer(current); setCat(el.dataset.cat); setTimeout(goCatalog, 320); return; }
    if (c('[data-close]')) { closeLayer(current); return; }
    if (t === els.backdrop) { closeLayer(current); return; }

    if ((el = c('[data-dropdown]'))) {
      const dd = el.closest('.dropdown'); const open = !dd.classList.contains('open');
      dd.classList.toggle('open', open); el.setAttribute('aria-expanded', String(open)); return;
    }
    $$('.dropdown.open').forEach((d) => { if (!d.contains(t)) { d.classList.remove('open'); $('[data-dropdown]', d).setAttribute('aria-expanded', 'false'); } });

    if ((el = c('[data-set-cat]'))) { setCat(el.dataset.setCat); return; }
    if ((el = c('.pill[data-cat], a[data-cat], .breadcrumb a[data-cat]'))) {
      setCat(el.dataset.cat);
      if (el.dataset.scroll === 'top') { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); }
      else if (el.matches('button.pill')) goCatalog();
      return;
    }
    if (c('[data-clear-filters]')) { clearFilters(); return; }
    if (c('[data-clear-search]')) { state.q = ''; $('#q-desktop').value = ''; $('#q-mobile').value = ''; renderAll(); return; }

    const acc = c('.acc-q');
    if (acc) { const item = acc.closest('.acc-item'); const open = !item.classList.contains('open'); item.classList.toggle('open', open); acc.setAttribute('aria-expanded', String(open)); return; }

    /* quick view */
    if (c('#qv')) {
      if ((el = c('[data-qv-thumb]'))) {
        qv.img = +el.dataset.qvThumb; const img = $('#qv-img');
        img.style.opacity = 0;
        setTimeout(() => { img.src = qv.p.imagens[qv.img]; img.style.objectPosition = (qv.p.focos && qv.p.focos[qv.img]) || '50% 50%'; img.style.opacity = 1; }, 160);
        updateQV(); return;
      }
      if ((el = c('[data-qv-opt]'))) { const [g, o] = el.dataset.qvOpt.split(':'); qv.sel[g] = o; updateQV(); return; }
      if ((el = c('[data-qv-preset]'))) { qv.qtd = +el.dataset.qvPreset; updateQV(); return; }
      if ((el = c('[data-qv-step]'))) { qv.qtd = Math.min(9999, Math.max(qv.p.qtdMin, Math.max(qv.qtd, qv.p.qtdMin) + +el.dataset.qvStep)); updateQV(); return; }
      if (c('[data-qv-add]')) {
        addToBag(qv.p, qv.sel, Math.max(qv.qtd, qv.p.qtdMin)); closeLayer(current); toast('Adicionado à sacola', true); return;
      }
    }

    /* sacola */
    if ((el = c('[data-bag-step]'))) { const i = +el.dataset.idx; bagChange(i, bag[i].qtd + +el.dataset.bagStep); const b = $(`[data-bag-step="${el.dataset.bagStep}"][data-idx="${i}"]`); if (b && !b.disabled) b.focus(); return; }
    if ((el = c('[data-bag-rm]'))) { bag.splice(+el.dataset.bagRm, 1); saveBag(); renderBag(); return; }
    if (c('[data-bag-clear]')) { bag = []; saveBag(); renderBag(); return; }
  });

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.matches('[data-qv-qty]')) {
      const n = parseInt(t.value, 10);
      if (Number.isFinite(n) && n > 0) { qv.qtd = Math.min(9999, n); updateQV(); }
      else { qv.qtd = 0; updateQV(); }
      return;
    }
    if (t.matches('[data-price]')) {
      const v = parseMoney(t.value);
      state[t.dataset.price] = v;
      $$(`[data-price="${t.dataset.price}"]`).forEach((x) => { if (x !== t) x.value = t.value; });
      clearTimeout(t._d); t._d = setTimeout(() => { renderGrid(); els.dot.hidden = !hasFilters(); }, 350);
      return;
    }
    if (t.id === 'q-desktop') {
      clearTimeout(t._d); t._d = setTimeout(() => { state.q = t.value.trim(); $('#q-mobile').value = state.q; renderFilters(); renderGrid(); }, 200);
      return;
    }
    if (t.id === 'q-mobile') { renderSearchResults(t.value); }
  });
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('[data-qv-qty]')) { qv.qtd = Math.max(qv.p.qtdMin, parseInt(t.value, 10) || qv.p.qtdMin); t.value = qv.qtd; updateQV(); return; }
    if (t.matches('[data-bag-qty]')) { bagChange(+t.dataset.idx, parseInt(t.value, 10)); return; }
    if (t.matches('[data-set-tipo]')) {
      t.checked ? state.tipos.add(t.dataset.setTipo) : state.tipos.delete(t.dataset.setTipo);
      renderFilters(); renderGrid(); return;
    }
    if (t === els.sort) { state.sort = t.value; renderGrid(); }
  });
  document.addEventListener('focusout', (e) => {
    if (e.target.matches && e.target.matches('[data-qv-qty]')) { e.target.value = Math.max(qv.qtd, qv.p.qtdMin); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (current) closeLayer(current);
      $$('.dropdown.open').forEach((d) => { d.classList.remove('open'); $('[data-dropdown]', d).setAttribute('aria-expanded', 'false'); });
    }
    trapFocus(e);
  });
  $('#search-form').addEventListener('submit', (e) => { e.preventDefault(); state.q = $('#q-desktop').value.trim(); renderAll(); goCatalog(); });
  $('#search-modal-form').addEventListener('submit', (e) => { e.preventDefault(); const q = $('#q-mobile').value; closeLayer(current); applySearch(q); setTimeout(goCatalog, 320); });

  /* ---------- header: encolhe ao rolar + altura para sticky ---------- */
  let scrolled = false;
  const onScroll = () => {
    const y = window.scrollY;
    if (!scrolled && y > 120) { scrolled = true; els.header.classList.add('scrolled'); }
    else if (scrolled && y < 10) { scrolled = false; els.header.classList.remove('scrolled'); }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  const setHeaderH = () => document.documentElement.style.setProperty('--header-h', els.header.offsetHeight + 'px');
  if ('ResizeObserver' in window) new ResizeObserver(setHeaderH).observe(els.header); else window.addEventListener('resize', setHeaderH);

  /* ---------- banner carrossel ---------- */
  const banner = (() => {
    const track = $('#banner-track'); if (!track) return;
    const slides = $$('.slide', track), dots = $$('.dot');
    let idx = 0, timer = null, paused = false;
    const setActive = (i) => {
      if (i === idx && slides[i].classList.contains('active')) return;
      idx = i;
      slides.forEach((s, k) => s.classList.toggle('active', k === i));
      dots.forEach((d, k) => { d.classList.toggle('active', k === i); k === i ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'); });
    };
    const go = (i) => {
      const n = (i + slides.length) % slides.length;
      track.scrollTo({ left: n * track.clientWidth, behavior: reduceMotion ? 'auto' : 'smooth' });
      setActive(n);
    };
    track.addEventListener('scroll', () => setActive(Math.round(track.scrollLeft / track.clientWidth)), { passive: true });
    document.addEventListener('click', (e) => {
      const a = e.target.closest('[data-banner]'); const d = e.target.closest('[data-dot]');
      if (a) { go(idx + +a.dataset.banner); restart(); }
      else if (d) { go(+d.dataset.dot); restart(); }
    });
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { go(idx + 1); restart(); } else if (e.key === 'ArrowLeft') { go(idx - 1); restart(); }
    });
    const stop = () => { clearInterval(timer); timer = null; };
    const start = () => { if (reduceMotion || paused || timer) return; timer = setInterval(() => go(idx + 1), 7000); };
    const restart = () => { stop(); start(); };
    const hold = (v) => { paused = v; v ? stop() : start(); };
    const hero = $('#banner');
    hero.addEventListener('mouseenter', () => hold(true)); hero.addEventListener('mouseleave', () => hold(false));
    hero.addEventListener('focusin', () => hold(true)); hero.addEventListener('focusout', () => hold(false));
    hero.addEventListener('touchstart', () => hold(true), { passive: true });
    hero.addEventListener('touchend', () => setTimeout(() => hold(false), 4000), { passive: true });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    window.addEventListener('resize', () => track.scrollTo({ left: idx * track.clientWidth, behavior: 'auto' }));
    start();
  })();

  /* ---------- inicialização ---------- */
  function init() {
    const phone = LOJA.telefoneExibicao;
    const generic = waUrl(`${MSG_SAUDACAO} Vim pelo site e gostaria de fazer um orçamento.`);
    const custom = waUrl(`${MSG_SAUDACAO} Vim pelo site e gostaria de pedir uma peça personalizada que não encontrei no catálogo.`);
    $$('[data-wa-generic]').forEach((a) => (a.href = generic));
    $$('[data-wa-custom]').forEach((a) => (a.href = custom));
    $('#dd-phone').textContent = phone; $('#dd-hours').textContent = LOJA.horario;
    $('#f-phone').textContent = phone; $('#f-hours').textContent = LOJA.horario;
    if (LOJA.email) { $('#f-email-li').hidden = false; const m = $('#f-email'); m.textContent = LOJA.email; m.href = 'mailto:' + LOJA.email; }
    $('#link-instagram').href = LOJA.instagram; $('#link-tiktok').href = LOJA.tiktok;
    $('#year').textContent = new Date().getFullYear();
    hydrateIcons();
    renderFAQ(); renderAll(); renderBag(); setHeaderH(); onScroll();
  }
  init();
})();
