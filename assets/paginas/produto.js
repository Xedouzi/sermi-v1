/* catálogo em partes: baixa só o departamento do produto e as sugestões do "Compre junto" (assets/catalogo/) */
window.Sermi?.carrega({ ids: [Number(new URLSearchParams(location.search).get('id') || 82798)], junto: true }).catch(() => {}).then(async function () {
  const S = window.Sermi;
  S.icones();

  // qual produto abrir: produto.html?id=...
  const $ = id => document.getElementById(id);
  const todos = S.catalogo();
  const F = window.SERMI_FICHAS || {}; /* depois de catalogo(), que cria as fichas se fichas.js não baixou */
  const por = id => todos.find(x => x.id === id);
  const pedido = new URLSearchParams(location.search).get('id');
  const id = Number(pedido || 82798), p = por(id), K = window.SERMI_CATALOGO;
  /* o produto existe, ou não dá para saber, mas os dados dele não vieram */
  if (p ? !F[id] : !K || id in K.onde) { document.title = 'Produto | Sermi Auto Peças'; return S.falha(); }
  document.documentElement.className = '';
  if (!p) {
    document.title = 'Produto não encontrado | Sermi Auto Peças';
    document.querySelector('main').innerHTML = `<div class="container"><div class="vazio" style="margin-block:3rem">${S.ic('busca')}<h1>Produto não encontrado</h1><p>Ele pode ter saído da loja. Busque pelo nome ou fale com um vendedor.</p><a class="btn btn-primario" href="categoria.html">Ver todas as peças</a></div></div>`;
    return;
  }
  const ficha = F[p.id];
  document.title = p.nome + ' | Sermi Auto Peças';
  document.querySelector('meta[name=description]').content = `${p.nome}, marca ${p.marca}. ${S.brl(p.preco)} na Sermi Auto Peças.`;
  $('p-cat').textContent = p.cat;
  $('p-trilha').textContent = p.nome;
  $('p-cat').href = 'categoria.html?cat=' + encodeURIComponent(p.cat);
  $('p-marca').textContent = p.marca;
  $('p-marca').href = 'categoria.html?marca=' + encodeURIComponent(p.marca);
  $('p-sku').textContent = ficha.sku;
  $('p-nome').textContent = p.nome;
  $('p-preco').textContent = S.brl(p.preco);
  if (ficha.cheio > p.preco) $('p-cond').textContent = `À vista no Pix ou boleto. No cartão, ${S.brl(ficha.cheio)} em até 6x sem juros.`;
  const est = ficha.est;
  $('p-est').textContent = est > 1 ? est + ' unidades em estoque' : est ? 'Última unidade' : 'Sem estoque no momento';
  $('p-est').classList.toggle('baixo', est > 0 && est < 3);
  $('p-est').classList.toggle('sem', !est);
  $('p-comprar').disabled = !est;
  if (!est) { $('p-comprar').textContent = 'Esgotado'; $('p-comprar').parentElement.querySelectorAll('.qtd button, .qtd input').forEach(x => { x.disabled = true; }); }
  if (!est) { $('p-retira').textContent = 'Consulte no WhatsApp'; $('p-retira').className = ''; }
  $('p-zap').href = S.ZAP + '?text=' + encodeURIComponent(`Olá! Quero confirmar se esta peça serve no meu veículo: ${p.nome} (cód. ${ficha.sku}).`);
  const semDesc = 'Este produto ainda não tem descrição. Fale com um vendedor no WhatsApp para confirmar a aplicação.';
  $('p-desc').innerHTML = ficha.desc || (ficha.parte === undefined ? semDesc : 'Carregando a descrição...');

  // galeria
  const foto = $('foto'), mini = $('miniaturas');
  const fotos = ficha.fotos.length ? ficha.fotos : [p.img];
  foto.alt = p.nome;
  const galeria = (fotos) => { foto.src = fotos[0]; if (fotos.length > 1) mini.innerHTML = fotos.map((f, i) => `<button class="miniatura" type="button" aria-label="Foto ${i + 1}" aria-current="${i === 0}"><img src="${f.replace('w=1000,h=1000', 'w=160,h=160')}" alt="" data-grande="${f}"></button>`).join(''); };
  galeria(fotos);
  // descrição e fotos do catálogo completo: um arquivo pequeno por grupo de produtos
  if (ficha.parte !== undefined) fetch(`assets/fichas/${ficha.parte}.json`).then(r => r.ok ? r.json() : Promise.reject()).then(t => {
    const [f, desc] = t[p.id];
    $('p-desc').innerHTML = desc || semDesc;
    if (f.length) galeria(f.map(x => window.SERMI_CATALOGO.cdn + x));
  }).catch(() => { $('p-desc').textContent = 'Não deu para carregar a descrição. Atualize a página ou fale com um vendedor no WhatsApp.'; });
  mini.addEventListener('click', e => { const b = e.target.closest('.miniatura'); if (!b) return; mini.querySelectorAll('.miniatura').forEach(x => x.setAttribute('aria-current', x === b)); foto.src = b.querySelector('img').dataset.grande; });

  // quantidade
  const q = document.getElementById('qtd');
  document.querySelectorAll('[data-qtd]').forEach(b => b.addEventListener('click', () => { q.value = Math.min(Math.max(1, est), Math.max(1, (+q.value || 1) + +b.dataset.qtd)); }));

  $('p-comprar').addEventListener('click', () => { S.carrinho.soma(p.id, Math.max(1, parseInt(q.value, 10) || 1)); });

  // frete (simulação: o valor real vem da ShopPub)
  const cep = document.getElementById('cep');
  cep.addEventListener('input', () => { const d = cep.value.replace(/\D/g, '').slice(0, 8); cep.value = d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d; });
  document.getElementById('form-cep').addEventListener('submit', e => {
    e.preventDefault();
    const r = document.getElementById('frete');
    if (cep.value.replace(/\D/g, '').length !== 8) { r.innerHTML = '<p style="color:var(--vermelho-forte);margin:0">Digite os 8 números do CEP.</p>'; return; }
    r.innerHTML = '<div><span>Retirar na loja (Cravinhos)</span><strong>Grátis</strong></div><div><span>Transportadora</span><strong>Layout de teste: valor e prazo aparecem aqui</strong></div>';
  });

  // vitrines
  /* sugestão que combina com o departamento e serve em qualquer veículo do mesmo tipo; sem opção em estoque, o bloco some */
  const JUNTO = { Arrefecimento: [/^aditivo.*radiador.*pronto/i, 'Para completar o radiador depois da troca.'], Freios: [/^limpa freios?\b/i, 'Para limpar disco, tambor e pinça na troca.'] };
  const [rx, dica] = JUNTO[p.cat] || [/^desengripante/i, 'Ajuda a soltar parafuso preso na desmontagem.'];
  const j = p.tipos.join() === 'moto' ? null : todos.filter(x => x !== p && x.uni && S.mesmoTipo(x, p) && x.est > 0 && x.preco < 100 && rx.test(x.nome)).sort((a, b) => b.vendas - a.vendas || a.preco - b.preco)[0];
  const semJunto = ['Lubrificantes', 'Aditivos', 'Limpeza', 'Colas'].includes(p.cat);
  $('junto-card').hidden = !j || semJunto;
  if (!$('junto-card').hidden) $('junto-dica').textContent = dica;
  if (!$('junto-card').hidden) $('junto').innerHTML = `<a class="junto" href="produto.html?id=${j.id}"><img src="${j.img}" alt=""><span><span>${j.nome}</span><strong>${S.brl(j.preco)}</strong></span></a><button class="btn btn-contorno btn-bloco" type="button" data-comprar="${j.id}">Adicionar junto</button>`;
  $('p-todas').href = $('p-cat').href;
  const escolhe = (l) => [...new Set([...l.filter(x => x.cat === p.cat && x.subs?.[0] === p.subs?.[0]), ...l.filter(x => x.cat === p.cat), ...l])].filter(x => x.id !== p.id && x.est > 0 && (!p.tipos.length || S.mesmoTipo(x, p)));
  let outros = escolhe(todos);
  /* o departamento não tem 8 peças para mostrar: completa com o resto do catálogo, como antes */
  if (outros.slice(0, 8).some(x => x.cat !== p.cat) || outros.length < 8) { await S.carrega().catch(() => {}); outros = escolhe(S.catalogo()); }
  $('relacionados').innerHTML = outros.slice(0, 8).map(x => S.card(x)).join('');
}).catch((e) => { window.Sermi.falha(); throw e; }); /* nunca deixar a página montada pela metade */
