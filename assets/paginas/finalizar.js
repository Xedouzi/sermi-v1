/* catálogo em partes: baixa só os produtos desta página (assets/catalogo/) */
window.Sermi.carrega({ ids: window.Sermi.carrinho.itens().map((i) => i.id) }).catch(() => {}).then(function () {
  const S = window.Sermi, $ = id => document.getElementById(id);
  const form = $('fc-form');
  if (!form) return; /* faltou um script: o aviso de sermi.js já está na tela */
  const itens = S.carrinho.lista();
  if (!itens.length) {
    form.hidden = true;
    $('fc-vazio').hidden = false;
    $('fc-vazio').innerHTML = `<div class="vazio">${S.ic('carrinho')}<h2>Seu carrinho está vazio</h2><p>Escolha as peças para finalizar a compra.</p><a class="btn btn-primario" href="categoria.html">Ver peças</a></div>`;
    return;
  }
  $('fc-login').hidden = S.conta.ativa();
  const { pix, cheio } = S.carrinho.totais(itens);
  /* acréscimo de 7x a 12x medido nas páginas de produto da loja em 15/12/2026; até 6x é sem juros */
  const JUROS = { 7: 1.06, 8: 1.065, 9: 1.07, 10: 1.075, 11: 1.08, 12: 1.09 };
  const totalEm = n => cheio * (JUROS[n] || 1);
  const marcado = nome => form.querySelector(`[name="${nome}"]:checked`).value;
  const lojas = S.LOJAS.filter(l => !l.cd);

  $('fc-itens').innerHTML = itens.map(({ p, qtd }) => `<li><img src="${p.img}" alt="" width="56" height="56"><span><strong>${p.nome}</strong><small>${qtd} ${qtd === 1 ? 'unidade' : 'unidades'}</small></span></li>`).join('');
  $('loja').innerHTML = lojas.map((l, i) => `<option value="${i}">${l.nome}</option>`).join('');
  $('parcelas').innerHTML = Array.from({ length: 12 }, (_, i) => i + 1).map(n => `<option value="${n}">${n}x de ${S.brl(totalEm(n) / n)} ${JUROS[n] ? `com juros (total ${S.brl(totalEm(n))})` : 'sem juros'}</option>`).join('');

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
  form.addEventListener('change', atualiza);
  atualiza();
  form.querySelector('.ct-retorno').hidden = true; /* quem enviou antes de a página carregar viu um aviso que não vale mais */

  /* roda depois da conferência dos campos, em conta.js */
  form.addEventListener('submit', () => {
    if (form.querySelector('.ct-retorno').hidden) return;
    const pag = marcado('pagamento'), casa = marcado('entrega') === 'casa', n = Number($('parcelas').value);
    const PAGO = {
      pix: ['Pague com Pix', 'Na loja, o QR Code e o código para copiar aparecem aqui.'],
      boleto: ['Pague o boleto', 'Na loja, o boleto e o código de barras aparecem aqui.'],
      cartao: ['Cartão em análise', `${n}x de ${S.brl(totalEm(n) / n)}. O resultado chega por e-mail.`]
    }[pag];
    const passos = [PAGO, ['Separação', 'Começa quando o pagamento é confirmado, em até 2 dias úteis.'], casa ? ['Entrega', 'O código de rastreio chega por e-mail no despacho.'] : ['Retirada', `Na loja ${lojas[$('loja').value].nome}. Ela avisa quando estiver separado.`]];
    const pronto = $('fc-pronto');
    const numero = window.SermiPedidos.cria({ pag, vezes: pag === 'cartao' ? n : 0, pago: pag === 'cartao' ? totalEm(n) : 0, loja: casa ? '' : lojas[$('loja').value].nome, frete: casa ? null : 0, itens: itens.map(i => [i.p.id, i.qtd]) });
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
});
