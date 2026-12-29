/* catálogo em partes: baixa só os produtos desta página (assets/catalogo/) */
window.Sermi.carrega({ ids: window.Sermi.carrinho.itens().map((i) => i.id) }).catch(() => {}).then(function () {
  const S = window.Sermi, F = window.SERMI_FICHAS, alvo = document.getElementById('carrinho');
  function desenha() {
    const l = S.carrinho.lista();
    if (!l.length) {
      alvo.innerHTML = `<div class="vazio">${S.ic('carrinho')}<h3>Seu carrinho está vazio</h3><p>Busque pelo nome da peça ou escolha um departamento.</p><a class="btn btn-primario" href="categoria.html">Ver peças</a></div>`;
      return;
    }
    const n = l.reduce((t, i) => t + i.qtd, 0);
    const pix = l.reduce((t, i) => t + i.p.preco * i.qtd, 0), cheio = l.reduce((t, i) => t + F[i.id].cheio * i.qtd, 0);
    const zap = 'Olá! Quero ajuda com este pedido:\n' + l.map(i => `${i.qtd}x ${i.p.nome} (cód. ${i.p.sku})`).join('\n');
    alvo.innerHTML = `<div class="ca-grade">
      <ul class="ca-itens">${l.map(({ p, qtd }) => `<li class="ca-item" data-id="${p.id}">
        <img src="${p.img}" alt="" width="96" height="96">
        <div class="ca-info"><a class="ca-nome" href="produto.html?id=${p.id}">${p.nome}</a><small>${p.marca}, cód. ${p.sku}</small><button class="ca-tirar" type="button" aria-label="Remover ${p.nome}">Remover</button></div>
        <div class="qtd"><button type="button" data-muda="-1" aria-label="Diminuir quantidade de ${p.nome}"${qtd < 2 ? ' disabled' : ''}>−</button><input value="${qtd}" aria-label="Quantidade de ${p.nome}" readonly><button type="button" data-muda="1" aria-label="Aumentar quantidade de ${p.nome}"${qtd >= p.est ? ' disabled' : ''}>+</button></div>
        <span class="ca-total">${S.brl(p.preco * qtd)}</span>
      </li>`).join('')}</ul>
      <aside class="ca-resumo" aria-label="Resumo do pedido">
        <h2>Resumo</h2>
        <dl>
          <div><dt>${n} ${n === 1 ? 'item' : 'itens'}</dt><dd>${S.brl(cheio)}</dd></div>
          <div><dt>Desconto no Pix</dt><dd>- ${S.brl(cheio - pix)}</dd></div>
          <div><dt>Frete</dt><dd>Calculado pelo CEP</dd></div>
          <div class="ca-soma"><dt>Total no Pix</dt><dd>${S.brl(pix)}</dd></div>
        </dl>
        <p>No cartão, ${S.brl(cheio)} em até 6x sem juros.</p>
        <a class="btn btn-primario" href="finalizar.html">Finalizar compra</a>
        <a class="btn btn-contorno" href="${S.ZAP}?text=${encodeURIComponent(zap)}" target="_blank" rel="noopener">Pedir ajuda no WhatsApp</a>
        <a class="link-seta" href="categoria.html">Continuar comprando</a>
      </aside>
    </div>`;
  }
  alvo.addEventListener('click', e => {
    const li = e.target.closest('.ca-item'); if (!li) return;
    const id = Number(li.dataset.id), muda = e.target.closest('[data-muda]');
    if (!muda && !e.target.closest('.ca-tirar')) return;
    let l = S.carrinho.itens();
    if (muda) l.find(i => i.id === id).qtd += Number(muda.dataset.muda); else l = l.filter(i => i.id !== id);
    S.carrinho.grava(l);
    desenha();
    const b = muda && alvo.querySelector(`[data-id="${id}"] [data-muda="${muda.dataset.muda}"]:not(:disabled)`);
    if (b) b.focus();
  });
  desenha();
});
