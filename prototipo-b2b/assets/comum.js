/* Peças usadas nas duas telas */
(function () {
  'use strict';
  const C = window.CAMINHOS;
  const FOTO = 'https://cdn.shoppub.io/cdn-cgi/image/w=700,q=80,f=auto/sermi/media/filer_public/';
  const LOJAS = [
    { nome: 'Cravinhos', end: 'R. Hilário Pessarelo, 97', fone: '(16) 3951-9191', foto: FOTO + '36/af/36af1fab-ee2b-421a-883a-1fea0910d73f/sermi_pecas_-_cravinhos.jpg' },
    { nome: 'Cravinhos Centro', end: 'Rua XV de Novembro, 1068', fone: '(16) 3951-9192', foto: FOTO + '38/c0/38c0c268-cd23-4cb7-b27d-205fa5d0b3c4/sermi_pecas_-_loja_2_-__rua_xv_de_novembro_1068.jpg' },
    { nome: 'Tambaú', end: 'Av. José Gatto, 1845', fone: '(19) 3673-4676', foto: FOTO + 'c8/be/c8be938a-6021-4aa7-9fd9-7eb595c492d9/sermi_pecas_-_tambau.jpg' },
    { nome: 'Santa Rosa de Viterbo', end: 'R. Luís Bigneli, 58', fone: '(16) 3954-7240', foto: FOTO + 'ce/50/ce504941-ca42-4120-853d-b75864c6b144/sermi_pecas_-_santa_rosa_de_viterbo.jpg' },
    { nome: 'Araraquara', end: 'Rua Maurício Galli, 3385', fone: '(16) 3357-1771', foto: FOTO + '9a/02/9a0210fd-e639-4fee-80ad-d115dff52554/sermi_pecas_-_araraquara.jpg' }
  ];
  /* Exemplo, não é tabela da Sermi. No site de verdade o preço de revenda vem do servidor. */
  const DESCONTO_EXEMPLO = { Lubrificantes: .08, Filtros: .12, Freios: .1, Aditivos: .1, Embreagem: .07, 'Parafusos e Porcas de Roda': .15 };
  const revenda = p => Math.round(p.preco * (1 - (DESCONTO_EXEMPLO[p.cat] || 0)) * 100) / 100;
  const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const mini = p => window.RECORTES[p.id] ? `assets/pecas/${p.id}.webp` : 'https://cdn.shoppub.io/cdn-cgi/image/w=240,h=240,q=80,f=auto/sermi/media/' + p.foto;
  /* Movimento só como resposta a uma ação. Quem pede menos movimento no sistema não recebe nenhum. */
  const calmo = matchMedia('(prefers-reduced-motion:reduce)');
  const move = (el, quadros, ms = 200, op = {}) => el && !calmo.matches ? el.animate(quadros, { duration: ms, easing: 'cubic-bezier(.23,1,.32,1)', ...op }) : null;
  /* Foto da peça com a mesma área visual: peça comprida e peça alta ficam com o mesmo peso */
  const capa = (id, area, maxL, maxA) => {
    const [w, h] = window.RECORTES[id], k = Math.min(Math.sqrt(area / (w * h)), maxL / w, maxA / h);
    return `<img src="assets/pecas/${id}.webp" alt="" width="${Math.round(w * k)}" height="${Math.round(h * k)}">`;
  };
  /* foto de cada departamento */
  const CAPA = { Lubrificantes: 1357, Aditivos: 72069, Filtros: 63763, Freios: 65994, 'Parafusos e Porcas de Roda': 70696, Embreagem: 63799, 'Suspensão': 77530, 'Direção': 73263, Arrefecimento: 72197, Tanques: 48139, Escapamentos: 81098, Motor: 329, 'Rodas de Caminhão': 70371 };
  /* Navegador sem armazenamento: segue funcionando, só não lembra */
  const guarda = {
    le(k, padrao) { try { return JSON.parse(localStorage.getItem('sermi-b2b-' + k)) ?? padrao; } catch { return padrao; } },
    grava(k, v) { try { localStorage.setItem('sermi-b2b-' + k, JSON.stringify(v)); } catch { /* ok */ } }
  };
  document.querySelectorAll('[data-ir]').forEach(a => { a.href = C[a.dataset.ir]; });
  window.Sermi = { LOJAS, revenda, brl, esc, mini, guarda, calmo, move, capa, CAPA };
})();
