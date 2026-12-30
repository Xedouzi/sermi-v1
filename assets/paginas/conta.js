/* catálogo em partes: baixa só os produtos desta página (assets/catalogo/) */
window.Sermi?.carrega({ ids: [...window.Sermi.carrinho.itens().map((i) => i.id), ...(window.SermiPedidos ? window.SermiPedidos.ids() : [])] }).catch(() => {}).then(function () {
  const S = window.Sermi, P = window.SermiPedidos, $ = id => document.getElementById(id);
  if (!P || !$('form-endereco')) return; /* sem login, pedidos.js já mandou para Entrar; sem conta.js, o aviso já está na tela */
  const texto = v => { const d = document.createElement('div'); d.textContent = v; return d.innerHTML.replace(/"/g, '&quot;'); };

  /* ---- Seções ---- */
  const secoes = [...document.querySelectorAll('[data-secao]')];
  function abre(foca) {
    const nome = secoes.some(s => '#' + s.dataset.secao === location.hash) ? location.hash.slice(1) : 'pedidos';
    secoes.forEach(s => { s.hidden = s.dataset.secao !== nome; });
    document.querySelectorAll('.cl-menu a').forEach(a => { if (a.hash === '#' + nome) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (foca) $('t-' + nome).focus({ preventScroll: true });
  }
  addEventListener('hashchange', () => abre(true));
  const popup = $('sair-popup');
  $('sair').addEventListener('click', e => { e.preventDefault(); popup.returnValue = ''; popup.showModal(); });
  popup.addEventListener('click', e => { if (e.target === popup) popup.close(); }); /* clique fora */
  popup.addEventListener('close', () => { if (popup.returnValue === 'sair') { S.conta.sai(); location.href = 'entrar.html'; } });

  /* ---- Pedidos (conta.html?vazio mostra a conta sem pedidos) ---- */
  const pedidos = new URLSearchParams(location.search).has('vazio') ? [] : P.lista();
  const linha = p => {
    const n = p.itens.reduce((t, i) => t + i.qtd, 0), mais = p.itens.length - 1;
    return `<li><a class="cl-pedido" href="pedido.html?n=${p.n}">
      <img src="${p.itens[0].p ? p.itens[0].p.img : 'assets/logo-sermi.svg'}" alt="" width="72" height="72">
      <span class="cl-pedido-info">${P.etiqueta(p)}<strong>${p.itens[0].nome}</strong>${mais ? `<small>e mais ${mais} ${mais === 1 ? 'produto' : 'produtos'}</small>` : ''}${p.andando ? `<span class="cl-recado">${P.recado(p)}</span>` : ''}</span>
      <span class="cl-pedido-fim"><small>Pedido ${p.n}, ${P.curta(p.data)}</small><strong>${p.falta ? 'Total indisponível' : S.brl(p.total)}</strong><small>${n} ${n === 1 ? 'item' : 'itens'}${p.frete === null && !p.falta ? ', sem o frete' : ''}</small></span>
      ${S.ic('dir', 'icone cl-seta')}
    </a></li>`;
  };
  const grupo = (t, l) => l.length ? `<h3>${t}</h3><ul class="cl-pedidos">${l.map(linha).join('')}</ul>` : '';
  $('pedidos-lista').innerHTML = pedidos.length
    ? (pedidos.some(p => p.falta === 'carga') ? P.alerta('carga') : '') + grupo('Em andamento', pedidos.filter(p => p.andando)) + grupo('Anteriores', pedidos.filter(p => !p.andando))
    : `<div class="vazio">${S.ic('caixa')}<h3>Você ainda não tem pedidos</h3><p>Quando comprar, você acompanha cada etapa por aqui.</p><a class="btn btn-primario" href="categoria.html">Ver peças</a></div>`;

  /* ---- Dados ---- */
  $('nome').value = S.CLIENTE.nome; $('cpf').value = S.CLIENTE.cpf; $('email').value = S.CLIENTE.email; $('telefone1').value = S.CLIENTE.fone;

  /* ---- Endereços: ficam só na memória da página ---- */
  let enderecos = [{ ...P.ENDERECO }], editando = -1;
  const form = $('form-endereco');
  function desenha() {
    $('enderecos-lista').innerHTML = enderecos.map((e, i) => `<li class="cl-endereco">
      <p><strong>${texto(e.nome)}</strong>${i === 0 ? '<span class="cl-principal">Principal</span>' : ''}</p>
      <address>${texto(e.logradouro)}, ${texto(e.numero)}${e.complemento ? ', ' + texto(e.complemento) : ''}<br>${texto(e.bairro)}, ${texto(e.cidade)} - ${texto(e.estado)}<br>CEP ${texto(e.cep)}</address>
      <div>${['Editar', 'Excluir', ...(i ? ['Usar como principal'] : [])].map(a => `<button class="ct-link" type="button" data-acao="${a}" data-i="${i}" aria-label="${a}: ${texto(e.nome)}">${a}</button>`).join('')}</div>
    </li>`).join('') || '<li class="cl-sem">Nenhum endereço salvo.</li>';
  }
  function abreForm(i) {
    editando = i;
    const e = enderecos[i] || {};
    form.reset();
    form.querySelectorAll('.ct-erro').forEach(x => { x.textContent = ''; });
    form.querySelectorAll('.input,.select').forEach(c => { c.value = e[c.name] || ''; c.removeAttribute('aria-invalid'); });
    $('t-form').textContent = i < 0 ? 'Endereço novo' : 'Editar endereço';
    form.hidden = false; $('novo-endereco').hidden = true;
    $('desfazer').textContent = '';
    $('apelido').focus();
  }
  function fechaForm() { form.hidden = true; $('novo-endereco').hidden = false; $('novo-endereco').focus(); }
  $('novo-endereco').addEventListener('click', () => abreForm(-1));
  $('cancela-endereco').addEventListener('click', fechaForm);
  $('enderecos-lista').addEventListener('click', ev => {
    const b = ev.target.closest('[data-acao]'); if (!b) return;
    const i = Number(b.dataset.i);
    if (b.dataset.acao === 'Editar') return abreForm(i);
    if (!form.hidden) fechaForm(); /* a posição em edição pode mudar */
    const antes = enderecos, e = enderecos[i], resto = enderecos.filter((_, k) => k !== i), aviso = $('desfazer');
    const excluiu = b.dataset.acao === 'Excluir';
    enderecos = excluiu ? resto : [e, ...resto];
    desenha();
    aviso.textContent = excluiu ? `${e.nome} foi excluído. ` : `${e.nome} agora é o principal.`;
    if (!excluiu) return $('novo-endereco').focus();
    const d = document.createElement('button');
    d.type = 'button'; d.className = 'ct-link'; d.textContent = 'Desfazer';
    d.addEventListener('click', () => { enderecos = antes; aviso.textContent = ''; desenha(); $('novo-endereco').focus(); });
    aviso.append(d); d.focus();
  });
  /* roda depois da conferência dos campos, em conta.js */
  form.addEventListener('submit', () => {
    const r = form.querySelector('.ct-retorno');
    if (r.hidden) return;
    r.hidden = true;
    const e = Object.fromEntries(new FormData(form));
    enderecos = editando < 0 ? [...enderecos, e] : enderecos.map((x, i) => i === editando ? e : x);
    desenha(); fechaForm();
    $('desfazer').textContent = `${e.nome} foi salvo nesta página de teste.`;
  });
  desenha();
  abre();
  document.documentElement.className = '';
});
