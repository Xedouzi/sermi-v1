/* Busca por texto da listagem. Entende abreviação do cadastro (Diant = dianteiro), hífen e palavra junta ou separada
   (para-brisa, hb 20, mb1620), apelido (gol bola), ano junto do carro (gol 2012) e erro de escrita (amortesedor).
   Uso: const b = SermiBusca(produtos, modelos, descricoes)(texto); b.nota(p) = 0 não achou, 1 só na descrição, 2 no nome, código,
   categoria ou veículo; b.ordem(p) = quanto maior, mais certo; b.corrigida = texto com a escrita corrigida, ou ''.
   Testes: shoppub/scripts/conferir_busca.js (roda também na rotina diária). */
window.SermiBusca = function (TODOS, MODELOS, DESC) {
  const norm = (t) => (t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’`´]/g, "'");
  /* mesma grafia dos dois lados: d'água, para-brisa, 5W-30 */
  const igual = (t) => norm(t).replace(/\bd ?' ?agua\b|\bd agua\b|\bdagua\b/g, 'agua').replace(/\bpara[- ]?(brisa|choque|lama|barro)(s?)\b/g, 'para$1$2')
    .replace(/\b(\d{1,2}) ?w[ -]?(\d\d)\b/g, '$1w$2').replace(/\bwd[ -]40\b/g, 'wd40');
  const junto = (t) => t.replace(/[^a-z0-9]/g, '');

  /* ---------- Palavras ---------- */
  const ABREV = { diant: 'dianteiro', dt: 'dianteiro', tras: 'traseiro', esq: 'esquerdo', dir: 'direito', sup: 'superior', inf: 'inferior', comb: 'combustivel', embr: 'embreagem', embreag: 'embreagem', amort: 'amortecedor',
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
  const TAMBEM = { gasolina: ['combustivel'], cheirinho: ['aromatizante'], cheiro: ['aromatizante'], perfume: ['aromatizante'], odorizador: ['aromatizante'], parabarro: ['paralama'], paralama: ['parabarro'], limpador: ['palheta'], cabine: ['condicionado'],
    anticongelante: ['aditivo'], wd40: ['desengripante'], farolete: ['farol'], descarga: ['escapamento'], surdina: ['silencioso', 'abafador'], ventoinha: ['eletroventilador'], disjuntor: ['rele'] };
  const FRASES = [
    [/\b(motor (de )?)?arranque\b/g, 'motor partida'], [/^(?:palhetas?|limpador(?:es)?|borrach\w*)(?: (?:do|de|da|para|pro))?(?: limpador(?:es)?)?(?: (?:do|de|da|para|pro))? parabrisas?\b/, 'palheta'],
    [/^(?:palhetas?|borrach\w*)(?: (?:do|de|da|para|pro))? limpador(?:es)?\b/, 'palheta'], [/\bluz(?:es)? (?:de |do )?freio\b/g, 'lanterna traseira'], [/^agua (?:de |do |pro |para |para o )?radiador\b/, 'aditivo radiador'],
    [/\bfiltro (?:de |do )?ar condicionado\b/g, 'filtro cabine'], [/\b(gol|uno|fusca|kombi|celta|palio)(?:zinho|zinha)\b/g, '$1'], [/\bfusquinha\b/g, 'fusca'], [/\beco esporte?\b/g, 'ecosport'], [/\bpretinho\b/g, 'limpa pneu'],
    [/\barla ?32\b/g, 'arla'] /* ARLA 32 é o único Arla: o 32 não filtra */
  ];
  const TIPOS = { caminhao: 'caminhao', caminhoes: 'caminhao', truck: 'caminhao', moto: 'moto', motos: 'moto', motocicleta: 'moto', onibus: 'onibus', van: 'van', vans: 'van', picape: 'picape', picapes: 'picape', caminhonete: 'picape', carreta: 'carreta', carretas: 'carreta' };
  const PALAVRA_TIPO = { caminhao: /\b(caminh\w+|cam|truck)\b/, moto: /\bmotos?\b/, onibus: /\bonibus\b/, van: /\bvans?\b/, picape: /\b(picapes?|caminhonetes?|pick-?up)\b/, carreta: /\bcarretas?\b/ };

  /* ---------- Carros ---------- */
  const APELIDO = { vw: 'volkswagen', volks: 'volkswagen', gm: 'chevrolet', mb: 'mercedes', mbb: 'mercedes', mercedez: 'mercedes', pejo: 'peugeot', pejot: 'peugeot' };
  const CARROS = new Set(MODELOS.flatMap(([mt, md]) => norm(`${mt} ${md}`).match(/[a-z]{2,}/g) || []));
  /* modelo escrito junto: F-1000 = f1000, HR-V = hrv, 8.150 = 8150 */
  const SIGLAS = new Set(MODELOS.map(([, md]) => norm(md)).filter((md) => md && !md.includes(' ') && (/\d/.test(md) || /[-!]/.test(md))).map(junto));
  ['crossfox', 'spacefox', 'ecosport', 'trailblazer'].forEach((x) => SIGLAS.add(x));
  /* geração do Gol: só os anos que são dela com certeza, para não misturar com a vizinha */
  const GERACAO = { quadrado: [1981, 1993], quadrada: [1981, 1993], bola: [1996, 1998], bolinha: [1996, 1998], g2: [1996, 1998], g3: [2000, 2004], g4: [2006, 2007], g5: [2009, 2011], g6: [2013, 2015], g7: [2017, 2017] };
  const noAno = (v, a) => { for (let i = 0; i < v.anos.length; i += 2) if (a >= v.anos[i] && (!v.anos[i + 1] || a <= v.anos[i + 1])) return true; return false; };

  /* ---------- Índice ---------- */
  const fatia = (t) => igual(t).match(/\d+(?:[.,]\d+)+|[a-z0-9]+/g) || [];
  const doTexto = (t) => {
    const l = fatia(t), s = new Set(l);
    l.forEach((w) => ABREV[w] && s.add(ABREV[w]));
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
      texto: norm(`${p.nome} ${p.marca} ${p.sku} ${p.cats.join(' ')} ${p.subs.join(' ')} ${p.veic.map((v) => v.mont + ' ' + v.mod).join(' ')}`), colado: junto(norm(p.nome))
    };
    new Set([...f.nome, ...f.resto]).forEach((w) => soma(vocabN, w));
    return [p, f];
  }));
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
    const l = separa(t), termos = [];
    for (let i = 0; i < l.length; i++) {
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
    if (!termos.length) l.forEach((w) => w.length > 2 && termos.push({ w, cru: w }));
    const inteira = (x) => new RegExp(`(?<![a-z])${x}(?![a-z])`);
    const carros = termos.filter((x) => x.carro || x.sigla);
    termos.forEach((x) => {
      if (x.carro) x.rx = [...new Set([x.carro, x.dito || x.carro])].map(inteira);
      const ano = /^(19[5-9]\d|20[0-2]\d)$/.test(x.w || x.sigla || '') ? +(x.w || x.sigla) : /^[5-9]\d$/.test(x.w || '') ? 1900 + +x.w : 0;
      if (ano && carros.some((c) => c !== x)) { x.anos = [ano, ano]; x.sigla = ''; }
      if (x.w && !x.anos) { x.vale = new Set(); [x.w, ...(TAMBEM[x.w] || []), ...(/^[a-z]{5,}$/.test(x.w) && !vocabN.has(x.w) ? [gemea(x.w)] : [])].filter(Boolean).forEach((w) => acha(w).forEach((v) => x.vale.add(v))); }
    });
    /* palavras da descrição que esta busca consulta: com o índice em partes, só elas são baixadas */
    const precisa = new Set();
    termos.forEach((x) => {
      if (x.vale) x.valeD = [...x.vale].filter((w) => vocabD.has(w));
      if (x.rx) x.rxD = [...vocabD.keys()].filter((w) => x.rx.some((r) => r.test(w)));
      x.partes = (x.cru || '').match(/[a-z0-9]+/g) || [];
      [x.w, x.sigla, ...(x.valeD || []), ...(x.rxD || []), ...x.partes].forEach((w) => w && vocabD.has(w) && precisa.add(w));
    });
    const dono = termos.filter((x) => x.carro || x.sigla);
    const ehEle = (v, x) => x.sigla ? junto(norm(v.mod)) === x.sigla : x.rx.some((r) => r.test(norm(`${v.mont} ${v.mod}`)));

    /* 3 = no nome; 2 = no veículo, categoria, marca ou código; 1 = na descrição; 0 = não achou */
    const acerta = (p, x) => {
      const f = ficha.get(p);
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
    const guarda = new Map(), primeiro = termos.find((x) => x.vale);
    const calcula = (p) => {
      if (!guarda.has(p)) {
        const n = termos.map((x) => acerta(p, x)), menor = n.length ? Math.min(...n) : 0;
        let o = 0;
        if (menor) { o = Math.min(2, menor) * 100 + 20 * n.reduce((a, b) => a + b, 0) / (n.length || 1); if (primeiro) for (const w of ficha.get(p).comeco) if (primeiro.vale.has(w)) { o += 20; break; } }
        guarda.set(p, [Math.min(2, menor), o]);
      }
      return guarda.get(p);
    };
    /* correção que não acha nenhuma peça (pinça -> pisca de freio): fica o que o cliente escreveu */
    if (corrigida) { soNome = true; const serve = TODOS.some((p) => termos.every((x) => acerta(p, x) >= 2)); soNome = false; if (!serve) return le(digitado, true); }
    return { nota: (p) => calcula(p)[0], ordem: (p) => calcula(p)[1], corrigida, termos, precisa: [...precisa] };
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
