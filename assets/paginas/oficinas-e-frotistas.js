(function () {
  const S = window.Sermi, $ = id => document.getElementById(id);
  const lojas = S.LOJAS.filter(l => !l.cd), cd = S.LOJAS.find(l => l.cd), MAX = 40;
  $('foto-cd').src = cd.foto; $('foto-cd').alt = S.lojaAlt(cd);
  $('loja').innerHTML = lojas.map((l, i) => `<option value="${i}">${l.nome}</option>`).join('');
  $('pecas').innerHTML = S.catalogo().map(p => `<option value="${p.nome.replace(/"/g, '&quot;')} (cód. ${p.sku})"></option>`).join('');
  $('dia').innerHTML = [71911, 72069, 70425, 75371, 71595, 63714].map(id => S.catalogo().find(p => p.id === id)).filter(Boolean).map(p => S.card(p)).join('');

  /* ---- Lista de peças: fica só nesta página até o cliente enviar no WhatsApp ---- */
  const ol = $('linhas');
  let serie = 0;
  function linha(valor = '') {
    const k = ++serie, li = document.createElement('li');
    li.innerHTML = `<div class="campo of-peca"><label for="p${k}">Peça ou código</label><input class="input" id="p${k}" data-c="peca" type="text" list="pecas" autocomplete="off"></div>
      <div class="campo of-veiculo"><label for="v${k}">Veículo e ano <span>(se souber)</span></label><input class="input" id="v${k}" data-c="veiculo" type="text" autocomplete="off"></div>
      <div class="campo of-qtd"><label for="q${k}">Qtd.</label><input class="input" id="q${k}" data-c="qtd" type="number" inputmode="numeric" min="1" max="999" value="1"></div>
      <button class="of-tirar" type="button">${S.ic('x')}</button>`;
    li.querySelector('[data-c=peca]').value = valor;
    ol.append(li);
    return li;
  }
  function arruma() {
    [...ol.children].forEach((li, i, t) => {
      const b = li.querySelector('.of-tirar');
      b.setAttribute('aria-label', `Tirar a peça ${i + 1}`);
      b.hidden = t.length === 1;
    });
    $('mais').hidden = ol.children.length >= MAX;
  }
  function erro(msg) {
    const c = ol.querySelector('[data-c=peca]');
    let p = $('erro-lista');
    if (!p && msg) { p = document.createElement('p'); p.id = 'erro-lista'; p.className = 'ct-erro'; p.setAttribute('role', 'alert'); }
    if (p) { p.textContent = msg; c.closest('.campo').append(p); }
    if (msg) { c.setAttribute('aria-invalid', 'true'); c.setAttribute('aria-describedby', 'erro-lista'); c.focus(); } else { c.removeAttribute('aria-invalid'); c.removeAttribute('aria-describedby'); }
  }
  $('mais').addEventListener('click', () => { const li = linha(); arruma(); li.querySelector('input').focus(); });
  ol.addEventListener('click', e => {
    const b = e.target.closest('.of-tirar'); if (!b) return;
    b.closest('li').remove(); arruma(); $('mais').focus();
  });
  ol.addEventListener('input', () => erro(''));
  ol.addEventListener('keydown', e => { /* Enter pula para a próxima peça em vez de enviar */
    if (e.key !== 'Enter' || !e.target.matches('input')) return;
    e.preventDefault();
    if (e.target.dataset.c === 'peca' && !e.target.value.trim()) return;
    const prox = e.target.closest('li').nextElementSibling || (ol.children.length < MAX && linha());
    arruma();
    if (prox) prox.querySelector('input').focus();
  });
  ol.addEventListener('paste', e => {
    if (!e.target.matches('[data-c=peca]')) return;
    const itens = e.clipboardData.getData('text').split(/\r?\n/).map(t => t.trim()).filter(Boolean);
    if (itens.length < 2) return;
    e.preventDefault();
    let li = e.target.closest('li');
    itens.slice(0, MAX - ol.children.length + 1).forEach((t, i) => {
      /* "2x filtro" ou "2 x filtro" vira quantidade 2 */
      const m = t.match(/^(\d{1,3})\s*x\s+(.+)$/i);
      if (i) { const nova = linha(); li.after(nova); li = nova; }
      li.querySelector('[data-c=peca]').value = m ? m[2] : t;
      if (m) li.querySelector('[data-c=qtd]').value = Math.max(1, Number(m[1]));
    });
    erro(''); arruma(); li.querySelector('[data-c=peca]').focus();
  });
  $('lista').addEventListener('submit', e => {
    e.preventDefault();
    const itens = [...ol.children].map(li => Object.fromEntries([...li.querySelectorAll('[data-c]')].map(c => [c.dataset.c, c.value.trim()]))).filter(i => i.peca);
    if (!itens.length) return erro('Escreva pelo menos uma peça.');
    const empresa = $('empresa').value.trim();
    const msg = ['Olá! Quero cotar estas peças:', ...itens.map((i, n) => `${n + 1}. ${Math.max(1, Number(i.qtd) || 1)}x ${i.peca}${i.veiculo ? ` (veículo: ${i.veiculo})` : ''}`), ...(empresa ? ['', `Empresa: ${empresa}`] : [])].join('\n');
    open(`https://wa.me/${lojas[$('loja').value].zap}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
  linha(); linha(); arruma();
})();
