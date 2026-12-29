(function () {
  const S = window.Sermi;
  // ícones
  document.querySelectorAll('[data-icone]').forEach(el => el.insertAdjacentHTML('afterbegin', S.ic(el.dataset.icone)));
  document.querySelector('[data-ant]').innerHTML = S.ic('esq');
  document.querySelector('[data-prox]').innerHTML = S.ic('dir');
  S.carrossel(document.getElementById('carrossel'));



  // vitrine: peça esgotada vai para o fim da fila
  const temAntes = (a, b) => (b.est > 0) - (a.est > 0);
  document.getElementById('vendidos').innerHTML = [...window.SERMI_VENDIDOS.vitrine].sort(temAntes).map(p => S.card(p)).join('');

  // prateleiras por categoria
  const V = window.SERMI_VITRINES || {};
  document.getElementById('prateleiras').innerHTML = Object.entries(V).map(([cat, lista], i) => {
    const id = 'prat-' + i;
    return `<section class="secao secao-prateleira" aria-labelledby="t-${id}"><div class="container">
      <div class="secao-cabeca"><h2 id="t-${id}">${cat}</h2><span class="rolar-par"><a class="link-seta" href="categoria.html?cat=${cat}">Ver todos</a><button class="rolar" type="button" data-rolar="${id}" data-dir="-1" aria-label="Voltar em ${cat}"></button><button class="rolar" type="button" data-rolar="${id}" data-dir="1" aria-label="Avançar em ${cat}"></button></span></div>
      <ul class="vitrine vitrine-trilho" id="${id}">${[...lista].sort(temAntes).map(p => S.card(p)).join('')}</ul>
    </div></section>`;
  }).join('');

  // celular: um departamento por vez, trocado pelas abas (no computador aparecem todos)
  const prat = document.getElementById('prateleiras'), secoes = [...prat.children];
  prat.insertAdjacentHTML('afterbegin', `<div class="prat-abas" role="group" aria-label="Escolha o departamento">${Object.keys(V).map((c) => `<button class="tipo-chip" type="button">${c}</button>`).join('')}</div>`);
  const abas = prat.firstElementChild;
  const mostraPrat = (n) => { secoes.forEach((s, i) => s.classList.toggle('ativa', i === n)); [...abas.children].forEach((b, i) => b.setAttribute('aria-pressed', i === n)); };
  abas.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    mostraPrat([...abas.children].indexOf(b));
    abas.scrollTo({ left: b.offsetLeft - (abas.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
  });
  mostraPrat(0);

  // setas dos trilhos
  document.querySelectorAll('.rolar').forEach(b => {
    b.innerHTML = S.ic(b.dataset.dir === '1' ? 'dir' : 'esq');
    const t = document.getElementById(b.dataset.rolar);
    b.addEventListener('click', () => {
      const de = t.scrollLeft, alvo = Math.max(0, Math.min(t.scrollWidth - t.clientWidth, de + Number(b.dataset.dir) * (t.clientWidth - parseFloat(getComputedStyle(t).paddingLeft) - parseFloat(getComputedStyle(t).paddingRight) + parseFloat(getComputedStyle(t).columnGap))));
      t.scrollTo({ left: alvo, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      setTimeout(() => { if (Math.abs(t.scrollLeft - de) < 2) t.scrollLeft = alvo; }, 350);
    });
    const atualiza = () => { const fim = t.scrollWidth - t.clientWidth - 8; b.disabled = b.dataset.dir === "1" ? t.scrollLeft >= fim : t.scrollLeft <= 8; };
    t.addEventListener('scroll', atualiza, { passive: true }); addEventListener('resize', atualiza); atualiza();
  });

  // lojas
  document.getElementById('lista-lojas').innerHTML = S.LOJAS.map(l => `<article class="loja">
    <img class="loja-foto" src="${l.foto}" alt="${S.lojaAlt(l)}" loading="lazy">
    <div class="loja-info">
      <h3>${l.nome}${l.tag ? `<span class="tag">${l.tag}</span>` : ''}</h3>
      <p>${S.ic('pin')}<span>${l.end}</span></p>
      <p>${S.ic('fone')}<a href="tel:+55${l.fone.replace(/\D/g, '')}">${l.fone}</a></p>
      <div class="loja-acoes"><a class="btn btn-contorno" href="${S.mapa(l.end)}" target="_blank" rel="noopener">${S.ic('pin')}Como chegar</a><a class="btn btn-zap" href="${S.lojaZap(l)}" target="_blank" rel="noopener">${S.ic('conversa')}WhatsApp</a></div>
    </div>
  </article>`).join('') + `<article class="loja loja-cta">
    <div class="loja-info">
      <h3>Não sabe qual peça pedir?</h3>
      <p>Mande o modelo, o ano ou uma foto da peça antiga. Um vendedor responde e separa na loja mais perto de você.</p>
      <div class="loja-acoes"><a class="btn btn-claro" href="${S.ZAP}" target="_blank" rel="noopener">${S.ic('conversa')}Chamar no WhatsApp</a></div>
    </div>
    <img class="cta-foto" src="assets/fotos/mecanico.webp" alt="Mecânico mostrando uma lista de peças a um cliente, com um caminhão ao fundo" width="1000" height="667" loading="lazy">
  </article>`;
})();
