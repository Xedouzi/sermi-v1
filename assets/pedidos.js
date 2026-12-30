/* Minha conta e página do pedido (mock): cliente e pedidos de exemplo, com produtos reais da loja.
   As datas contam a partir de hoje, para o exemplo não envelhecer. Nada é enviado. */
(function () {
  'use strict';
  const S = window.Sermi;
  if (!S) return; /* o aviso já está na tela */

  /* páginas da conta pedem login e voltam para o mesmo lugar depois */
  if (document.body.dataset.privada !== undefined && !S.conta.ativa()) {
    location.replace('entrar.html?volta=' + encodeURIComponent(location.pathname.split('/').pop() + location.search + location.hash));
    return;
  }

  /* n dias a partir de hoje; fim de semana vai para o dia útil mais perto, no mesmo sentido */
  function dia(n) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + n);
    while (n && (d.getDay() === 0 || d.getDay() === 6)) d.setDate(d.getDate() + (n > 0 ? 1 : -1));
    return d;
  }
  const curta = d => d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
  const longa = d => d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
  const semana = d => d.toLocaleDateString('pt-BR', { weekday: 'long' }) + ', ' + curta(d);

  const ENDERECO = { nome: 'Oficina', cep: '14020-000', logradouro: 'Rua das Palmeiras', numero: '120', complemento: 'Galpão 2', bairro: 'Jardim Exemplo', cidade: 'Ribeirão Preto', estado: 'SP' };

  /* etapas: uma data por passo já concluído, na ordem de PASSOS */
  const EXEMPLOS = [
    { n: 10482, status: 'pagar', pag: 'pix', itens: [[72069, 2], [71911, 1]], frete: 28.9, etapas: [dia(-1)] },
    { n: 10476, status: 'separando', pag: 'cartao', vezes: 3, itens: [[1460, 1]], frete: 24.5, etapas: [dia(-2), dia(-2)] },
    { n: 10467, status: 'enviado', pag: 'pix', itens: [[82798, 1], [70425, 2]], frete: 32.4, etapas: [dia(-6), dia(-6), dia(-4), dia(-3)], previsao: dia(2), rastreio: 'SERMI10467TESTE' },
    { n: 10451, status: 'retirar', pag: 'boleto', loja: 'Cravinhos Centro', itens: [[75371, 4]], frete: 0, etapas: [dia(-8), dia(-6), dia(-5), dia(-4)] },
    { n: 10398, status: 'entregue', pag: 'cartao', vezes: 6, itens: [[83062, 1], [82730, 1]], frete: 41.7, etapas: [dia(-13), dia(-13), dia(-11), dia(-10), dia(-3)] },
    { n: 10120, status: 'cancelado', pag: 'boleto', itens: [[57230, 1]], frete: 22.8, etapas: [dia(-40), dia(-33)] }
  ];

  const STATUS = {
    pagar: { nome: 'Aguardando pagamento', tom: 'ambar', icone: 'relogio' },
    separando: { nome: 'Em separação', tom: 'neutro', icone: 'caixa' },
    enviado: { nome: 'A caminho', tom: 'neutro', icone: 'entrega' },
    retirar: { nome: 'Pronto para retirar', tom: 'verde', icone: 'loja' },
    entregue: { nome: 'Entregue', tom: 'verde', icone: 'check' },
    cancelado: { nome: 'Cancelado', tom: 'apagado', icone: 'x' }
  };
  const passosDe = p => p.status === 'cancelado' ? ['Pedido feito', 'Cancelado']
    : p.loja ? ['Pedido feito', 'Pagamento', 'Separação', 'Pronto na loja', 'Retirado']
      : ['Pedido feito', 'Pagamento', 'Separação', 'Enviado', 'Entregue'];

  function completa(p) {
    const todos = S.catalogo(), F = window.SERMI_FICHAS || {}, K = window.SERMI_CATALOGO;
    const itens = p.itens.map(([id, qtd]) => { const x = todos.find(y => y.id === id); return { id, qtd, p: x && F[id] ? x : null, nome: x ? x.nome : id ? 'Peça cód. ' + id : 'Peça sem identificação' }; });
    /* falta: peça sem dados. O pedido aparece inteiro e sem total, porque a soma sairia menor. 'carga' = não baixou; 'loja' = não existe mais */
    const sem = itens.filter(i => !i.p), falta = !sem.length ? '' : sem.some(i => i.id && (!K || i.id in K.onde)) ? 'carga' : 'loja';
    if (falta) return { ...p, itens, falta, total: null, data: p.etapas[0], st: STATUS[p.status], andando: !['entregue', 'cancelado'].includes(p.status), passos: passosDe(p) };
    const cheio = itens.reduce((t, i) => t + F[i.p.id].cheio * i.qtd, 0);
    const pix = itens.reduce((t, i) => t + i.p.preco * i.qtd, 0);
    const produtos = p.pag === 'cartao' ? p.pago || cheio : pix;
    return {
      ...p, itens, falta, cheio, desconto: p.pag === 'cartao' ? 0 : cheio - pix, juros: Math.max(0, produtos - cheio),
      produtos, total: produtos + (p.frete || 0), data: p.etapas[0], st: STATUS[p.status],
      andando: !['entregue', 'cancelado'].includes(p.status), passos: passosDe(p)
    };
  }

  /* o que o cliente precisa saber agora, em uma frase */
  function recado(p) {
    const u = p.etapas[p.etapas.length - 1];
    return {
      pagar: p.pag === 'cartao' ? 'O cartão está em análise. O resultado chega por e-mail.' : p.pag === 'pix' ? 'Pague com Pix para a loja começar a separar.' : 'Pague o boleto para a loja começar a separar.',
      separando: p.loja ? 'A loja avisa quando o pedido estiver pronto.' : 'O código de rastreio chega por e-mail no despacho.',
      enviado: p.previsao ? `Chega até ${semana(p.previsao)}.` : '',
      retirar: `Na loja ${p.loja}. Leve um documento com foto e o número do pedido.`,
      entregue: `Chegou em ${curta(u)}.`,
      cancelado: 'O pagamento não foi feito até o vencimento. Nada foi cobrado.'
    }[p.status];
  }

  /* pedidos feitos no mock de Finalizar compra: só código, quantidade e escolhas, sem dado pessoal */
  const CHAVE = 'sermi-pedidos';
  const guardados = () => S.guardado(CHAVE);
  /* só os que dá para mostrar: precisa de número, data, pagamento e peças. O resto continua guardado, sem aparecer */
  function feitos() {
    return guardados().flatMap(p => {
      const n = Number(p.n), etapas = (Array.isArray(p.etapas) ? p.etapas : []).filter(Boolean).map(d => new Date(d)).filter(d => !isNaN(d));
      /* peça ilegível fica com código 0, para o pedido não aparecer como se ela não existisse */
      const itens = (Array.isArray(p.itens) ? p.itens : []).map(i => { const [id, qtd] = Array.isArray(i) ? i.map(Number) : []; return id > 0 && qtd > 0 ? [id, qtd] : [0, 1]; });
      if (!Number.isSafeInteger(n) || n < 1 || !etapas.length || !itens.length || !['pix', 'boleto', 'cartao'].includes(p.pag)) return [];
      return [{ n, etapas, itens, pag: p.pag, status: Object.hasOwn(STATUS, p.status) ? p.status : 'pagar', vezes: Number(p.vezes) || 0, pago: Number(p.pago) || 0,
        loja: S.LOJAS.some(l => l.nome === p.loja) ? p.loja : '', frete: typeof p.frete === 'number' ? p.frete : null }];
    });
  }
  window.SermiPedidos = {
    lista: () => [...feitos(), ...EXEMPLOS].map(completa),
    /* códigos de todos os produtos dos pedidos, para baixar só as partes do catálogo deles */
    ids: () => [...feitos(), ...EXEMPLOS].flatMap(p => p.itens.map(i => i[0])),
    /* devolve o número do pedido só depois de gravar e conferir; 0 = o navegador não conseguiu guardar */
    cria(p) {
      const antes = guardados(), n = Math.max(10482, ...antes.map(x => Number.isSafeInteger(Number(x.n)) ? Number(x.n) : 0)) + 1;
      const texto = JSON.stringify([{ ...p, n, status: 'pagar', etapas: [new Date()] }, ...antes]);
      try { localStorage.setItem(CHAVE, texto); return localStorage.getItem(CHAVE) === texto ? n : 0; } catch { return 0; }
    },
    /* aviso de peça sem dados, para a lista e para a página do pedido */
    alerta: falta => `<div class="pe-alerta" role="status">${S.ic('info')}<p>${falta === 'carga' ? 'Alguns dados não carregaram, e o total pode não aparecer. Confira sua internet e tente de novo.' : 'Uma peça deste pedido saiu da loja, e por isso o total não aparece.'}</p>${falta === 'carga' ? '<button class="btn btn-contorno" type="button" onclick="location.reload()">Tentar de novo</button>' : ''}</div>`,
    etiqueta: p => `<span class="cl-status cl-${p.st.tom}">${S.ic(p.st.icone)}${p.st.nome}</span>`,
    recado, curta, longa, ENDERECO
  };
})();
