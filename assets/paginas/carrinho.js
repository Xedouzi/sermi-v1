window.Sermi?.carrinho.confere().then(function () {
  const S = window.Sermi, alvo = document.getElementById('carrinho');
  const aviso = (t) => `<div class="ct-retorno ct-alerta" role="status"><p>${t}</p></div>`;
  const erro = (i) => i.falta ? `<p class="ct-erro">${S.carrinho.problema(i)}</p>` : '';
  const linha = ({ p, qtd, falta }) => `<li class="ca-item" data-id="${p.id}">
        <img src="${p.img}" alt="" width="96" height="96">
        <div class="ca-info"><a class="ca-nome" href="produto.html?id=${p.id}">${p.nome}</a><small>${p.marca}, cód. ${p.sku}</small>${erro({ p, qtd, falta })}${falta && p.est > 0 ? `<button class="ca-tirar ca-ajusta" type="button" data-deixa="${p.est}" aria-label="Mudar para ${p.est} a quantidade de ${S.attr(p.nome)}">Mudar para ${p.est}</button>` : ''}<button class="ca-tirar" type="button" aria-label="Remover ${S.attr(p.nome)}">Remover</button></div>
        <div class="qtd"><button type="button" data-muda="-1" aria-label="Diminuir quantidade de ${S.attr(p.nome)}"${qtd < 2 ? ' disabled' : ''}>−</button><input value="${qtd}" aria-label="Quantidade de ${S.attr(p.nome)}" readonly><button type="button" data-muda="1" aria-label="Aumentar quantidade de ${S.attr(p.nome)}"${qtd >= p.est ? ' disabled' : ''}>+</button></div>
        <span class="ca-total">${S.brl(p.preco * qtd)}</span>
      </li>`;
  /* peça sem os dados da loja: continua à vista, só dá para remover */
  const semDados = (i) => `<li class="ca-item" data-id="${i.id}">
        <img src="${i.p ? i.p.img : 'assets/logo-sermi.svg'}" alt="" width="96" height="96">
        <div class="ca-info"><span class="ca-nome">${i.nome}</span><small>${i.qtd} ${i.qtd === 1 ? 'unidade' : 'unidades'}</small>${erro(i)}<button class="ca-tirar" type="button" aria-label="Remover ${S.attr(i.nome)}">Remover</button></div>
      </li>`;
  function desenha() {
    const l = S.carrinho.situacao();
    if (!l.length) {
      alvo.innerHTML = `<div class="vazio">${S.ic('carrinho')}<h3>Seu carrinho está vazio</h3><p>Busque pelo nome da peça ou escolha um departamento.</p><a class="btn btn-primario" href="categoria.html">Ver peças</a></div>`;
      return;
    }
    const carga = l.filter(i => i.falta === 'carga').length, presas = l.some(i => i.falta);
    const { n, pix, cheio } = S.carrinho.totais(l.filter(i => i.p));
    const zap = 'Olá! Quero ajuda com este pedido:\n' + l.map(i => `${i.qtd}x ${i.nome}${i.p ? ` (cód. ${i.p.sku})` : ''}`).join('\n');
    const contas = `<dl>
          <div><dt>${n} ${n === 1 ? 'item' : 'itens'}</dt><dd>${S.brl(cheio)}</dd></div>
          <div><dt>Desconto no Pix</dt><dd>- ${S.brl(cheio - pix)}</dd></div>
          <div><dt>Frete</dt><dd>Calculado pelo CEP</dd></div>
          <div class="ca-soma"><dt>Total no Pix</dt><dd>${S.brl(pix)}</dd></div>
        </dl>
        <p>No cartão, ${S.brl(cheio)} em até 6x sem juros.</p>`;
    /* sem os dados de todas as peças não há total certo: no lugar das contas entra o aviso */
    const fecha = carga ? aviso(`${carga === 1 ? 'Uma peça não carregou' : carga + ' peças não carregaram'}. Seu carrinho continua guardado. Confira sua internet e tente de novo.`) + '<button class="btn btn-primario" type="button" data-tenta>Tentar de novo</button>'
      : contas + (presas ? aviso('Ajuste as peças marcadas para finalizar.') + '<button class="btn btn-primario" type="button" disabled>Finalizar compra</button>'
        : '<a class="btn btn-primario" href="finalizar.html">Finalizar compra</a>');
    alvo.innerHTML = `<div class="ca-grade">
      <ul class="ca-itens">${l.map(i => i.falta === 'carga' || !i.p ? semDados(i) : linha(i)).join('')}</ul>
      <aside class="ca-resumo" aria-label="Resumo do pedido">
        <h2>Resumo</h2>
        ${fecha}
        <a class="btn btn-contorno" href="${S.ZAP}?text=${encodeURIComponent(zap)}" target="_blank" rel="noopener">Pedir ajuda no WhatsApp</a>
        <a class="link-seta" href="categoria.html">Continuar comprando</a>
      </aside>
    </div>`;
  }
  alvo.addEventListener('click', async e => {
    const tenta = e.target.closest('[data-tenta]');
    if (tenta) {
      tenta.disabled = true; tenta.textContent = 'Carregando...';
      await S.carrinho.confere();
      desenha();
      return alvo.querySelector('.btn').focus();
    }
    const li = e.target.closest('.ca-item'); if (!li) return;
    const id = Number(li.dataset.id), muda = e.target.closest('[data-muda]'), deixa = e.target.closest('[data-deixa]');
    if (!muda && !e.target.closest('.ca-tirar')) return;
    if (deixa || muda) {
      if (!S.carrinho.muda(id, q => deixa ? Number(deixa.dataset.deixa) : q + Number(muda.dataset.muda))) S.aviso('Esta peça já tinha saído do carrinho.');
    } else S.carrinho.grava(S.carrinho.itens().filter(i => i.id !== id));
    if (S.carrinho.situacao().some(i => i.falta === 'carga')) await S.carrinho.confere(); /* outra aba somou peça que esta página ainda não baixou */
    desenha();
    const b = (muda || deixa) && alvo.querySelector(`[data-id="${id}"] [data-muda="${muda ? muda.dataset.muda : -1}"]:not(:disabled)`);
    if (b) b.focus();
  });
  desenha();
});
