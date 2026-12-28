(function () {
  'use strict';
  const S = window.Sermi, C = window.CAMINHOS, { brl, esc, revenda, guarda, move } = S;
  const $ = id => document.getElementById(id), tela = $('conteudo');
  const P = window.PRODUTOS, porId = new Map(P.map(p => [p.id, p]));
  const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  P.forEach(p => { p.texto = norm([p.sku, p.nome, p.marca, p.cat, p.serve, p.veiculos].join(' ')); });
  /* "Ford Cargo 1117 Volvo FH" vira [Ford, Cargo 1117], [Volvo, FH] */
  const MONTADORAS = /(?:^|\s)(Mercedes-Benz|Volkswagen|Chevrolet|Ford|Fiat|Volvo|Scania|Iveco|DAF|MAN|Agrale|Volare|Audi|Seat|Honda|Toyota|Mitsubishi|Nissan|Renault|Peugeot|Citroën|Hyundai|Kia|Suzuki|Jeep|Randon|Facchini|Librelato|Guerra|Noma|Chery)(?=\s|$)/g;
  P.forEach(p => {
    const t = `${p.serve} ${p.veiculos}`.replace(/,/g, ' ').replace(/\s+/g, ' ').trim(), m = [...t.matchAll(MONTADORAS)];
    p.serveEm = m.map((x, i) => [x[1], t.slice(x.index + x[0].length, m[i + 1]?.index).trim()]);
  });
  const PAGINA = 12, GRUPOS = 6, POR_GRUPO = 4, CURTO = { 'Parafusos e Porcas de Roda': 'Parafusos e Porcas' };
  const conta = l => l.reduce((m, x) => m.set(x, (m.get(x) || 0) + 1), new Map());
  const QTD_DEP = conta(P.map(p => p.cat)), curto = d => CURTO[d] || d;
  const DEPS = [...QTD_DEP.keys()].sort((a, b) => QTD_DEP.get(b) - QTD_DEP.get(a));
  const fotoDep = d => S.mini(porId.get(S.CAPA[d]) || P.find(p => p.cat === d));

  let pedido = guarda.le('pedido', {}), dep = '', filtro = {}, vezes = 1, entrega = 'retirar', loja = 0, pag = 'Pix';
  const itens = () => Object.entries(pedido).map(([id, q]) => ({ p: porId.get(+id), q })).filter(i => i.p && i.q > 0);
  const total = l => l.reduce((t, i) => t + revenda(i.p) * i.q, 0);
  const cheio = l => l.reduce((t, i) => t + i.p.preco * i.q, 0);
  const pecas = n => `${n} ${n === 1 ? 'peça' : 'peças'}`;
  const soma = l => l.reduce((t, i) => t + i.q, 0);
  const CHEGA = [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }];
  const avisa = t => { $('aviso').textContent = t; };

  function muda(id, q) {
    const p = porId.get(id);
    q = Math.max(0, Math.min(p.est, Math.floor(q) || 0));
    if (q) pedido[id] = q; else delete pedido[id];
    guarda.grava('pedido', pedido);
    topo();
    return q;
  }
  function topo() {
    const l = itens();
    $('botao-pedido').classList.toggle('vazia', !l.length);
    $('pedido-qtd').textContent = l.length ? pecas(soma(l)) : 'Pedido vazio';
    $('pedido-total').hidden = !l.length;
    if (l.length) $('pedido-total').textContent = brl(total(l));
  }
  function busca(q) {
    const termos = norm(q).split(/\s+/).filter(Boolean);
    const exato = P.filter(p => p.sku === q.trim());
    return exato.length ? exato : P.filter(p => termos.every(t => p.texto.includes(t)));
  }

  /* ---------- Pedaços ---------- */
  const faixa = (foto, titulo, texto, acoes = '') => `<section class="faixa faixa-${foto}" id="faixa"><picture><img src="assets/fotos/${foto}.webp${foto === 'van' ? '?v=2' : ''}" alt=""></picture><div><h1>${titulo}</h1><p>${texto}</p>${acoes && `<div class="acoes">${acoes}</div>`}</div></section>`;
  const icone = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const ICONES = { retirar: 'M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-6h6v6', entregar: 'M2 6h12v11H2zM14 10h4l4 4v3h-8M6 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0', Pix: 'M12 3l9 9-9 9-9-9zM8.5 12l3.5-3.5 3.5 3.5-3.5 3.5z', Boleto: 'M4 5v14M7.5 5v14M10 5v14M14 5v14M16.5 5v14M20 5v14' };
  const qtd = (p) => {
    const q = pedido[p.id] || 0;
    return q ? `<div class="qtd cheia" data-id="${p.id}"><button type="button" data-d="-1" aria-label="Tirar uma: ${esc(p.nome)}">−</button><input type="text" inputmode="numeric" maxlength="4" value="${q}" aria-label="Quantidade: ${esc(p.nome)}"><button type="button" data-d="1" aria-label="Colocar mais uma: ${esc(p.nome)}" ${q >= p.est ? 'disabled' : ''}>+</button></div>`
      : `<div class="qtd" data-id="${p.id}"><button class="btn btn-contorno por" type="button" data-d="1" aria-label="Adicionar ${esc(p.nome)}">Adicionar</button></div>`;
  };
  const preco = p => `${revenda(p) < p.preco ? `<s><span class="oculto">Preço da loja </span>${brl(p.preco)}</s>` : ''}<strong>${brl(revenda(p))}</strong>`;
  const linha = p => `<li class="peca${pedido[p.id] ? ' no-pedido' : ''}" data-peca="${p.id}"><span class="foto"><img src="${S.mini(p)}" alt="" loading="lazy" width="96" height="96"></span>
      <div class="peca-nome"><strong>${esc(p.nome)}</strong><small>${[p.marca, p.serve].filter(Boolean).map(esc).join(' · ')}</small><span class="peca-pe"><b>${p.sku}</b><span class="est${p.est <= 2 ? ' baixo' : ''}">${p.est} em estoque</span></span></div>
      <div class="preco">${preco(p)}</div>${qtd(p)}</li>`;
  const itensCupom = l => `<ul>${l.map(i => `<li data-item="${i.p.id}"><img src="${S.mini(i.p)}" alt=""><span>${esc(i.p.nome)}<small>${i.q} x ${brl(revenda(i.p))}</small></span><strong>${brl(revenda(i.p) * i.q)}</strong></li>`).join('')}</ul>`;
  const eco = l => cheio(l) - total(l) > .004 ? `<p class="eco"><span>Desconto de revenda</span><span>- ${brl(cheio(l) - total(l))}</span></p>` : '';
  function cupom(fechando) {
    const l = itens(), c = $('resumo');
    if (!c) return;
    if (!l.length) {
      c.innerHTML = `<div class="cupom-topo"><h2>Pedido</h2></div><p class="apoio">Adicione uma peça ou cole a lista da oficina.</p><a class="btn btn-contorno" href="#lista">Colar lista</a><img class="resumo-peca" src="assets/pecas/70371.webp" alt="" width="455" height="460">`;
      return;
    }
    if (!$('cupom-total')) c.innerHTML = `<div class="cupom-topo"><h2>Pedido</h2><span id="cupom-qtd"></span></div><div id="cupom-itens"></div><div class="cupom-total"><span>Total</span><strong id="cupom-total"></strong></div>${fechando ? '<button class="btn btn-primario btn-grande" type="button" id="confirmar">Confirmar pedido</button>' : '<a class="btn btn-primario btn-grande" href="#fechar">Fechar pedido</a>'}`;
    $('cupom-qtd').textContent = pecas(soma(l));
    $('cupom-itens').innerHTML = (fechando ? `<p class="eco neutro"><span>Preço da loja</span><span>${brl(cheio(l))}</span></p>` : itensCupom(l)) + eco(l) + (fechando ? `<p class="eco neutro"><span>Frete</span><span>${entrega === 'retirar' ? 'Sem frete' : 'A calcular'}</span></p>` : '');
    $('cupom-total').textContent = brl(total(l));
  }
  /* ---------- Telas ---------- */
  const linkDep = d => '#comprar' + (d ? '/' + encodeURIComponent(d) : '');
  /* fora: ignora aquele filtro, para as opções dele mostrarem tudo o que ainda dá para escolher */
  const passa = (p, fora) => (fora === 'marca' || !filtro.marca || p.marca === filtro.marca)
    && (fora === 'mont' || !filtro.mont || p.serveEm.some(([m, x]) => m === filtro.mont && (fora === 'modelo' || !filtro.modelo || x === filtro.modelo)));
  function filtros(base) {
    const campo = (id, nome, todos, l) => {
      const c = conta(l), op = [...c.keys()].filter(Boolean).sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true }));
      return op.length < 2 && !filtro[id] ? '' : `<div><label for="f-${id}">${nome}</label><select id="f-${id}" data-filtro="${id}"><option value="">${todos}</option>${op.map(o => `<option value="${esc(o)}" ${o === filtro[id] ? 'selected' : ''}>${esc(o)} (${c.get(o)})</option>`).join('')}</select></div>`;
    };
    const foco = document.activeElement?.dataset?.filtro;
    $('filtros').innerHTML = campo('marca', 'Marca da peça', 'Todas', base.filter(p => passa(p, 'marca')).map(p => p.marca))
      + campo('mont', 'Veículo', 'Todos', base.filter(p => passa(p, 'mont')).flatMap(p => [...new Set(p.serveEm.map(x => x[0]))]))
      + (filtro.mont ? campo('modelo', 'Modelo', 'Todos', base.filter(p => passa(p, 'modelo')).flatMap(p => [...new Set(p.serveEm.filter(x => x[0] === filtro.mont).map(x => x[1]))])) : '')
      + (Object.values(filtro).some(Boolean) ? '<button class="btn btn-contorno" type="button" id="limpar-filtros">Limpar filtros</button>' : '');
    if (foco) $('f-' + foco)?.focus({ preventScroll: true });
  }
  function lista() {
    const q = $('q').value.trim(), inicio = !q && !dep;
    const base = (q ? busca(q) : P).filter(p => !dep || p.cat === dep), achados = inicio ? P : base.filter(p => passa(p));
    const limite = vezes * (inicio ? GRUPOS : PAGINA);
    $('faixa').hidden = !inicio;
    $('titulo').hidden = $('filtros').hidden = inicio;
    $('titulo').textContent = q ? `Busca por "${q}"` : dep;
    $('contagem').textContent = inicio ? `${pecas(P.length)} em ${DEPS.length} departamentos` : pecas(achados.length);
    if (!inicio) filtros(base);
    $('pecas').innerHTML = inicio
      ? DEPS.slice(0, limite).map(d => `<section class="grupo"><div class="grupo-topo"><h2>${esc(curto(d))}</h2>${QTD_DEP.get(d) > POR_GRUPO ? `<a href="${linkDep(d)}">Ver todas (${QTD_DEP.get(d)})<span class="oculto"> de ${esc(d)}</span></a>` : ''}</div><ul class="pecas">${P.filter(p => p.cat === d).slice(0, POR_GRUPO).map(linha).join('')}</ul></section>`).join('')
      : `<ul class="pecas">${achados.slice(0, limite).map(linha).join('')}</ul>`;
    $('nada').hidden = achados.length > 0;
    $('mais').hidden = (inicio ? DEPS.length : achados.length) <= limite;
    $('mais').textContent = inicio ? 'Mostrar mais departamentos' : 'Mostrar mais peças';
    $('dep-atual').textContent = dep ? curto(dep) : 'Todos';
    document.querySelectorAll('[data-dep]').forEach(a => !q && a.dataset.dep === dep ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }
  const abreDeps = sim => { $('abre-deps').setAttribute('aria-expanded', sim); $('lista-deps').classList.toggle('aberta', sim); };
  const TELAS = {
    comprar() {
      const item = (d, nome, n, foto) => `<li><a href="${linkDep(d)}" data-dep="${esc(d)}">${foto}<span>${esc(nome)}</span><small>${n}</small></a></li>`;
      tela.innerHTML = `${faixa('estoque', 'Monte o pedido da sua empresa', 'Busque por código, peça ou veículo.', `<a class="btn btn-primario" href="#lista">Colar lista</a>${guarda.le('pedidos', []).length ? '<button class="btn btn-vazado" type="button" data-repetir="0">Repetir último pedido</button>' : ''}`)}
        <div class="colunas com-lateral"><nav class="lateral" aria-label="Departamentos">
          <button type="button" id="abre-deps" aria-expanded="false" aria-controls="lista-deps"><span>Departamento</span><strong id="dep-atual"></strong><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
          <h2>Departamentos</h2><ul id="lista-deps">${item('', 'Todos', P.length, '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg>')}${[...DEPS].sort((a, b) => a.localeCompare(b, 'pt-BR')).map(d => item(d, curto(d), QTD_DEP.get(d), `<img src="${fotoDep(d)}" alt="" width="34" height="34" loading="lazy">`)).join('')}</ul></nav>
        <section aria-label="Peças"><h1 id="titulo" hidden></h1><p class="contagem" id="contagem" aria-live="polite"></p><div class="filtros" id="filtros"></div><div id="pecas"></div>
          <div id="nada" class="vazio" hidden><h2>Nenhuma peça encontrada</h2><p>Confira o código ou peça ajuda a um vendedor.</p><a class="btn btn-escuro" href="${C.whatsapp}" target="_blank" rel="noopener">Falar no WhatsApp</a> <button class="btn btn-contorno" type="button" id="limpar">Limpar busca</button></div>
          <button class="btn btn-contorno btn-grande mais" id="mais" type="button">Mostrar mais peças</button></section>
        <aside class="cupom noite resumo" id="resumo" aria-label="Resumo do pedido"></aside></div>`;
      cupom(false);
      lista();
    },
    lista() {
      tela.innerHTML = `${faixa('revenda', 'Cole a lista da oficina', 'A gente acha as peças e monta o pedido.')}<div class="colar"><form id="form-lista"><label for="texto">Uma peça por linha, com código ou nome</label>
        <textarea id="texto" rows="9" placeholder="10x 71911&#10;72069 4&#10;2x aditivo radiador"></textarea>
        <div class="acoes"><button class="btn btn-primario" type="submit">Achar as peças</button><button class="btn btn-contorno" type="button" id="exemplo">Usar lista de exemplo</button></div></form>
        <section id="achadas" class="cupom noite" aria-live="polite"><div class="cupom-topo"><h2>Peças achadas</h2></div><p class="apoio">O resultado aparece aqui.</p></section></div>`;
    },
    fechar() {
      const l = itens();
      if (!l.length) { tela.innerHTML = '<div class="vazio"><h1>Seu pedido está vazio</h1><p>Adicione peças para fechar o pedido.</p><a class="btn btn-primario" href="#comprar">Ver peças</a></div>'; return; }
      const op = (nome, v, atual, t, d) => `<label class="opcao"><input type="radio" name="${nome}" value="${v}" ${v === atual ? 'checked' : ''}>${icone(ICONES[v])}<span><strong>${t}</strong><small>${d}</small></span></label>`;
      tela.innerHTML = `<h1>Fechar pedido</h1><div class="colunas"><div>
          <section><h2 class="oculto">Peças</h2><ul class="pecas">${l.map(i => linha(i.p)).join('')}</ul></section>
          <form id="form-fechar"><fieldset><legend>Entrega</legend><div class="opcoes">${op('entrega', 'retirar', entrega, 'Retirar na loja', 'Sem frete')}${op('entrega', 'entregar', entrega, 'Entregar na empresa', 'O frete é calculado antes do pagamento')}</div>
            <div id="onde" ${entrega === 'retirar' ? '' : 'hidden'}><img id="loja-foto" src="${S.LOJAS[loja].foto}" alt="" width="700" height="394"><div><label for="loja">Loja</label><select id="loja">${S.LOJAS.map((x, i) => `<option value="${i}" ${i === loja ? 'selected' : ''}>${x.nome}, ${x.end}</option>`).join('')}</select><p id="loja-fone">${S.LOJAS[loja].fone}</p></div></div></fieldset>
          <fieldset><legend>Pagamento</legend><div class="opcoes">${op('pag', 'Pix', pag, 'Pix', 'Pagamento na hora')}${op('pag', 'Boleto', pag, 'Boleto', 'À vista')}</div></fieldset></form></div>
        <aside class="cupom noite resumo" id="resumo" aria-label="Resumo do pedido"></aside></div>`;
      cupom(true);
    },
    pedidos() {
      const l = guarda.le('pedidos', []);
      tela.innerHTML = faixa('van', 'Meus pedidos', 'Compre de novo com um toque.') + (l.length ? `<ul class="pedidos">${l.map((x, i) => {
        const k = x.itens.map(([id]) => porId.get(id)).filter(Boolean);
        return `<li class="pedido"><div class="pedido-n"><h2>Pedido ${x.n}</h2><p>${esc(x.data)}<br>${esc(x.entrega)}, ${esc(x.pag)}</p></div>
          <div class="pedido-pecas"><div>${k.slice(0, 5).map(p => `<span class="foto"><img src="${S.mini(p)}" alt="" width="64" height="64"></span>`).join('')}</div><p>${esc(k[0]?.nome || '')}${k.length > 1 ? ` e mais ${k.length - 1}` : ''}</p></div>
          <strong class="pedido-total"><span class="oculto">Total </span>${brl(x.total)}</strong><button class="btn btn-escuro" type="button" data-repetir="${i}">Comprar de novo</button></li>`;
      }).join('')}</ul>`
        : '<div class="vazio"><h2>Nenhum pedido ainda</h2><p>Os pedidos fechados aparecem aqui para comprar de novo.</p><a class="btn btn-primario" href="#comprar">Ver peças</a></div>');
    }
  };
  /* no celular o campo divide a linha com o pedido: texto curto para não cortar */
  const estreita = matchMedia('(max-width:860px)'), dica = $('q').placeholder;
  const poeDica = () => { $('q').placeholder = estreita.matches ? 'Código ou peça' : dica; };
  estreita.addEventListener('change', poeDica); poeDica();

  const partes = () => { const [r, ...d] = location.hash.slice(1).split('/'); let nome = ''; try { nome = decodeURIComponent(d.join('/')); } catch { /* endereço torto: abre em todos */ } return [Object.hasOwn(TELAS, r) ? r : 'comprar', QTD_DEP.has(nome) ? nome : '']; };
  const rota = () => partes()[0];
  let pronta = false;
  function abre() {
    const r = rota(), jaAberta = r === 'comprar' && $('pecas');
    if (r === 'comprar') { dep = partes()[1]; filtro = {}; vezes = 1; if (dep) $('q').value = ''; }
    if (jaAberta) { abreDeps(false); lista(); } else TELAS[r]();
    document.querySelectorAll('#abas a').forEach(a => a.getAttribute('href') === '#' + r ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    if (pronta) move(jaAberta ? $('pecas') : tela, CHEGA, 220);
    pronta = true;
    scrollTo(0, 0);
  }
  const vai = r => { if (rota() === r) abre(); else location.hash = r; };

  /* ---------- Colar lista ---------- */
  function le(t) {
    let m = t.match(/^(\d{1,4})\s*x\s+(.+)$/i);
    if (m) return { q: +m[1], oque: m[2] };
    m = t.match(/^(\d{2,})[\s;,]+(\d{1,4})$/);
    return m ? { q: +m[2], oque: m[1] } : { q: 1, oque: t };
  }
  let achadas = [];
  function acha(texto) {
    achadas = texto.split(/\r?\n/).map(t => t.trim()).filter(Boolean).slice(0, 100).map(t => { const x = le(t); return { ...x, q: Math.max(1, x.q), op: busca(x.oque).slice(0, 8) }; });
    const n = achadas.filter(a => a.op.length).length;
    $('achadas').innerHTML = !achadas.length ? '<p class="erro">Escreva pelo menos uma peça.</p>' : `<div class="cupom-topo"><h2>Peças achadas</h2><span>${n} de ${achadas.length}</span></div><ul class="achadas">${achadas.map((a, i) => a.op.length
      ? `<li><strong>${a.q}x</strong><div>${a.op.length > 1 ? `<label for="op${i}">Escolha a peça para "${esc(a.oque)}"</label><select id="op${i}" data-op="${i}">${a.op.map(p => `<option value="${p.id}">${esc(p.nome)} · ${brl(revenda(p))}</option>`).join('')}</select>` : `<span>${esc(a.op[0].nome)}</span><small>cód. ${a.op[0].sku} · ${brl(revenda(a.op[0]))}</small>`}<small class="falta" id="falta${i}"></small></div></li>`
      : `<li class="sem"><strong>${a.q}x</strong><div><span>${esc(a.oque)}</span><small>Não encontrada. Confira o código.</small></div></li>`).join('')}</ul>${n ? '<button class="btn btn-primario" type="button" id="por-lista" data-n="1">Adicionar ao pedido</button>' : ''}`;
    achadas.forEach((_, i) => falta(i));
    document.querySelectorAll('.achadas li').forEach((li, i) => move(li, CHEGA, 240, { delay: Math.min(i, 8) * 35, fill: 'backwards' }));
  }
  const escolhida = i => { const a = achadas[i], s = $('op' + i); return a.op.length ? porId.get(s ? +s.value : a.op[0].id) : null; };
  function falta(i) { const p = escolhida(i); if (p) $('falta' + i).textContent = achadas[i].q > p.est ? `Só temos ${p.est}. Vamos adicionar ${p.est}.` : ''; }

  /* ---------- Pedido ---------- */
  function conclui() {
    const l = itens(), feitos = guarda.le('pedidos', []), n = 1001 + feitos.length;
    const novo = { n, data: new Date().toLocaleDateString('pt-BR'), entrega: entrega === 'retirar' ? 'Retirar em ' + S.LOJAS[loja].nome : 'Entregar na empresa', pag, total: total(l), itens: l.map(i => [i.p.id, i.q]) };
    guarda.grava('pedidos', [novo, ...feitos]);
    guarda.grava('confirmado', true);
    pedido = {}; guarda.grava('pedido', pedido); topo();
    tela.innerHTML = `<div class="feito"><div><svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26"/><path d="M17 29l8 8 15-17" pathLength="1"/></svg><h1>Pedido ${n} recebido</h1><p>${novo.entrega}. Pagamento por ${pag}, ${brl(novo.total)}${entrega === 'retirar' ? '' : ' mais o frete'}.</p><div class="acoes"><a class="btn btn-primario btn-grande" href="#pedidos">Ver meus pedidos</a><a class="btn btn-contorno btn-grande" href="#comprar">Comprar mais</a></div></div>
      <div><div class="cupom" id="impresso" aria-hidden="true"><div class="cupom-topo"><strong>${n}</strong><span>${novo.data}</span></div>${itensCupom(l)}<div class="cupom-total"><span>Total</span><strong>${brl(novo.total)}</strong></div></div></div></div>`;
    tela.focus(); scrollTo(0, 0); move(tela, CHEGA, 220);
  }

  /* ---------- Eventos ---------- */
  function trocaQtd(caixa, q, foco) {
    if (!$('resumo')) return;
    const id = +caixa.dataset.id, p = porId.get(id), antes = pedido[id] || 0, final = muda(id, q), peca = caixa.closest('.peca');
    avisa(q > p.est ? `Só temos ${p.est} em estoque.` : `${final}x ${p.nome} no pedido.`);
    if (rota() === 'fechar' && !itens().length) return abre();
    if (rota() === 'fechar' && !final) {
      const sai = move(peca, [{ opacity: 1, height: peca.offsetHeight + 'px' }, { opacity: 0, height: 0, paddingBlock: 0 }], 180);
      peca.style.overflow = 'hidden'; peca.inert = true;
      if (sai) sai.onfinish = () => peca.remove(); else peca.remove();
    } else if (antes && final) { /* só troca o número: o botão continua o mesmo debaixo do dedo */
      caixa.querySelector('input').value = final;
      const mais = caixa.querySelector('[data-d="1"]');
      if (final >= p.est && document.activeElement === mais) caixa.querySelector('[data-d="-1"]').focus({ preventScroll: true });
      mais.disabled = final >= p.est;
    } else {
      caixa.outerHTML = qtd(p);
      const nova = tela.querySelector(`.qtd[data-id="${id}"]`);
      (nova.querySelector(`[data-d="${foco}"]:not(:disabled)`) || nova.querySelector('button:not(:disabled)')).focus({ preventScroll: true });
      move(nova, [{ opacity: 0, transform: 'scale(.95)' }, { opacity: 1, transform: 'none' }], 180);
    }
    peca.classList.toggle('no-pedido', !!final);
    peca.querySelector('.est').textContent = q > p.est ? `Só temos ${p.est}` : `${p.est} em estoque`;
    cupom(rota() === 'fechar');
    if (!antes && final) move($('resumo').querySelector(`[data-item="${id}"]`), CHEGA, 220);
  }
  tela.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.d) { const c = b.closest('.qtd'); trocaQtd(c, (pedido[c.dataset.id] || 0) + Number(b.dataset.d), b.dataset.d); }
    else if (b.id === 'abre-deps') abreDeps(b.getAttribute('aria-expanded') !== 'true');
    else if (b.id === 'mais') { const sel = $('faixa').hidden ? '.peca' : '.grupo', n = tela.querySelectorAll(sel).length; vezes++; lista(); tela.querySelectorAll(sel)[n]?.querySelector('button:not(:disabled)')?.focus({ preventScroll: true }); }
    else if (b.id === 'limpar') { $('q').value = ''; filtro = {}; vezes = 1; lista(); $('q').focus(); }
    else if (b.id === 'limpar-filtros') { filtro = {}; vezes = 1; lista(); $('filtros').querySelector('select')?.focus({ preventScroll: true }); }
    else if (b.id === 'exemplo') { $('texto').value = '10x 71911\n72069 4\n2x aditivo radiador\n6x filtro\n3x 00000'; acha($('texto').value); }
    else if (b.id === 'por-lista') { achadas.forEach((a, i) => { const p = escolhida(i); if (p) muda(p.id, (pedido[p.id] || 0) + a.q); }); vai('fechar'); }
    else if (b.dataset.repetir) { guarda.le('pedidos', [])[b.dataset.repetir].itens.forEach(([id, q]) => porId.has(id) && muda(id, (pedido[id] || 0) + q)); vai('fechar'); }
    else if (b.id === 'confirmar') { if (guarda.le('confirmado', false)) conclui(); else { $('cod').value = ''; $('erro-codigo').textContent = ''; $('codigo').showModal(); } }
  });
  tela.addEventListener('change', e => {
    const t = e.target;
    if (t.closest('.qtd')) trocaQtd(t.closest('.qtd'), Number(t.value.replace(/\D/g, '')), '1');
    else if (t.dataset.filtro) { filtro[t.dataset.filtro] = t.value; if (t.dataset.filtro === 'mont') filtro.modelo = ''; vezes = 1; lista(); }
    else if (t.name === 'entrega') { entrega = t.value; $('onde').hidden = entrega !== 'retirar'; cupom(true); }
    else if (t.name === 'pag') pag = t.value;
    else if (t.id === 'loja') { loja = +t.value; $('loja-foto').src = S.LOJAS[loja].foto; $('loja-fone').textContent = S.LOJAS[loja].fone; }
    else if (t.dataset.op) falta(+t.dataset.op);
  });
  tela.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'form-lista') acha($('texto').value); });
  $('q').addEventListener('input', () => {
    if (rota() !== 'comprar') return;
    if (dep) { dep = ''; history.replaceState(null, '', '#comprar'); }
    filtro = {}; vezes = 1; lista();
  });
  /* durante a busca o endereço já é #comprar: o clique em Comprar ou Todos precisa limpar a busca */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#comprar"]');
    if (a && $('q').value) { $('q').value = ''; if (a.hash === location.hash || !location.hash) { e.preventDefault(); abre(); } }
  });
  $('busca').addEventListener('submit', e => { e.preventDefault(); if (rota() !== 'comprar') location.hash = 'comprar'; });
  $('cancelar').addEventListener('click', () => $('codigo').close());
  $('form-codigo').addEventListener('submit', e => {
    e.preventDefault();
    if (!/^\d{6}$/.test($('cod').value.trim())) { $('erro-codigo').textContent = 'Digite os 6 números do código.'; $('cod').focus(); return; }
    $('codigo').close(); conclui();
  });
  $('comprador').textContent = guarda.le('comprador', '') || 'Oficina de exemplo';
  $('sair').addEventListener('click', () => { ['comprador', 'pedido', 'pedidos', 'confirmado'].forEach(k => { try { localStorage.removeItem('sermi-b2b-' + k); } catch { /* ok */ } }); });
  addEventListener('hashchange', abre);
  topo(); abre();
})();
