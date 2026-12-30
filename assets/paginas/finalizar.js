(function () {
  const S = window.Sermi, $ = id => document.getElementById(id);
  const form = $('fc-form'), vazio = $('fc-vazio');
  if (!form) return; /* faltou um script: o aviso de sermi.js já está na tela */
  const retorno = form.querySelector('.ct-retorno');
  /* acréscimo de 7x a 12x medido nas páginas de produto da loja em 15/12/2026; até 6x é sem juros */
  const JUROS = { 7: 1.06, 8: 1.065, 9: 1.07, 10: 1.075, 11: 1.08, 12: 1.09 };
  const marcado = nome => form.querySelector(`[name="${nome}"]:checked`).value;
  const lojas = S.LOJAS.filter(l => !l.cd);
  let itens = [], pix = 0, cheio = 0; /* o pedido que está na tela; vazio enquanto a página não carregou */
  const totalEm = n => cheio * (JUROS[n] || 1);
  const total = () => marcado('pagamento') === 'cartao' ? totalEm(Number($('parcelas').value)) : pix;

  function mostra(grupo) {
    form.querySelectorAll(`[data-${grupo}]`).forEach(e => {
      const sim = e.dataset[grupo] === marcado(grupo);
      e.hidden = !sim;
      if (e.matches('fieldset')) e.disabled = !sim;
    });
  }
  function atualiza() {
    mostra('entrega'); mostra('pagamento');
    const l = lojas[$('loja').value], casa = marcado('entrega') === 'casa', cartao = marcado('pagamento') === 'cartao', t = total();
    $('fc-loja').textContent = `${l.end}. A loja avisa quando o pedido estiver separado.`;
    const linha = (a, b, c) => `<div${c ? ' class="ca-soma"' : ''}><dt>${a}</dt><dd>${b}</dd></div>`;
    $('fc-rotulo').textContent = casa ? 'Total sem o frete:' : 'Total:';
    $('fc-total').textContent = S.brl(t);
    $('fc-contas').innerHTML = linha('Produtos', S.brl(cheio))
      + (cartao ? (t > cheio ? linha('Juros do cartão', S.brl(t - cheio)) : '') : linha('Desconto à vista', '- ' + S.brl(cheio - pix)))
      + linha(casa ? 'Frete' : 'Retirada', casa ? 'Pelo CEP' : 'Grátis')
      + linha(casa ? 'Total sem o frete' : 'Total', S.brl(t), true);
  }
  /* o carrinho é um só para todas as abas: guarda o que o cliente viu, para comparar com o que está gravado na hora de enviar */
  const pecas = l => l.map(i => i.id + 'x' + i.qtd).sort().join();
  function desenha(l) {
    itens = l;
    ({ pix, cheio } = S.carrinho.totais(itens));
    $('fc-itens').innerHTML = itens.map(({ p, qtd }) => `<li><img src="${p.img}" alt="" width="56" height="56"><span><strong>${p.nome}</strong><small>${qtd} ${qtd === 1 ? 'unidade' : 'unidades'}</small></span></li>`).join('');
    const vezes = $('parcelas').value;
    $('parcelas').innerHTML = Array.from({ length: 12 }, (_, i) => i + 1).map(n => `<option value="${n}">${n}x de ${S.brl(totalEm(n) / n)} ${JUROS[n] ? `com juros (total ${S.brl(totalEm(n))})` : 'sem juros'}</option>`).join('');
    if (vezes) $('parcelas').value = vezes;
    atualiza();
  }

  const diz = (textos, botao = '') => { retorno.innerHTML = textos.map(t => `<p>${t}</p>`).join('') + botao; retorno.hidden = false; };
  const avisa = (textos, botao) => { diz(textos, botao); retorno.focus(); };
  const problemas = presas => presas.map(i => `<strong>${i.nome}</strong><br>${S.carrinho.problema(i)}`);
  const AJUSTA = '<a class="btn btn-primario" href="carrinho.html">Ajustar no carrinho</a>';

  /* carrinho que não dá para finalizar: o aviso entra no lugar do formulário */
  function quadro(icone, titulo, textos, botoes) {
    form.hidden = true;
    vazio.hidden = false;
    vazio.innerHTML = `<div class="vazio">${S.ic(icone)}<h2>${titulo}</h2>${textos.map(t => `<p>${t}</p>`).join('')}${botoes}</div>`;
  }
  const semItens = () => quadro('carrinho', 'Seu carrinho está vazio', ['Escolha as peças para finalizar a compra.'], '<a class="btn btn-primario" href="categoria.html">Ver peças</a>');
  /* sem peça, com peça que não carregou ou com peça que não pode ser comprada, o formulário não abre */
  async function abre() {
    const l = await S.carrinho.confere(), presas = l.filter(i => i.falta);
    if (!l.length) return semItens();
    if (presas.some(i => i.falta === 'carga')) return quadro('info', 'Não deu para carregar suas peças', ['Seu carrinho continua guardado. Confira sua internet e tente de novo.'], '<button class="btn btn-primario" type="button" data-tenta>Tentar de novo</button>');
    if (presas.length) return quadro('info', 'Ajuste o carrinho para finalizar', problemas(presas), AJUSTA);
    vazio.hidden = true;
    form.hidden = false;
    retorno.hidden = true; /* quem enviou antes de a página carregar viu um aviso que não vale mais */
    $('fc-login').hidden = S.conta.ativa();
    desenha(l);
  }
  vazio.addEventListener('click', async e => {
    const b = e.target.closest('[data-tenta]'); if (!b) return;
    b.disabled = true; b.textContent = 'Carregando...';
    await abre();
    (form.hidden ? vazio.querySelector('.btn') : $('nome')).focus();
  });

  $('loja').innerHTML = lojas.map((l, i) => `<option value="${i}">${l.nome}</option>`).join('');
  form.addEventListener('change', () => { if (itens.length) atualiza(); });
  abre();

  let conferindo = false;
  /* roda depois da conferência dos campos, em conta.js. Sem itens a página ainda não carregou: fica o aviso de data-conta */
  form.addEventListener('submit', async () => {
    if (retorno.hidden || !itens.length) return;
    diz(['Conferindo o estoque...']);
    if (conferindo) return;
    /* o estoque pode ter mudado desde que a página abriu: relê antes de fechar, com os campos parados até a resposta */
    const campos = form.querySelector('.fc-passos');
    conferindo = campos.inert = true;
    const l = await S.carrinho.confere(true), presas = l.filter(i => i.falta);
    conferindo = campos.inert = false;
    if (presas.some(i => i.falta === 'carga')) return avisa(['O pedido não foi feito: não deu para conferir o estoque. Confira sua internet e tente de novo.'], '<button class="btn btn-primario" type="submit">Tentar de novo</button>');
    if (!l.length) { semItens(); scrollTo(0, 0); return vazio.querySelector('.btn').focus(); }
    /* carrinho ou preço diferente do que estava na tela: atualiza o resumo e espera o cliente finalizar de novo */
    const antes = [pecas(itens), pix, cheio];
    if (l.every(i => i.p)) desenha(l);
    const mudou = pecas(l) !== antes[0] ? 'Seu carrinho mudou depois que esta página abriu.' : pix !== antes[1] || cheio !== antes[2] ? 'O preço mudou.' : '';
    if (presas.length) return avisa(['O pedido não foi feito.', ...(mudou ? [mudou] : []), ...problemas(presas)], AJUSTA);
    if (mudou) return avisa([`${mudou} Confira o resumo e finalize de novo.`]);

    const pag = marcado('pagamento'), casa = marcado('entrega') === 'casa', n = Number($('parcelas').value);
    const PAGO = {
      pix: ['Pague com Pix', 'Na loja, o QR Code e o código para copiar aparecem aqui.'],
      boleto: ['Pague o boleto', 'Na loja, o boleto e o código de barras aparecem aqui.'],
      cartao: ['Cartão em análise', `${n}x de ${S.brl(totalEm(n) / n)}. O resultado chega por e-mail.`]
    }[pag];
    const passos = [PAGO, ['Separação', 'Começa quando o pagamento é confirmado, em até 2 dias úteis.'], casa ? ['Entrega', 'O código de rastreio chega por e-mail no despacho.'] : ['Retirada', `Na loja ${lojas[$('loja').value].nome}. Ela avisa quando estiver separado.`]];
    const pronto = $('fc-pronto');
    const numero = window.SermiPedidos.cria({ pag, vezes: pag === 'cartao' ? n : 0, pago: pag === 'cartao' ? totalEm(n) : 0, loja: casa ? '' : lojas[$('loja').value].nome, frete: casa ? null : 0, itens: itens.map(i => [i.p.id, i.qtd]) });
    if (!numero) return avisa(['O pedido não foi feito: este navegador não conseguiu guardar os dados. Seu carrinho continua aqui. Tente de novo ou fale com um vendedor.'], '<button class="btn btn-primario" type="submit">Tentar de novo</button>');
    pronto.innerHTML = `<span class="pe-icone">${S.ic('check')}</span><h2 id="t-pronto">Pedido ${numero} recebido</h2><p>${casa ? 'Total sem o frete' : 'Total'}: <strong>${S.brl(total())}</strong></p>
      <ol>${passos.map((p, i) => `<li><span class="cc-num">${i + 1}</span><span><strong>${p[0]}</strong><small>${p[1]}</small></span></li>`).join('')}</ol>
      <p class="ct-teste">Layout de teste: nenhum pedido foi feito na loja.</p>
      <div class="cl-botoes"><a class="btn btn-primario" href="pedido.html?n=${numero}">Acompanhar pedido</a><a class="btn btn-contorno" href="index.html">Voltar para a loja</a></div>`;
    S.carrinho.grava([]);
    form.hidden = true; pronto.hidden = false;
    document.querySelector('.ca h1').hidden = true;
    scrollTo(0, 0);
    pronto.focus({ preventScroll: true });
  });
})();
