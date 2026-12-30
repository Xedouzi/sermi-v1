/* catálogo em partes: baixa só os produtos desta página (assets/catalogo/) */
window.Sermi.carrega({ ids: [...window.Sermi.carrinho.itens().map((i) => i.id), ...(window.SermiPedidos ? window.SermiPedidos.ids() : [])] }).catch(() => {}).then(function () {
  const S = window.Sermi, P = window.SermiPedidos, alvo = document.getElementById('pedido');
  if (!P) return; /* sem login: pedidos.js já mandou para Entrar */
  const n = Number(new URLSearchParams(location.search).get('n'));
  const p = P.lista().find(x => x.n === n);
  const trilha = nome => `<ol class="trilha" aria-label="Você está em"><li><a href="index.html">Início</a></li><li><a href="conta.html">Minha conta</a></li><li aria-current="page">${nome}</li></ol>`;
  document.documentElement.className = '';
  if (!p) {
    alvo.innerHTML = `${trilha('Pedido')}<div class="vazio pd-vazio">${S.ic('caixa')}<h1>Pedido não encontrado</h1><p>Confira o número ou escolha o pedido na sua lista.</p><a class="btn btn-primario" href="conta.html">Ver meus pedidos</a></div>`;
    return;
  }
  document.title = `Pedido ${p.n} | Sermi Auto Peças`;

  const loja = p.loja && S.LOJAS.find(l => l.nome === p.loja), e = P.ENDERECO;
  const zap = `${loja ? 'https://wa.me/' + loja.zap : S.ZAP}?text=${encodeURIComponent(`Olá! Quero falar sobre o pedido ${p.n}.`)}`;
  const btnZap = classe => `<a class="btn ${classe}" href="${zap}" target="_blank" rel="noopener">${S.ic('conversa')}Falar sobre este pedido</a>`;
  const troca = `<a class="btn btn-contorno" href="suporte.html?assunto=5&pedido=${p.n}#mensagem">${S.ic('trocar')}Pedir troca ou devolução</a>`;
  const deNovo = `<button class="btn btn-primario" type="button" id="de-novo">${S.ic('carrinho')}Comprar de novo</button>`;
  const PAG = { pix: 'Pix', boleto: 'Boleto', cartao: 'Cartão de crédito' };

  /* um botão principal por situação */
  const ACAO = {
    pagar: p.pag === 'cartao' ? btnZap('btn-contorno') : `<button class="btn btn-primario" type="button" id="pagar" aria-expanded="false" aria-controls="pd-pagar">${p.pag === 'pix' ? 'Pagar com Pix' : 'Ver boleto'}</button>${btnZap('btn-contorno')}`,
    separando: btnZap('btn-contorno'),
    enviado: btnZap('btn-contorno'),
    retirar: loja ? `<a class="btn btn-primario" href="${S.mapa(loja.end)}" target="_blank" rel="noopener">${S.ic('pin')}Como chegar</a>${btnZap('btn-contorno')}` : '',
    entregue: deNovo + troca,
    cancelado: deNovo + btnZap('btn-contorno')
  }[p.status];

  let extra = '';
  if (p.status === 'pagar' && p.pag !== 'cartao') extra = `<p class="fc-info" id="pd-pagar" tabindex="-1" hidden>${S.ic('info')}<span>${p.pag === 'pix' ? 'Layout de teste: na loja, o QR Code e o código para copiar aparecem aqui.' : 'Layout de teste: na loja, o boleto e o código de barras aparecem aqui.'}</span></p>`;
  if (p.status === 'enviado' && p.rastreio) extra = `<p class="pd-rastreio"><span>Código de rastreio <strong id="pd-codigo">${p.rastreio}</strong></span><button class="ct-link" type="button" id="copiar">Copiar código</button><span class="sr-only" role="status" id="copiado"></span></p>`;
  if (p.status === 'entregue') {
    const fim = new Date(p.etapas[p.etapas.length - 1]);
    fim.setDate(fim.getDate() + 7);
    if (fim >= new Date()) extra = `<p class="pd-prazo">Para trocar ou devolver, avise até ${P.curta(fim)}. <a href="trocas-e-devolucoes.html">Ver as regras</a></p>`;
  }

  const feitas = p.etapas.length, fim = ['entregue', 'cancelado'].includes(p.status);
  const etapas = p.passos.map((nome, i) => {
    /* a última data é a etapa atual quando o pedido está parado nela (enviado, pronto); senão, a próxima é a atual */
    const atual = fim ? -1 : ['enviado', 'retirar'].includes(p.status) ? feitas - 1 : feitas;
    const classe = p.status === 'cancelado' && i === 1 ? 'nao' : i === atual ? 'agora' : i < feitas ? 'ok' : '';
    const nota = i < feitas ? P.curta(p.etapas[i]) : i === atual ? (p.status === 'pagar' ? 'Aguardando' : 'Em andamento') : i === p.passos.length - 1 && p.previsao ? 'Até ' + P.curta(p.previsao) : '';
    return `<li class="${classe}"${i === atual ? ' aria-current="step"' : ''}><span class="pd-ponto">${classe === 'ok' ? S.ic('check') : classe === 'nao' ? S.ic('x') : ''}</span><strong>${nome}</strong>${nota ? `<small>${nota}</small>` : ''}</li>`;
  }).join('');

  const linha = (a, b, c) => `<div${c ? ' class="ca-soma"' : ''}><dt>${a}</dt><dd>${b}</dd></div>`;
  const semFrete = p.frete === null;
  alvo.innerHTML = `${trilha('Pedido ' + p.n)}
    <div class="pd-cabeca"><h1>Pedido ${p.n}</h1><p>Feito em ${P.longa(p.data)}</p></div>

    <section class="ct-cartao pd-situacao" aria-labelledby="t-situacao">
      <div class="pd-agora">
        <span class="pd-icone cl-${p.st.tom}">${S.ic(p.st.icone)}</span>
        <div><h2 id="t-situacao">${p.st.nome}</h2><p>${P.recado(p)}</p></div>
        <div class="pd-acoes">${ACAO}</div>
      </div>
      ${extra}
      <ol class="pd-etapas" style="--n:${p.passos.length}" aria-label="Etapas do pedido">${etapas}</ol>
    </section>

    <div class="ca-grade pd-grade">
      <section aria-labelledby="t-itens">
        <h2 id="t-itens">Produtos</h2>
        <ul class="ca-itens">${p.itens.map(({ p: x, qtd, nome }) => {
          if (p.falta) return `<li class="ca-item pd-item">
          <img src="${x ? x.img : 'assets/logo-sermi.svg'}" alt="" width="96" height="96">
          <div class="ca-info">${x ? `<a class="ca-nome" href="produto.html?id=${x.id}">${nome}</a><small>${x.marca}, cód. ${x.sku}</small>` : `<span class="ca-nome">${nome}</span>`}<small>${qtd} ${qtd === 1 ? 'unidade' : 'unidades'}</small>${x ? '' : `<p class="ct-erro">${p.falta === 'carga' ? 'Não deu para carregar esta peça.' : 'Esta peça saiu da loja.'}</p>`}</div></li>`;
          const unit = p.produtos / (p.cheio - p.desconto + p.juros) * (p.pag === 'cartao' ? window.SERMI_FICHAS[x.id].cheio : x.preco);
          return `<li class="ca-item pd-item">
          <img src="${x.img}" alt="" width="96" height="96">
          <div class="ca-info"><a class="ca-nome" href="produto.html?id=${x.id}">${x.nome}</a><small>${x.marca}, cód. ${x.sku}</small><small>${qtd} x ${S.brl(unit)}</small></div>
          <span class="ca-total">${S.brl(unit * qtd)}</span></li>`;
        }).join('')}</ul>
      </section>

      <aside class="ca-resumo" aria-label="Pagamento e entrega">
        <h2>Pagamento</h2>
        <p>${PAG[p.pag]}${p.vezes ? `, ${p.vezes}x${p.falta ? '' : ` de ${S.brl(p.total / p.vezes)}`}` : ''}</p>
        ${p.falta ? P.alerta(p.falta) : `<dl>
          ${linha('Produtos', S.brl(p.cheio))}
          ${p.desconto > .004 ? linha('Desconto à vista', '- ' + S.brl(p.desconto)) : ''}
          ${p.juros > .004 ? linha('Juros do cartão', S.brl(p.juros)) : ''}
          ${linha(p.loja ? 'Retirada' : 'Frete', p.loja ? 'Grátis' : semFrete ? 'Pelo CEP' : S.brl(p.frete))}
          ${linha(semFrete ? 'Total sem o frete' : 'Total', S.brl(p.total), true)}
        </dl>`}
        <div class="pd-entrega">
          <h2>${p.loja ? 'Retirada na loja' : 'Entrega'}</h2>
          ${loja ? `<p><strong>${loja.nome}</strong><br>${loja.end}<br><a href="tel:+55${loja.fone.replace(/\D/g, '')}">${loja.fone}</a></p>`
            : semFrete ? '<p>No endereço informado na compra.</p>'
            : `<p><strong>${S.CLIENTE.nome}</strong><br>${e.logradouro}, ${e.numero}, ${e.complemento}<br>${e.bairro}, ${e.cidade} - ${e.estado}<br>CEP ${e.cep}</p>`}
        </div>
      </aside>
    </div>
    <p class="ct-teste">Layout de teste: pedido, endereço e datas são de exemplo.</p>`;

  const $ = id => document.getElementById(id);
  if ($('de-novo')) $('de-novo').addEventListener('click', () => {
    p.itens.forEach(i => S.carrinho.soma(i.p.id, i.qtd, true));
    location.href = 'carrinho.html';
  });
  if ($('pagar')) $('pagar').addEventListener('click', ev => {
    const abre = $('pd-pagar').hidden;
    $('pd-pagar').hidden = !abre;
    ev.currentTarget.setAttribute('aria-expanded', abre);
    if (abre) $('pd-pagar').focus({ preventScroll: true });
  });
  if ($('copiar')) $('copiar').addEventListener('click', async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(p.rastreio); } catch { ok = false; getSelection().selectAllChildren($('pd-codigo')); }
    $('copiar').textContent = ok ? 'Copiado' : 'Código selecionado';
    $('copiado').textContent = ok ? 'Código de rastreio copiado.' : 'Código selecionado. Copie com Ctrl+C.';
    setTimeout(() => { $('copiar').textContent = 'Copiar código'; }, 2500);
  });
});
