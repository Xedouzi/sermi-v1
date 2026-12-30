/* Busca por texto da listagem. Entende abreviação do cadastro (Diant = dianteiro), hífen e palavra junta ou separada
   (para-brisa, hb 20, mb1620), apelido (gol bola), ano junto do carro (gol 2012) e erro de escrita (amortesedor).
   Uso: const b = SermiBusca(produtos, modelos, descricoes)(texto); b.nota(p) = 0 não achou, 1 só na descrição, 2 no nome, código,
   categoria ou veículo; b.ordem(p) = quanto maior, mais certo; b.corrigida = texto com a escrita corrigida, ou '';
   b.faltou = detalhes que nenhuma peça tem (a lista mostra as mais próximas); b.confira(p) = o que o cadastro da peça não informa.
   Testes: shoppub/scripts/conferir_busca.js (roda também na rotina diária). */
window.SermiBusca = function (TODOS, MODELOS, DESC) {
  const norm = (t) => (t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’`´]/g, "'");
  /* mesma grafia dos dois lados: d'água, para-brisa, 5W-30 */
  const grafia = (t) => norm(t).replace(/\bd ?' ?agua\b|\bd agua\b|\bdagua\b/g, 'agua').replace(/\bpara[- ]?(brisa|choque|lama|barro)(s?)\b/g, 'para$1$2')
    .replace(/\b(\d{1,2}) ?w[ -]?(\d\d)\b/g, '$1w$2').replace(/\bwd[ -]40\b/g, 'wd40');
  /* medida com uma escrita só: "20 litros", "20 Lts" e "BD20L" = 20l; 24" = 24pol; "45 x 62 x 10" = 45x62x10. "1938 L" é caminhão, não litro */
  const igual = (t) => grafia(t).replace(/\bbd ?(\d{1,2}) ?l?\b/g, 'balde $1l').replace(/(\d) ?x ?(?=\d)/g, '$1x')
    .replace(/(?<![\d/.,-])([13579])\/(2|4|8|16)(?![\d/])/g, (m, a, b) => +a < +b ? `${a}x${b}pol` : m)
    .replace(/(?<![\d.,])(\d{1,3}(?:[.,]\d)?) ?(?:litros?|lts?)\b/g, '$1l').replace(/(?<![\d.,/a-z])(\d{1,2}(?:[.,]\d)?) l\b(?![./])/g, '$1l')
    .replace(/\b(\d{1,4}) (ml|mm|kg|ah)\b/g, '$1$2').replace(/\b(\d{1,3}) ?amperes?\b/g, '$1ah').replace(/\b(12|24) ?(?:volts?|v)\b/g, '$1v').replace(/\b(8|16|20) ?(?:valvulas|v)\b/g, '$1v')
    .replace(/\b(\d{1,2}) ?(?:"|''|pol(?:egadas?)?\b)/g, '$1pol ');
  const junto = (t) => t.replace(/[^a-z0-9]/g, '');

  /* ---------- Palavras ---------- */
  /* __proto__: null = tabela sem chave herdada: sem isso, buscar "constructor" ou "toString" achava função no lugar de palavra */
  const ABREV = { __proto__: null, diant: 'dianteiro', dt: 'dianteiro', tras: 'traseiro', esq: 'esquerdo', dir: 'direito', sup: 'superior', inf: 'inferior', comb: 'combustivel', embr: 'embreagem', embreag: 'embreagem', amort: 'amortecedor',
    reserv: 'reservatorio', temp: 'temperatura', inj: 'injecao', rol: 'rolamento', valv: 'valvula', distr: 'distribuicao', transm: 'transmissao', hid: 'hidraulico', hidr: 'hidraulico', ext: 'externo', int: 'interno',
    estab: 'estabilizador', estabil: 'estabilizador', escap: 'escapamento', rad: 'radiador', sist: 'sistema', conj: 'conjunto', limp: 'limpador', lub: 'lubrificante', cil: 'cilindro', susp: 'suspensao', interr: 'interruptor', autom: 'automatico', eletr: 'eletrico', band: 'bandeja' };
  const PARADAS = new Set(('a o as os e em no na nos nas de do da dos das d para pra pro p com c um uma uns umas meu minha meus minhas que carro carros veiculo automotivo peca pecas negocio coisa lado quero preciso comprar preco barato original completo completa' +
    /* frase falada: "oq tem pro meu gol", "qual oleo serve no celta" */
    ' oq q qual quais tem ter tens serve servem vai vale cabe encaixa voce voces vc vcs eu mim me ai la aqui ola oi bom boa dia tarde noite por favor pf pfv obrigado kd cade onde acho achar encontro procuro procurando gostaria queria vende vendem vendo tambem algum alguma alguem sobre quanto custa valor').split(' '));
  const raiz = (w) => {
    if (/\d/.test(w) || w.length < 4) return w;
    w = w.replace(/oes$/, 'ao').replace(/ais$/, 'al').replace(/ois$/, 'ol').replace(/ns?$/, 'm').replace(/(r|z)es$/, '$1').replace(/s$/, '');
    return w.length > 4 ? w.replace(/[aoe]$/, '') : w;
  };
  /* outras palavras para a mesma peça: quem digita a da esquerda também recebe a da direita */
  const TAMBEM = { __proto__: null, gasolina: ['combustivel'], cheirinho: ['aromatizante'], cheiro: ['aromatizante'], perfume: ['aromatizante'], odorizador: ['aromatizante'], parabarro: ['paralama'], paralama: ['parabarro'], limpador: ['palheta'], cabine: ['condicionado'],
    anticongelante: ['aditivo'], wd40: ['desengripante'], farolete: ['farol'], descarga: ['escapamento'], surdina: ['silencioso', 'abafador'], ventoinha: ['eletroventilador'], disjuntor: ['rele'] };
  const FRASES = [
    [/\b(motor (de )?)?arranque\b/g, 'motor partida'], [/^(?:palhetas?|limpador(?:es)?|borrach\w*)(?: (?:do|de|da|para|pro))?(?: limpador(?:es)?)?(?: (?:do|de|da|para|pro))? parabrisas?\b/, 'palheta'],
    [/^(?:palhetas?|borrach\w*)(?: (?:do|de|da|para|pro))? limpador(?:es)?\b/, 'palheta'], [/\bluz(?:es)? (?:de |do )?freio\b/g, 'lanterna traseira'], [/^agua (?:de |do |pro |para |para o )?radiador\b/, 'aditivo radiador'],
    [/\bfiltro (?:de |do )?ar condicionado\b/g, 'filtro cabine'], [/\b(gol|uno|fusca|kombi|celta|palio)(?:zinho|zinha)\b/g, '$1'], [/\bfusquinha\b/g, 'fusca'], [/\beco esporte?\b/g, 'ecosport'], [/\bpretinho\b/g, 'limpa pneu'],
    [/\barla ?32\b/g, 'arla'] /* ARLA 32 é o único Arla: o 32 não filtra */
  ];
  const TIPOS = { __proto__: null, caminhao: 'caminhao', caminhoes: 'caminhao', truck: 'caminhao', moto: 'moto', motos: 'moto', motocicleta: 'moto', onibus: 'onibus', van: 'van', vans: 'van', picape: 'picape', picapes: 'picape', caminhonete: 'picape', carreta: 'carreta', carretas: 'carreta' };
  const PALAVRA_TIPO = { __proto__: null, caminhao: /\b(caminh\w+|cam|truck)\b/, moto: /\bmotos?\b/, onibus: /\bonibus\b/, van: /\bvans?\b/, picape: /\b(picapes?|caminhonetes?|pick-?up)\b/, carreta: /\bcarretas?\b/ };

  /* ---------- Detalhes que mudam a peça ---------- */
  /* lado, eixo e com/sem são lidos do nome. O nome dizendo o contrário tira a peça; o nome não dizendo nada, ela aparece depois, com aviso */
  const LADO = { __proto__: null, direito: 'dir', direita: 'dir', dir: 'dir', passageiro: 'dir', carona: 'dir', esquerdo: 'esq', esquerda: 'esq', esq: 'esq', motorista: 'esq' };
  const ITEM = (w) => /^(ar( cond\w*)?|acd|adc|ac)$/.test(w) ? 'ar' : /^(dh|direcao hidraulica)$/.test(w) ? 'dh' : raiz(w);
  const COMSEM = /(?:\b(s|c)\/ ?|\b(sem|com) )(ar cond\w*|direcao hidraulica|[a-z]{2,})\b/g;
  const detalhes = (nome) => {
    const t = igual(nome).replace(/\brosca (dir|esq)\w*/g, 'rosca').replace(/\bdir\.? ?(hid|elet|mec)\w*/g, 'direcao'), d = { dir: /\b(dir|direit[oa]s?)\b|\bd\/e\b|\be\/d\b/.test(t), esq: /\b(esq|esquerd[oa]s?)\b|\bd\/e\b|\be\/d\b/.test(t),
      diant: /\b(diant|dianteir[oa]s?|dt)\b|\bd\/t\b/.test(t), tras: /\b(tras|traseir[oa]s?)\b|\bd\/t\b/.test(t), com: new Set(), sem: new Set(), med: {} };
    for (const m of t.matchAll(COMSEM)) d[(m[1] || m[2])[0] === 's' ? 'sem' : 'com'].add(ITEM(m[3]));
    for (const m of t.matchAll(/(\d\.\d )?(?<![\d.,a-z])(\d+(?:[.,]\d+)?)(l|ml|v)\b/g)) { const g = m[3] === 'v' ? (/^(12|24)$/.test(m[2]) && !m[1] ? 'volt' : 'valv') : 'vol'; (d.med[g] = d.med[g] || new Set()).add(m[2] + m[3]); }
    return d;
  };

  /* ---------- Carros ---------- */
  const APELIDO = { __proto__: null, vw: 'volkswagen', volks: 'volkswagen', gm: 'chevrolet', mb: 'mercedes', mbb: 'mercedes', mercedez: 'mercedes', pejo: 'peugeot', pejot: 'peugeot' };
  const CARROS = new Set(MODELOS.flatMap(([mt, md]) => norm(`${mt} ${md}`).match(/[a-z]{2,}/g) || []));
  /* modelo escrito junto: F-1000 = f1000, HR-V = hrv, 8.150 = 8150 */
  const SIGLAS = new Set(MODELOS.map(([, md]) => norm(md)).filter((md) => md && !md.includes(' ') && (/\d/.test(md) || /[-!]/.test(md))).map(junto));
  ['crossfox', 'spacefox', 'ecosport', 'trailblazer'].forEach((x) => SIGLAS.add(x));
  /* geração do Gol: só os anos que são dela com certeza, para não misturar com a vizinha */
  const GERACAO = { __proto__: null, quadrado: [1981, 1993], quadrada: [1981, 1993], bola: [1996, 1998], bolinha: [1996, 1998], g2: [1996, 1998], g3: [2000, 2004], g4: [2006, 2007], g5: [2009, 2011], g6: [2013, 2015], g7: [2017, 2017] };
  const noAno = (v, a) => { for (let i = 0; i < v.anos.length; i += 2) if (a >= v.anos[i] && (!v.anos[i + 1] || a <= v.anos[i + 1])) return true; return false; };

  /* ---------- Índice ---------- */
  const fatia = (t) => igual(t).match(/\d+(?:[.,]\d+)+|[a-z0-9]+/g) || [];
  const doTexto = (t) => {
    const l = fatia(t), s = new Set(l);
    l.forEach((w) => { if (ABREV[w]) s.add(ABREV[w]); if (/^\d+pol$/.test(w)) s.add(w.slice(0, -3)); });
    if (/\bd\/t\b/.test(igual(t))) s.add('dianteiro').add('traseiro');
    igual(t).split(/[\s/(),+]+/).forEach((w) => { const j = junto(w); if (/[-.!]/.test(w) && SIGLAS.has(j)) s.add(j); });
    (igual(t).match(/\b[a-z]{1,2} \d{2,4}\b/g) || []).forEach((w) => SIGLAS.has(junto(w)) && s.add(junto(w)));
    return s;
  };
  const vocabN = new Map(), soma = (m, w) => m.set(w, (m.get(w) || 0) + 1);
  /* Descrição: o arquivo inteiro (SERMI_BUSCA) ou o índice em partes (SermiBusca.indice), que baixa só as palavras da busca.
     D.vocab = palavra -> em quantos produtos aparece; D.tem(id, palavra) = a descrição do produto tem a palavra */
  const D = DESC && DESC.vocab ? DESC : (() => {
    const vocab = new Map(), sets = new Map();
    TODOS.forEach((p) => { const s = new Set((DESC[p.id] || '').split(' ')); sets.set(p.id, s); s.forEach((w) => w && soma(vocab, w)); });
    return { vocab, tem: (id, w) => sets.get(id).has(w) };
  })();
  const vocabD = D.vocab, temD = D.tem;
  const ficha = new Map(TODOS.map((p) => {
    const carros = new Set(p.veic.map((v) => junto(norm(v.mod))));
    const f = {
      nome: doTexto(p.nome), comeco: new Set(fatia(p.nome).slice(0, 3).flatMap((w) => [w, ABREV[w] || w])), carros,
      resto: doTexto(`${p.marca} ${p.cats.join(' ')} ${p.subs.join(' ')} ${p.veic.map((v) => v.mont + ' ' + v.mod).join(' ')}`),
      det: detalhes(p.nome), texto: norm(`${p.nome} ${p.marca} ${p.sku} ${p.cats.join(' ')} ${p.subs.join(' ')} ${p.veic.map((v) => v.mont + ' ' + v.mod).join(' ')}`) + ' ' + igual(p.nome), colado: junto(norm(p.nome))
    };
    new Set([...f.nome, ...f.resto]).forEach((w) => soma(vocabN, w));
    return [p, f];
  }));
  const comSem = new Set([...ficha.values()].flatMap((f) => [...f.det.com, ...f.det.sem]));
  /* palavras do cadastro parecidas com a digitada: a mesma, a mesma raiz ou que começam com ela. Índice pronto para não varrer tudo a cada palavra */
  let porRaiz, ordenadas;
  const acha = (w) => {
    if (!porRaiz) {
      porRaiz = new Map(); ordenadas = [...new Set([...vocabN.keys(), ...vocabD.keys()])].sort();
      ordenadas.forEach((v) => { const r = raiz(v); porRaiz.has(r) ? porRaiz.get(r).push(v) : porRaiz.set(r, [v]); });
    }
    const s = new Set(porRaiz.get(raiz(w)) || []);
    if (vocabN.has(w) || vocabD.has(w)) s.add(w);
    if (w.length > 2) { let a = 0, z = ordenadas.length; while (a < z) { const m = (a + z) >> 1; ordenadas[m] < w ? a = m + 1 : z = m; } for (; a < ordenadas.length && ordenadas[a].startsWith(w); a++) s.add(ordenadas[a]); }
    return s;
  };

  /* ---------- Erro de escrita ---------- */
  const som = (w) => w.replace(/ph/g, 'f').replace(/y/g, 'i').replace(/w/g, 'v').replace(/ch|sh/g, 'x').replace(/s?c(?=[ei])/g, 's').replace(/z/g, 's').replace(/qu(?=[ei])/g, 'k').replace(/[cq]/g, 'k').replace(/g(?=[ei])/g, 'j')
    .replace(/h/g, '').replace(/^es(?=[ptkv])/, 's').replace(/n(?=[bp])/g, 'm').replace(/m$/, 'n').replace(/l(?=[bcdfgjkmnpqrstvx]|$)/g, 'u').replace(/(.)\1+/g, '$1');
  const passos = (a, b, max) => {
    if (Math.abs(a.length - b.length) > max) return 9;
    let x, y = [...Array(b.length + 1).keys()], z;
    for (let i = 1; i <= a.length; i++) {
      z = x; x = y; y = [i];
      for (let j = 1; j <= b.length; j++) {
        y[j] = Math.min(x[j] + 1, y[j - 1] + 1, x[j - 1] + (a[i - 1] !== b[j - 1]));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) y[j] = Math.min(y[j], z[j - 2] + 1);
      }
    }
    return y[b.length];
  };
  let alvos;
  const corrige = (w, soSom) => {
    if (!/^[a-z]{4,}$/.test(w)) return '';
    if (!alvos) {
      const peso = new Map();
      vocabD.forEach((n, v) => n > 4 && peso.set(v, n / 1e4)); vocabN.forEach((n, v) => n > 1 && peso.set(v, n + 1));
      [...Object.keys(TAMBEM), ...Object.keys(TIPOS), ...Object.keys(GERACAO), 'arranque'].forEach((v) => peso.set(v, 2)); CARROS.forEach((v) => peso.set(v, (peso.get(v) || 0) + 50));
      alvos = [...peso].filter(([v]) => /^[a-z]{3,}$/.test(v) && !ABREV[v]).map(([v, n]) => [v, som(v), n]);
    }
    const s = som(w), max = soSom || s.length < 4 ? 0 : s.length < 8 ? 1 : 2;
    let m = ['', max + 1, 0];
    for (const [v, t, n] of alvos) {
      if ((soSom && !CARROS.has(v)) || (t[0] !== s[0] && v[0] !== w[0]) || (t !== s && v.length < 4)) continue;
      const d = t === s ? 0 : passos(s, t, max);
      if (d < m[1] || (d === m[1] && d <= max && n > m[2])) m = [v, d, n];
    }
    return m[1] <= max ? m[0] : '';
  };

  const gemea = (w) => { corrige('xxxx'); const s = som(w), m = alvos.filter(([, t]) => t === s).sort((a, b) => b[2] - a[2])[0]; return m ? m[0] : ''; };

  /* ---------- Leitura do que foi digitado ---------- */
  let soNome = false; /* conferindo a correção: só nome, código e veículo (a descrição pode não ter sido baixada ainda) */
  const tem = (id, w) => !soNome && temD(id, w);
  const le = (digitado, semCorrigir) => {
    let t = igual(digitado).replace(/\s+/g, ' ').trim(), mudou = false;
    const separa = (s) => s.split(/[\s,;/+()"]+/).map((w) => w.replace(/^[^a-z0-9]+|[^a-z0-9!]+$/g, '')).filter(Boolean);
    /* conserta a escrita antes de procurar frases e apelidos */
    const conserta = separa(t).map((w) => {
      if (/[^a-z]/.test(w) || PARADAS.has(w) || CARROS.has(w) || APELIDO[w] || SIGLAS.has(w) || TIPOS[w] || TAMBEM[w] || GERACAO[w] || w === 'arranque' || w === 'pretinho' || /^(gol|uno|fusca|kombi|celta|palio)zinh[oa]$|^fusquinha$|^borrach/.test(w)) return w;
      if (semCorrigir) return w;
      const c = corrige(w, acha(w).size > 0 && (vocabN.get(w) || 0) < 3);
      if (!c || c === w || (acha(w).size && !CARROS.has(c))) return w;
      mudou = true; return c;
    });
    if (mudou) t = igual(conserta.join(' '));
    const corrigida = mudou ? t : '';
    FRASES.forEach(([de, por]) => { t = t.replace(de, por); });
    const extras = [];
    t = t.replace(/\blado (?:do |da |de )?/g, '').replace(COMSEM, (m, a, b, w) => {
      const sem = (a || b)[0] === 's', it = ITEM(w);
      if (w === 'fim' || !comSem.has(it)) return m;
      const some = sem || it === 'ar' || it === 'dh';
      extras.push({ item: it, sem, solto: !some, cru: `${sem ? 'sem' : 'com'} ${w}` });
      return some ? ' ' : m;
    });
    const l = separa(t), termos = [];
    for (let i = 0; i < l.length; i++) {
      const med = l[i].match(/^(\d+(?:[.,]\d+)?)(l|ml|v|mm|ah|kg|pol)$/);
      if (med && !SIGLAS.has(l[i])) { termos.push({ med: l[i], num: med[1], un: med[2], cru: l[i] }); continue; }
      if (LADO[l[i]] && l.length > 1 && l[i - 1] !== 'rosca') { termos.push({ lado: LADO[l[i]], cru: l[i] }); continue; }
      const w = l[i], j = junto(w), dois = l[i + 1] ? j + junto(l[i + 1]) : '';
      const mont = j.match(/^(mbb?|vw|volks|scania|volvo|ford|cargo|iveco)(\d{2,5})$/);
      if (mont) { l.splice(i, 1, mont[1], mont[2]); i--; continue; }
      const cola = w.match(/^([a-z]{3,})(\d{1,4})$/); /* só palavra simples: código com ponto ou traço fica inteiro */
      if (cola && !SIGLAS.has(j) && !vocabN.has(j) && !vocabD.has(j) && !/^(fh|fm|fmx|vm)$/.test(cola[1])) { l.splice(i, 1, cola[1], cola[2]); i--; continue; }
      if (dois && SIGLAS.has(dois) && (/^[a-z]+\d+$/.test(dois) || /^[a-z]+$/.test(dois) || (/^\d{1,2}$/.test(j) && /^\d{3}$/.test(l[i + 1])))) { termos.push({ sigla: dois }); i++; continue; }
      const volvo = (j + (/^\d{3}$/.test(l[i + 1] || '') ? l[i + 1] : '')).match(/^(fh|fm|fmx|vm)(\d{3})$/);
      if (volvo) { if (j === volvo[1]) i++; termos.push({ carro: volvo[1] }); continue; }
      const scania = j.match(/^[prtglk](\d{2,3})$/);
      if (SIGLAS.has(j)) termos.push({ sigla: j });
      else if (/^hb20[sx]$/.test(j)) termos.push({ sigla: 'hb20' });
      else if (scania && SIGLAS.has(scania[1])) termos.push({ sigla: scania[1] });
      else if (GERACAO[j] && l.some((x) => /^(gol|parati|saveiro|voyage)$/.test(x))) termos.push({ anos: GERACAO[j] });
      else if (CARROS.has(APELIDO[j] || j)) termos.push({ carro: APELIDO[j] || j, dito: j });
      else if (TIPOS[j]) termos.push({ tipo: TIPOS[j] });
      else if (!PARADAS.has(j)) termos.push({ w: /^\d+([.,]\d+)+$/.test(w) ? w : j, cru: w });
    }
    if (termos.length) termos.push(...extras);
    if (!termos.length) l.forEach((w) => w.length > 2 && termos.push({ w, cru: w }));
    const inteira = (x) => new RegExp(`(?<![a-z])${x}(?![a-z])`);
    const carros = termos.filter((x) => x.carro || x.sigla);
    termos.forEach((x) => {
      if (x.carro) x.rx = [...new Set([x.carro, x.dito || x.carro])].map(inteira);
      const ano = /^(19[5-9]\d|20[0-2]\d)$/.test(x.w || x.sigla || '') ? +(x.w || x.sigla) : /^[5-9]\d$/.test(x.w || '') ? 1900 + +x.w : 0;
      if (ano && carros.some((c) => c !== x)) { x.anos = [ano, ano]; x.sigla = ''; }
      if (x.w && /^(dianteir|traseir)[oa]s?$/.test(x.w)) x.eixo = x.w[0] === 'd' ? ['diant', 'tras'] : ['tras', 'diant'];
      if (x.w && !x.anos) { x.vale = new Set(); [x.w, ...(TAMBEM[x.w] || []), ...(/^[a-z]{5,}$/.test(x.w) && !vocabN.has(x.w) ? [gemea(x.w)] : [])].filter(Boolean).forEach((w) => acha(w).forEach((v) => x.vale.add(v))); }
    });
    /* palavras da descrição que esta busca consulta: com o índice em partes, só elas são baixadas */
    const precisa = new Set();
    termos.forEach((x) => {
      if (x.vale) x.valeD = [...x.vale].filter((w) => vocabD.has(w));
      if (x.rx) x.rxD = [...vocabD.keys()].filter((w) => x.rx.some((r) => r.test(w)));
      x.partes = (x.cru || '').match(/[a-z0-9]+/g) || [];
      if (x.med) x.unD = { l: ['l', 'lt', 'lts', 'litro', 'litros'], v: ['v', 'volts', 'valvulas'], pol: ['pol', 'polegadas'], ah: ['ah', 'amperes'] }[x.un] || [x.un];
      [x.w, x.med, x.num, ...(x.unD || []), x.sigla, ...(x.valeD || []), ...(x.rxD || []), ...x.partes].forEach((w) => w && vocabD.has(w) && precisa.add(w));
    });
    const dono = termos.filter((x) => x.carro || x.sigla);
    const ehEle = (v, x) => x.sigla ? junto(norm(v.mod)) === x.sigla : x.rx.some((r) => r.test(norm(`${v.mont} ${v.mod}`)));

    /* -1 = o nome diz o contrário; 3 = no nome; 2 = no veículo, categoria, marca ou código; 1 = na descrição; 0 = não achou */
    const acerta = (p, x) => {
      const f = ficha.get(p), d = f.det;
      if (x.lado) return d[x.lado] ? 3 : d.dir || d.esq ? -1 : 1;
      if (x.item) return (x.sem ? d.sem : d.com).has(x.item) ? 3 : (x.sem ? d.com : d.sem).has(x.item) ? -1 : x.solto ? 3 : 1;
      if (x.med) {
        if (f.nome.has(x.med)) return 3;
        const g = x.un === 'v' ? (/^(12|24)$/.test(x.num) ? 'volt' : 'valv') : /^(l|ml)$/.test(x.un) ? 'vol' : '';
        if (g && d.med[g]) return -1;
        return tem(p.id, x.med) || (x.un !== 'mm' && tem(p.id, x.num) && x.unD.some((u) => tem(p.id, u))) ? 1 : 0;
      }
      if (x.eixo && !d[x.eixo[0]] && d[x.eixo[1]]) return -1;
      if (x.anos) {
        const v = p.veic.filter((y) => dono.every((c) => ehEle(y, c)));
        if (v.length) { const a = []; for (let y = x.anos[0]; y <= x.anos[1]; y++) a.push(y); return v.some((y) => a.some((z) => noAno(y, z))) ? 3 : v.some((y) => !y.anos.length) ? 2 : 0; }
        return x.w && [...f.nome].some((w) => w === x.w) ? 2 : tem(p.id, x.w) ? 1 : 0;
      }
      if (x.sigla) return f.nome.has(x.sigla) ? 3 : f.carros.has(x.sigla) || (/^\d+$/.test(x.sigla) && (x.sigla.length > 3 ? f.texto.includes(x.sigla) : new RegExp(`(?<!\\d)${x.sigla}(?!\\d)`).test(f.texto))) ? 2 : tem(p.id, x.sigla) ? 1 : 0;
      if (x.carro) return x.rx.some((r) => r.test(igual(p.nome))) && p.veic.some((v) => ehEle(v, x)) ? 3 : /* "polo negativo" não é o Polo */ x.rx.some((r) => r.test(f.texto)) ? 2 : x.rxD.some((w) => tem(p.id, w)) ? 1 : 0;
      if (x.tipo) return PALAVRA_TIPO[x.tipo].test(norm(p.nome)) ? 3 : PALAVRA_TIPO[x.tipo].test(f.texto) || p.tipos.includes(x.tipo) || (dono.length && x.tipo !== 'moto') ? 2 : 0; /* com o carro escrito, "caminhão" não esconde nada */
      for (const w of f.nome) if (x.vale.has(w)) return 3;
      if (/\d/.test(x.w) ? f.texto.includes(x.cru) || (x.w.length > 3 && f.colado.includes(x.w)) : x.w.length > 3 && f.texto.includes(x.w)) return 2;
      for (const w of f.resto) if (x.vale.has(w)) return 2;
      for (const w of x.valeD) if (tem(p.id, w)) return 1;
      /* código com ponto ou traço: na descrição as partes ficam separadas */
      const partes = x.partes;
      return partes.length > 1 && partes.every((w) => tem(p.id, w) || f.nome.has(w)) ? 1 : 0;
    };
    const guarda = new Map(), primeiro = termos.find((x) => x.vale && !x.eixo && !/\d/.test(x.w));
    /* nenhuma peça tem tudo: solta só a medida, o número ou a palavra que o cadastro não tem (nunca a peça, a posição, o carro ou o ano) e diz qual foi, em r.faltou.
       Só roda na primeira nota(), porque antes disso as descrições podem não ter sido baixadas */
    let soltos = new Set(), visto = false; const contas = new Map(), conta = (p) => contas.get(p) || contas.set(p, termos.map((x) => acerta(p, x))).get(p);
    /* o produto é a própria peça (bateria), e não algo dela (terminal de bateria) */
    const ehEla = (p) => { const w = fatia(p.nome).find((x) => !/^(kit|jogo|jg|par|mini|conj|conjunto|novo|\d+)$/.test(x)) || ''; return primeiro.vale.has(w) || primeiro.vale.has(ABREV[w]); };
    const ehPeca = (p) => { const f = ficha.get(p); for (const w of f.comeco) if (primeiro.vale.has(w)) return true; return false; };
    const passa = (n, solta) => n.every((v, i) => v > 0 || (v === 0 && solta.has(termos[i])));
    const prepara = () => {
      visto = true;
      const N = TODOS.map((p) => [p, conta(p)]);
      if (!primeiro || termos.length < 2 || N.some(([, n]) => n.length && passa(n, soltos))) return;
      const perto = N.filter(([p]) => ehEla(p)), pode = termos.filter((x) => x !== primeiro && (x.med || (x.w && !x.anos && !x.eixo && (/\d/.test(x.w) || !x.vale.size))));
      const peso = (x) => (x.vale && !x.vale.size ? 1 : 2);
      pode.sort((x, y) => peso(x) - peso(y));
      const grupos = [...pode.map((x) => [x]), ...pode.flatMap((x, i) => pode.slice(i + 1).map((y) => [x, y])), pode];
      for (const g of grupos) { const c = new Set(g); if (perto.some(([, n]) => passa(n, c))) { soltos = c; return; } }
    };
    const calcula = (p) => {
      if (!visto) prepara();
      if (!guarda.has(p)) {
        const n = conta(p), ok = n.length && passa(n, soltos) && (!soltos.size || ehEla(p)) && !(primeiro && termos.some((x, i) => x.lado && n[i] === 1) && !ehEla(p)), menor = !ok ? 0 : soltos.size ? 1 : Math.min(...n);
        let o = 0;
        if (menor) { o = Math.min(2, menor) * 100 + 20 * n.reduce((a, b) => a + b, 0) / (n.length || 1); if (primeiro && ehPeca(p)) o += 20; }
        guarda.set(p, [Math.min(2, menor), o]);
      }
      return guarda.get(p);
    };
    /* o que o cadastro não diz sobre a peça, para o cartão avisar: "esquerdo", "sem ar" */
    const confira = (p) => termos.filter((x) => (x.lado || (x.item && !x.solto)) && acerta(p, x) === 1).map((x) => x.cru);
    /* correção que não acha nenhuma peça (pinça -> pisca de freio): fica o que o cliente escreveu */
    if (corrigida) { soNome = true; const serve = TODOS.some((p) => termos.every((x) => x.lado || x.item || x.med || /\d/.test(x.w || '') ? acerta(p, x) >= 0 : acerta(p, x) >= 2)); soNome = false; if (!serve) return le(digitado, true); }
    return { nota: (p) => calcula(p)[0], ordem: (p) => calcula(p)[1], corrigida, confira, get faltou() { if (!visto) prepara(); return termos.filter((x) => soltos.has(x)).map((x) => x.cru); }, termos, precisa: [...precisa] };
  };
  return (digitado) => le(digitado);
};

/* Índice da descrição em partes (assets/busca/, gerado por shoppub/scripts/gerar_indice_busca.js): vocab.json tem todas as palavras,
   e cada arquivo de p/ guarda as palavras que começam com as mesmas 2 letras e os produtos de cada uma. Só se baixa o que a busca consulta.
   Uso: const ind = await SermiBusca.indice('assets/busca/', '?v=...'); const r = SermiBusca(produtos, modelos, ind)(texto); await ind.carrega(r.precisa); */
window.SermiBusca.indice = async (pasta, v = '') => {
  const pega = (f) => fetch(pasta + f + v).then((r) => { if (!r.ok) throw new Error(pasta + f); return r.json(); });
  const k = await pega('vocab.json'), vocab = new Map(), lista = new Map(), baixado = new Map();
  k.w.split(' ').forEach((w, i) => vocab.set(w, k.n[i] || 1));
  const arquivo = (w) => w.slice(0, k.letras).replace(/[^a-z0-9]/g, '_');
  return {
    vocab,
    tem: (id, w) => { const s = lista.get(w); return !!s && s.has(id); },
    /* parte que não baixar: a busca segue pelo nome, código e veículo, como antes */
    carrega: (palavras) => Promise.all([...new Set(palavras.map(arquivo))].map((a) => baixado.get(a) || baixado.set(a, pega(`p/${a}.json`)
      .then((o) => Object.entries(o).forEach(([w, ids]) => { let id = 0; lista.set(w, new Set(ids.map((d) => (id += d)))); }))
      .catch(() => baixado.delete(a))).get(a)))
  };
};
