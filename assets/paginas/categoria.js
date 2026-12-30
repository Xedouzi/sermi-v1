/* catálogo em partes (assets/catalogo/): primeiro só o índice, para saber de que departamentos o endereço precisa */
window.Sermi.carrega({ deps: [] }).catch(() => {}).then(async function () {
  const S = window.Sermi;
  const $ = (s, r = document) => r.querySelector(s);
  S.icones();

  const norm = (t) => (t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const url = new URLSearchParams(location.search);
  /* com departamento no endereço e sem busca, abre só com ele e completa o resto em segundo plano; busca e "todas as peças" baixam tudo */
  const K0 = window.SERMI_CATALOGO || {}, ARV0 = K0.arvore || {};
  const pedidos = [...url.getAll('cat'), ...url.getAll('sub')].map((v) => (K0.deps || []).find((d) => norm(d) === norm(v)) || Object.keys(ARV0).find((d) => ARV0[d].some((s) => norm(s) === norm(v)))).filter(Boolean);
  const parcial = !url.get('q') && pedidos.length > 0;
  await S.carrega(parcial ? { deps: pedidos } : undefined).catch(() => {});
  let TODOS = S.catalogo();
  /* o endereço é texto de fora: só entra o que existe no catálogo, e a busca é escapada ao ir para a tela */
  const esc = (t) => t.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const ARVORE = (window.SERMI_CATALOGO || {}).arvore || {};
  const DEPS = [...new Set([...TODOS.flatMap((p) => p.cats || [p.cat]), ...((window.SERMI_CATALOGO || {}).deps || [])])];
  const acha = (lista, v) => lista.find((x) => norm(x) === norm(v));
  const marcasUrl = url.getAll('marca').map((v) => acha([...TODOS.map((p) => p.marca), ...((window.SERMI_CATALOGO || {}).marcas || [])], v)).filter(Boolean);
  /* o link pode trazer o departamento ou a subcategoria (cat=Graxas abre Lubrificantes > Graxas) */
  const catsUrl = new Set(), subsUrl = new Set();
  [...url.getAll('cat'), ...url.getAll('sub')].forEach((v) => {
    const d = acha(DEPS, v); if (d) return catsUrl.add(d);
    for (const [dep, subs] of Object.entries(ARVORE)) { const s = acha(subs, v); if (s) { catsUrl.add(dep); subsUrl.add(s); return; } }
  });
  const estado = {
    tipo: Object.hasOwn(S.VEICULOS, url.get('tipo') || '') ? url.get('tipo') : '',
    mont: url.get('montadora') || '',
    mod: url.get('modelo') || '',
    ano: url.get('ano') || '',
    q: (url.get('q') || '').trim(),
    cat: catsUrl, sub: subsUrl, marca: new Set(marcasUrl), uni: url.get('compativeis') !== '0', disp: new Set(), pos: new Set(),
    min: '', max: '', ordem: 'rel'
  };
  if (estado.q) $('#q').value = estado.q;

  /* o seletor é o mesmo elemento nos dois lugares: muda de casa conforme a largura e guarda o que foi escolhido */
  const estreito = matchMedia('(max-width:1080px)'), veiculo = $('#meu-veiculo');
  const acomoda = () => estreito.matches ? $('#veiculo-pagina').append(veiculo) : $('.filtros-topo').after(veiculo);
  estreito.addEventListener('change', acomoda); acomoda();

  /* ---------- Regras de compatibilidade ---------- */
  /* mínimo maior que o máximo: inverte em vez de zerar a lista */
  const faixa = () => estado.min !== '' && estado.max !== '' && +estado.min > +estado.max ? [estado.max, estado.min] : [estado.min, estado.max];
  /* O modelo e o ano são conferidos juntos, no mesmo veículo da peça: Gol 2009 a 2013 e Fox 2003 em diante não se misturam.
     4 = modelo e ano certos; 3 = a loja não informa o ano; 2 = a loja só informa a montadora; 1 = universal; 0 = não serve */
  const noAno = (v, ano) => { for (let i = 0; i < v.anos.length; i += 2) if (ano >= v.anos[i] && (!v.anos[i + 1] || ano <= v.anos[i + 1])) return true; return false; };
  function serve(p, tipo) {
    if (!estado.mont && !estado.ano) return !tipo || p.tipos.includes(tipo) ? 4 : 0;
    let n = p.uni && estado.uni && S.universalServe(p, { tipo, mont: estado.mont, mod: estado.mod }) ? 1 : 0;
    for (const v of p.veic) {
      if (estado.mont && v.mont !== estado.mont) continue;
      if (tipo && v.tipo !== tipo && (v.tipo || !p.tipos.includes(tipo))) continue;
      if (estado.mod && v.mod && v.mod !== estado.mod) continue;
      if (estado.mod && !v.mod) { if (S.mesmoPorte(p.tipos, estado.mont, estado.mod)) n = Math.max(n, 2); continue; }
      if (!estado.ano) return 4;
      if (!v.anos.length) { n = Math.max(n, 3); continue; }
      if (noAno(v, +estado.ano)) return 4;
    }
    return n;
  }
  /* ---------- Busca (assets/buscador.js) ---------- */
  let achador;
  const busca = () => achador = achador || window.SermiBusca(TODOS, (window.SERMI_CATALOGO || {}).modelos || [], window.SERMI_BUSCA || {})(estado.q);
  const nota = (p) => busca().nota(p);
  const regras = {
    veic: (p) => serve(p, estado.tipo) > 0,
    q: (p) => !estado.q || nota(p) > 0,
    cat: (p) => !estado.cat.size || p.cats.some(c => estado.cat.has(c)),
    /* a subcategoria só aperta o departamento dela; os outros departamentos marcados continuam inteiros */
    sub: (p) => !estado.sub.size || p.subs.some(s => estado.sub.has(s)) || p.cats.some(c => estado.cat.has(c) && !(ARVORE[c] || []).some(s => estado.sub.has(s))),
    marca: (p) => !estado.marca.size || estado.marca.has(p.marca),
    disp: (p) => !estado.disp.size || [...estado.disp].every(d => d === 'estoque' ? p.est > 0 : d === 'pronta' ? p.est > 2 : true),
    pos: (p) => !estado.pos.size || p.pos.some(x => estado.pos.has(x)),
    preco: (p) => { const [a, z] = faixa(); return (a === '' || p.preco >= +a) && (z === '' || p.preco <= +z); }
  };
  const filtra = (excluir) => TODOS.filter(p => Object.entries(regras).every(([k, f]) => k === excluir || f(p)));

  /* ---------- Tipos de veículo (chips com contagem) ---------- */
  const tiposEl = $('#tipos');
  let pronto = false; /* enquanto o veículo do endereço é preenchido, não redesenha nem apaga modelo e ano */
  const casc = S.cascata({ tipoInicial: estado.tipo, montSel: $('#v-mont'), modSel: $('#v-mod'), anoDe: $('#v-ano'), aoMudar: () => { if (!pronto) return; estado.mont = $('#v-mont').value; estado.mod = $('#v-mod').value; estado.ano = $('#v-ano').value; render(); } });
  function preencheVeiculo() {
    if (estado.mont) { $('#v-mont').value = estado.mont; $('#v-mont').dispatchEvent(new Event('change')); }
    if (estado.mod) { $('#v-mod').value = estado.mod; }
    if (estado.ano) { $('#v-ano').value = estado.ano; }
    estado.mont = $('#v-mont').value; estado.mod = $('#v-mod').value; estado.ano = $('#v-ano').value;
  }
  preencheVeiculo();
  pronto = true;

  function renderTipos() {
    const base = filtra('veic');
    tiposEl.innerHTML = Object.entries(S.VEICULOS).map(([k, v]) => {
      const n = base.filter(p => serve(p, k) > 1).length;
      return `<button class="tipo-chip" type="button" data-tipo="${k}" aria-pressed="${estado.tipo === k}">${S.veic(k)}${v.nome}<span class="n">${n}</span></button>`;
    }).join('');
  }
  tiposEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-tipo]'); if (!b) return;
    estado.tipo = estado.tipo === b.dataset.tipo ? '' : b.dataset.tipo;
    casc.setTipo(estado.tipo); estado.mont = estado.mod = ''; render();
  });

  /* ---------- Grupos de opções ---------- */
  const rotulos = { disp: { estoque: 'Em estoque', pronta: 'Pronta entrega (3+ un.)' } };
  const VISIVEIS = 6;
  function opcoes(grupo, valores, campo) {
    const conta = new Map();
    filtra(grupo).forEach(p => new Set(campo(p)).forEach(v => conta.set(v, (conta.get(v) || 0) + 1)));
    const contador = (v) => conta.get(v) || 0;
    /* primeiro o que tem mais peças no filtro atual; o que está marcado fica sempre à vista */
    if (grupo !== 'disp') valores = [...valores].sort((a, b) => estado[grupo].has(b) - estado[grupo].has(a) || contador(b) - contador(a));
    const corpo = $(`[data-grupo="${grupo}"] .grupo-corpo`);
    const busca = corpo.querySelector('.grupo-busca');
    const termo = busca ? norm(busca.value) : '';
    const expandido = corpo.dataset.expandido === '1';
    let lista = valores.filter(v => !termo || norm(rotulos[grupo]?.[v] || v).includes(termo));
    const total = lista.length;
    if (!expandido && !termo) lista = lista.slice(0, VISIVEIS);
    corpo.querySelectorAll('.opcao,.ver-mais').forEach(n => n.remove());
    lista.forEach(v => {
      const n = contador(v); const marcado = estado[grupo].has(v);
      corpo.insertAdjacentHTML('beforeend', `<label class="opcao${n === 0 && !marcado ? ' vazia' : ''}"><input type="checkbox" value="${v}" ${marcado ? 'checked' : ''}><span>${rotulos[grupo]?.[v] || v}</span><span class="n">${n}</span></label>`);
    });
    if (total > VISIVEIS && !termo) corpo.insertAdjacentHTML('beforeend', `<button type="button" class="ver-mais">${expandido ? 'Ver menos' : `Ver mais (${total - VISIVEIS})`}</button>`);
    const sum = $(`[data-grupo="${grupo}"] summary`);
    sum.querySelector('.conta')?.remove();
    if (estado[grupo].size) sum.insertAdjacentHTML('beforeend', `<span class="conta">${estado[grupo].size}</span>`);
  }
  const unicos = (f) => [...new Set(TODOS.flatMap(f))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const facetas = () => [unicos(p => p.cats), unicos(p => p.marca ? [p.marca] : []), unicos(p => p.pos)];
  let [CATS, MARCAS, POS] = facetas();

  document.querySelectorAll('.grupo').forEach(g => {
    g.addEventListener('change', (e) => {
      if (e.target.type !== 'checkbox') return;
      const set = estado[g.dataset.grupo];
      e.target.checked ? set.add(e.target.value) : set.delete(e.target.value);
      limpaSubs();
      render();
      /* a lista foi refeita: o foco volta para a mesma opção (ou para o título do grupo, se ela saiu da lista), senão o teclado sai do painel */
      ([...g.querySelectorAll('.opcao input')].find(i => i.value === e.target.value) || g.querySelector('summary')).focus({ preventScroll: true });
    });
    g.addEventListener('click', (e) => {
      if (!e.target.classList.contains('ver-mais')) return;
      const c = g.querySelector('.grupo-corpo'); c.dataset.expandido = c.dataset.expandido === '1' ? '0' : '1'; render(); g.querySelector('.ver-mais')?.focus({ preventScroll: true });
    });
    g.querySelector('.grupo-busca')?.addEventListener('input', render);
  });

  /* desmarcou o departamento: as subcategorias dele saem junto */
  const limpaSubs = () => estado.sub.forEach(s => { if (![...estado.cat].some(c => (ARVORE[c] || []).includes(s))) estado.sub.delete(s); });
  $('#v-uni').checked = estado.uni;
  $('#v-uni').addEventListener('change', (e) => { estado.uni = e.target.checked; render(); });

  /* ---------- Preço ---------- */
  const pMin = $('#p-min'), pMax = $('#p-max');
  let tPreco;
  /* preço como se escreve aqui: vírgula separa centavos, ponto separa milhar. "10.50" também vale 10,50 */
  const valor = (t) => {
    t = t.replace(/[^\d.,]/g, '');
    if (t.includes(',')) t = t.slice(0, t.lastIndexOf(',')).replace(/\D/g, '') + '.' + t.slice(t.lastIndexOf(',') + 1);
    else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
    else t = t.replace(/\.(?=.*\.)/g, '');
    return /\d/.test(t) ? String(+t) : '';
  };
  [pMin, pMax].forEach(i => i.addEventListener('input', () => { clearTimeout(tPreco); tPreco = setTimeout(() => { estado.min = valor(pMin.value); estado.max = valor(pMax.value); render(); }, 350); }));
  document.querySelectorAll('[data-faixa]').forEach(b => b.addEventListener('click', () => {
    const [a, z] = b.dataset.faixa.split('-');
    const ativo = estado.min === a && estado.max === z;
    estado.min = ativo ? '' : a; estado.max = ativo ? '' : z; pMin.value = estado.min; pMax.value = estado.max; render();
  }));

  /* ---------- Chips aplicados ---------- */
  const X = `<span class="x">${S.ic('x', '')}</span>`;
  function aplicados() {
    const c = [];
    if (estado.q) c.push(['q', '', `Busca: “${esc(estado.q)}”`]);
    if (estado.tipo) c.push(['tipo', '', S.VEICULOS[estado.tipo].nome]);
    if (estado.mont) c.push(['mont', '', estado.mont + (estado.mod ? ' ' + estado.mod : '')]);
    if (estado.ano) c.push(['ano', '', 'Ano ' + estado.ano]);
    ['cat', 'sub', 'marca', 'disp', 'pos'].forEach(g => estado[g].forEach(v => c.push([g, v, rotulos[g]?.[v] || v])));
    if (estado.min || estado.max) c.push(['preco', '', estado.min && estado.max ? faixa().map((v) => S.brl(+v)).join(' a ') : estado.min ? `A partir de ${S.brl(+estado.min)}` : `Até ${S.brl(+estado.max)}`]);
    $('#aplicados').innerHTML = c.map(([g, v, t]) => `<button class="aplicado" type="button" data-g="${g}" data-v="${v}" aria-label="Remover filtro ${t}">${t}${X}</button>`).join('');
    $('#limpar-tudo').disabled = !c.length;
    return c.length;
  }
  function remove(g, v) {
    if (g === 'q') { estado.q = ''; $('#q').value = ''; }
    else if (g === 'tipo') { estado.tipo = ''; casc.setTipo(''); estado.mont = estado.mod = ''; }
    else if (g === 'mont') { estado.mont = estado.mod = ''; $('#v-mont').value = ''; $('#v-mont').dispatchEvent(new Event('change')); return; }
    else if (g === 'ano') { estado.ano = ''; $('#v-ano').value = ''; }
    else if (g === 'preco') { estado.min = estado.max = ''; pMin.value = pMax.value = ''; }
    else { estado[g].delete(v); limpaSubs(); }
    render();
  }
  $('#aplicados').addEventListener('click', (e) => { const b = e.target.closest('.aplicado'); if (b) remove(b.dataset.g, b.dataset.v); });
  $('#limpar-tudo').addEventListener('click', () => {
    Object.assign(estado, { tipo: '', mont: '', mod: '', ano: '', q: '', min: '', max: '', uni: true });
    $('#v-uni').checked = true;
    ['cat', 'sub', 'marca', 'disp', 'pos'].forEach(g => estado[g].clear());
    $('#q').value = ''; pMin.value = pMax.value = ''; $('#v-ano').value = ''; casc.setTipo(''); render();
  });
  $('#ordem').addEventListener('change', (e) => { estado.ordem = e.target.value; render(); });

  /* ---------- Gaveta (celular) ---------- */
  const fil = $('#filtros'), fundo = $('#gaveta-fundo');
  /* aberta, o resto da página fica inerte: Tab e leitor de tela não passam por trás. Ao fechar, o foco volta para o botão */
  const gaveta = (abrir) => {
    if (abrir === fil.classList.contains('aberto')) return;
    fil.classList.toggle('aberto', abrir); fundo.classList.toggle('aberto', abrir);
    for (let e = fil; e !== document.body; e = e.parentElement) for (const v of e.parentElement.children) if (v !== e && v !== fundo && v.tagName !== 'SCRIPT') v.inert = abrir;
    if (abrir) { fil.setAttribute('role', 'dialog'); fil.setAttribute('aria-modal', 'true'); fil.focus(); }
    else { fil.removeAttribute('role'); fil.removeAttribute('aria-modal'); $('#abrir-filtros').focus({ preventScroll: true }); }
  };
  estreito.addEventListener('change', () => gaveta(false)); /* tela larga não tem gaveta */
  $('#abrir-filtros').addEventListener('click', () => gaveta(true));
  fundo.addEventListener('click', () => gaveta(false));
  $('#ver-resultados').addEventListener('click', () => { gaveta(false); $('#resultados').scrollIntoView({ block: 'start' }); });
  document.addEventListener('keydown', (e) => e.key === 'Escape' && gaveta(false));

  /* ---------- Render ---------- */
  const peso = (p) => (estado.mont || estado.ano ? serve(p, estado.tipo) * 1e6 : 0) + (estado.q && nota(p) ? busca().ordem(p) * 1e3 : 0) + (p.est > 0 ? 1e4 : 0) + p.vendas;
  const selo = (p) => {
    /* o cadastro não diz o lado ou o com/sem que o cliente pediu */
    const falta = estado.q ? busca().confira(p) : [];
    if (falta.length) return { texto: `Confira: ${falta.map(esc).join(' e ')}` };
    if (!estado.mont && !estado.ano) return null;
    const n = serve(p, estado.tipo);
    if (n === 1) return { texto: 'Compatível' };
    if (n === 2) return { texto: 'Confira o modelo' };
    if (n === 3) return { texto: 'Confira o ano' };
    return estado.mod ? { ok: true, texto: `Serve no ${estado.mod}${estado.ano ? ' ' + estado.ano : ''}` } : null;
  };
  const PAGINA = 48;
  let mostra = PAGINA, anterior = '';
  $('#mais').addEventListener('click', () => { const i = mostra; mostra += PAGINA; render(); $('#resultados').children[i]?.querySelector('h3 a')?.focus({ preventScroll: true }); });
  const ordenar = { rel: (a, b) => peso(b) - peso(a), vendas: (a, b) => b.vendas - a.vendas, menor: (a, b) => a.preco - b.preco, maior: (a, b) => b.preco - a.preco, az: (a, b) => a.nome.localeCompare(b.nome, 'pt-BR') };
  function render() {
    const chave = JSON.stringify(estado, (k, v) => v instanceof Set ? [...v] : v);
    if (chave !== anterior) { anterior = chave; mostra = PAGINA; }
    /* universal vai sempre para o fim, em qualquer ordenação */
    const porVeiculo = estado.mont || estado.ano, uni = new Set(porVeiculo ? TODOS.filter((p) => serve(p, estado.tipo) === 1) : []);
    const res = filtra().sort((a, b) => uni.has(a) - uni.has(b) || ordenar[estado.ordem](a, b));
    const nUni = res.filter((p) => uni.has(p)).length, nCerto = res.length - nUni;
    renderTipos();
    opcoes('cat', CATS, p => p.cats);
    const subs = [...estado.cat].flatMap(c => ARVORE[c] || []);
    $('[data-grupo="sub"]').hidden = !subs.length;
    opcoes('sub', subs, p => p.subs);
    opcoes('marca', MARCAS, p => [p.marca]);
    opcoes('disp', ['estoque', 'pronta'], p => [p.est > 0 && 'estoque', p.est > 2 && 'pronta']);
    opcoes('pos', POS, p => p.pos);
    document.querySelectorAll('[data-faixa]').forEach(b => { const [a, z] = b.dataset.faixa.split('-'); b.setAttribute('aria-pressed', estado.min === a && estado.max === z); });
    const n = aplicados();
    veiculo.classList.toggle('escolhido', !!(estado.mont || estado.ano));

    const titulo = estado.tipo ? `Peças para ${S.VEICULOS[estado.tipo].nome.toLowerCase()}` : estado.q ? `Resultados para “${estado.q}”` : estado.sub.size === 1 ? [...estado.sub][0] : estado.cat.size === 1 ? [...estado.cat][0] : estado.marca.size === 1 ? `Peças ${[...estado.marca][0]}` : 'Todas as peças';
    $('#titulo').textContent = titulo + (estado.mont ? ` ${estado.mont}${estado.mod ? ' ' + estado.mod : ''}${estado.ano ? ' ' + estado.ano : ''}` : '');
    document.title = $('#titulo').textContent + ' | Sermi Auto Peças';
    $('#trilha-atual').textContent = titulo;
    const certa = estado.q && busca().corrigida;
    const faltou = estado.q && res.length ? busca().faltou : [];
    $('#corrigida').hidden = !certa && !faltou.length;
    $('#corrigida').textContent = certa ? `Você digitou “${estado.q}”. Mostrando resultados para “${certa}”. ` : '';
    if (faltou.length) $('#corrigida').textContent += `Nenhuma peça informa “${faltou.join('” e “')}”. Estas são as mais próximas: confira antes de comprar.`;
    $('#ver-resultados').textContent = `Ver ${res.length} ${res.length === 1 ? 'resultado' : 'resultados'}`;
    $('#contagem').innerHTML = nUni ? `<strong>${nCerto}</strong> ${nCerto === 1 ? 'produto' : 'produtos'} para o veículo e <strong>${nUni}</strong> ${nUni === 1 ? 'compatível' : 'compatíveis'}` : `<strong>${res.length}</strong> ${res.length === 1 ? 'produto encontrado' : 'produtos encontrados'}`;
    $('#abrir-filtros').lastChild.textContent = n ? `Filtros (${n})` : 'Filtros';

    const lista = $('#resultados');
    lista.innerHTML = res.length ? res.slice(0, mostra).map((p, i) => S.card(p, selo(p), i < 4)).join('') : `<li style="grid-column:1/-1"><div class="vazio">${S.ic('busca')}<h3>Nenhuma peça com esses filtros</h3><p>Tire um filtro ou fale com a gente: um vendedor procura a peça certa pro seu veículo.</p><div style="display:flex;gap:.5rem;flex-wrap:wrap;justify-content:center"><button class="btn btn-contorno" type="button" id="desfaz">Remover o último filtro</button><a class="btn btn-zap" href="${S.ZAP}">Pedir ajuda no WhatsApp</a></div></div></li>`;
    $('#mais').hidden = res.length <= mostra;
    $('#mais').textContent = `Mostrar mais (faltam ${(res.length - mostra).toLocaleString('pt-BR')})`;
    $('#desfaz')?.addEventListener('click', () => { const ult = [...document.querySelectorAll('.aplicado')].pop(); ult && ult.click(); });

    const u = new URLSearchParams();
    if (estado.tipo) u.set('tipo', estado.tipo); if (estado.mont) u.set('montadora', estado.mont); if (estado.mod) u.set('modelo', estado.mod); if (estado.ano) u.set('ano', estado.ano); if (estado.q) u.set('q', estado.q); if (!estado.uni) u.set('compativeis', '0'); ['cat', 'sub', 'marca'].forEach(g => estado[g].forEach(v => u.append(g, v)));
    history.replaceState(null, '', u.toString() ? '?' + u : location.pathname);
  }
  const centra = () => { const b = tiposEl.querySelector('[aria-pressed="true"]'); if (b) tiposEl.scrollLeft = b.offsetLeft - tiposEl.offsetLeft - (tiposEl.clientWidth - b.offsetWidth) / 2; };
  /* a descrição só é baixada quando há busca, e só as partes com as palavras buscadas (assets/busca/); se falhar, a busca segue pelo nome, código e veículo */
  if (!estado.q) {
    render(); centra();
    /* o resto do catálogo chega depois: só a contagem dos outros departamentos muda */
    if (parcial) S.carrega().then(() => { TODOS = S.catalogo(); [CATS, MARCAS, POS] = facetas(); render(); }).catch(() => {});
    return;
  }
  $('#contagem').textContent = 'Buscando...';
  const versao = (($('script[src*="sermi.js"]') || {}).src || '').replace(/^[^?]*/, '');
  window.SermiBusca.indice('assets/busca/', versao)
    .then(async (ind) => { const r = window.SermiBusca(TODOS, (window.SERMI_CATALOGO || {}).modelos || [], ind)(estado.q); await ind.carrega(r.precisa); achador = r; })
    .catch(() => { achador = null; })
    .then(() => { render(); centra(); });
});
