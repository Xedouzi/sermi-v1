(function () {
  const S = window.Sermi;
  document.querySelectorAll('[data-icone]').forEach(el => el.outerHTML = S.ic(el.dataset.icone));

  const lista = document.getElementById('lista');
  const aviso = document.getElementById('aviso');
  let cidade = 'Todas', distancias = null;

  const embed = (l) => 'https://www.google.com/maps?q=' + encodeURIComponent('Sermi Auto Peças, ' + l.end) + '&z=15&output=embed';
  const km = (a, b) => { const r = Math.PI / 180, x = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lng - a.lng) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };

  function desenha() {
    let lojas = S.LOJAS.filter(l => cidade === 'Todas' || l.cidade === cidade);
    if (distancias) lojas = [...lojas].sort((a, b) => distancias[a.nome] - distancias[b.nome]);
    lista.innerHTML = lojas.map((l, i) => `<li class="nl-loja">
      <div class="nl-midia">
        <img class="nl-foto" src="${l.foto}" alt="${S.lojaAlt(l)}" loading="lazy">
        <div class="nl-mapa-card" id="mapa-${i}" hidden></div>
      </div>
      <div class="nl-info">
        <h2>${l.nome}${l.tag ? `<span class="tag">${l.tag}</span>` : ''}</h2>
        ${distancias ? `<p class="nl-dist">A cerca de ${Math.round(distancias[l.nome])} km de você</p>` : ''}
        <p>${S.ic('pin')}<span>${l.end}</span></p>
        <p>${S.ic('fone')}<a href="tel:+55${l.fone.replace(/\D/g, '')}">${l.fone}</a></p>
        <div class="loja-acoes">
          <a class="btn btn-contorno" href="${S.mapa(l.end)}" target="_blank" rel="noopener">${S.ic('pin')}Como chegar</a>
          <a class="btn btn-zap" href="${S.lojaZap(l)}" target="_blank" rel="noopener">${S.ic('conversa')}WhatsApp</a>
        </div>
        <button class="nl-ver" type="button" aria-expanded="false" aria-controls="mapa-${i}" data-loja="${l.nome}">Ver no mapa</button>
      </div>
    </li>`).join('');
  }

  // mapa dentro do card, só quando a pessoa pede
  lista.addEventListener('click', e => {
    const b = e.target.closest('.nl-ver'); if (!b) return;
    const caixa = document.getElementById(b.getAttribute('aria-controls'));
    const abrir = b.getAttribute('aria-expanded') !== 'true';
    if (abrir && !caixa.firstChild) {
      const l = S.LOJAS.find(x => x.nome === b.dataset.loja);
      caixa.innerHTML = `<iframe src="${embed(l)}" title="Mapa da loja Sermi em ${l.nome}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
    }
    caixa.hidden = !abrir;
    caixa.previousElementSibling.hidden = abrir;
    b.setAttribute('aria-expanded', abrir);
    b.textContent = abrir ? 'Ver foto' : 'Ver no mapa';
  });

  // filtro por cidade
  const cidades = ['Todas', ...new Set(S.LOJAS.map(l => l.cidade))];
  const faixa = document.getElementById('cidades');
  faixa.innerHTML = cidades.map(c => `<button class="tipo-chip" type="button" aria-pressed="${c === 'Todas'}" data-cidade="${c}">${c}<span class="n">${c === 'Todas' ? S.LOJAS.length : S.LOJAS.filter(l => l.cidade === c).length}</span></button>`).join('');
  faixa.addEventListener('click', e => {
    const b = e.target.closest('[data-cidade]'); if (!b) return;
    cidade = b.dataset.cidade;
    faixa.querySelectorAll('[data-cidade]').forEach(x => x.setAttribute('aria-pressed', x === b));
    desenha();
  });

  // loja mais perto (distância em linha reta até o endereço da loja)
  document.getElementById('perto').addEventListener('click', () => {
    if (!navigator.geolocation) { aviso.textContent = 'Seu navegador não informa a localização. Escolha a cidade acima.'; return; }
    aviso.textContent = 'Procurando a loja mais perto…';
    navigator.geolocation.getCurrentPosition(p => {
      const eu = { lat: p.coords.latitude, lng: p.coords.longitude };
      distancias = Object.fromEntries(S.LOJAS.map(l => [l.nome, km(eu, l)]));
      cidade = 'Todas';
      faixa.querySelectorAll('[data-cidade]').forEach(x => x.setAttribute('aria-pressed', x.dataset.cidade === 'Todas'));
      const perto = S.LOJAS.filter(l => !l.cd).sort((a, b) => distancias[a.nome] - distancias[b.nome])[0];
      desenha();
      aviso.textContent = 'A mais perto é a de ' + perto.nome + '. Lojas ordenadas pela distância.';
    }, () => { aviso.textContent = 'Não deu para pegar sua localização. Escolha a cidade acima.'; }, { timeout: 10000 });
  });

  desenha();
})();
