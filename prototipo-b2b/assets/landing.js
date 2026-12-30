(function () {
  'use strict';
  const S = window.Sermi, C = window.CAMINHOS, $ = id => document.getElementById(id);
  const { move } = S, P = new Map(window.PRODUTOS.map(p => [p.id, p]));

  $('busca').action = C.busca;
  $('ir-cnpj').addEventListener('click', e => { e.preventDefault(); $('revenda').scrollIntoView(); ($('passo-cnpj').hidden ? $('resposta') : $('cnpj')).focus({ preventScroll: true }); });

  /* ---- Departamentos, produtos, marcas e veículos: mesmos nomes da loja, contagem de 28/12/2026 ---- */
  const seta = '<svg class="seta" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  $('deps').innerHTML = [['Lubrificantes', 146, [71595, 1357, 71911], 'largo'], ['Filtros', 189, [63763]], ['Freios', 118, [65994]], ['Direção', 244, [73263]], ['Arrefecimento', 291, [72197]], ['Rodas de Caminhão', 8, [70371], 'largo']]
    .map(([n, q, ids, k]) => `<li class="${k || ''}"><a href="${C.categoria + encodeURIComponent(n)}"><span class="dep-foto">${ids.map(i => S.capa(i, k ? (ids[1] ? 31000 : 52000) : 24000, 330, k ? (ids[1] ? 195 : 226) : 160)).join('')}</span><span class="dep-nome"><strong>${n}</strong>${q} produtos</span>${seta}</a></li>`).join('');
  $('mais-deps').innerHTML = ['Suspensão', 'Motor', 'Aditivos', 'Tanques', 'Escapamentos', 'Embreagem'].map(n => `<li><a href="${C.categoria + encodeURIComponent(n)}">${n}</a></li>`).join('');
  $('produtos').innerHTML = [72069, 70371, 70696, 71911, 63763].map(i => P.get(i))
    .map(p => `<li><a href="${C.produto + p.id}"><span class="prod-foto">${S.capa(p.id, 26000, 190, 170)}</span><small>${S.esc(p.marca || p.cat)}</small><span class="prod-nome">${S.esc(p.nome)}</span><strong>Ver produto</strong></a></li>`).join('');
  $('marcas').innerHTML = ['Lubrax', 'Mobil', 'Bardahl', 'LuK', 'Indisa', 'Roadline', 'Texaco', 'ZM', 'Bepo', 'Sieger']
    .map(n => `<li><a href="${C.marca + encodeURIComponent(n)}">${n}</a></li>`).join('');
  $('veiculos').innerHTML = [['caminhao', 'Caminhão'], ['van', 'Van'], ['picape', 'Picape'], ['carro', 'Carro']]
    .map(([t, n]) => `<li><a href="${C.veiculo + t}"><img src="assets/fotos/${t}.webp?v=2" alt="" width="800" height="800" loading="lazy"><strong>${n}</strong>${seta}</a></li>`).join('');

  /* ---- Google: notas e comentários reais, copiados em 30/12/2026. Texto igual ao original; […] marca corte.
     Ordem igual à de S.LOJAS: nota, total, código do lugar no Google, comentário, autor, data ---- */
  const estrela = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17.300l6.200 3.700-1.600-7L22 9.200l-7.200-.600L12 2 9.200 8.600 2 9.200l5.500 4.800L5.800 21z"/></svg>';
  $('lista-avaliacoes').innerHTML = [
    ['4,7', 270, 'ChIJR5SMutT2uJQROSQwITSwllw', 'Sermi, empresa espetacular, cancelei todos os meus fornecedores de peças e só compro da Sermi. […]', 'lincoln campos', 'novembro de 2026'],
    ['5,0', 8, 'ChIJOVijioDJuZQRzu_wmVmICVw', 'Excelente atendimento, preço e qualidade nos produtos, vendedores qualificados dão todo o suporte também no pós venda […]', 'Renato Serra', 'novembro de 2026'],
    ['4,9', 20, 'ChIJ5__8LL_vt5QR9bh3XUuE6_I', 'Atendimento técnico diferenciado, logística especializada e preços justos!', 'Tiago Merchan', 'maio de 2024'],
    ['4,7', 46, 'ChIJke3EW9OIt5QRJZj71og4I_4', 'Atendimento especializado, preço justo. Excelente.', 'Ricardo Santos', 'abril de 2023'],
    ['4,7', 95, 'ChIJ-26Bk9T2uJQRJiEHbhdzjJ4', 'Foi um atendimento rápido e prático\nNão precisei nem sair de onde estava pra obter as minhas peças', 'Rafael Otavio Silva', 'novembro de 2026']
  ].map(([nota, total, lugar, texto, autor, data], i) => { const l = S.LOJAS[i]; return `<li><div class="aval-loja"><strong>${l.nome}</strong><span class="aval-nota"><span class="oculto">Nota </span><b>${nota}</b>${estrela}<span>${total} avaliações</span></span></div><figure><blockquote>${S.esc(texto)}</blockquote><figcaption>${S.esc(autor)}, ${data}</figcaption></figure><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Sermi ' + l.end + ' ' + l.nome)}&query_place_id=${lugar}">Ver no Google<span class="oculto">: loja ${l.nome}, abre em outra aba</span></a></li>`; }).join('');

  /* ---- Lojas: a foto acompanha a loja escolhida ---- */
  $('loja-foto').innerHTML = S.LOJAS.map((l, i) => `<img src="${l.foto.replace('w=700', 'w=1200')}" alt="Fachada da loja em ${l.nome}" loading="lazy" ${i ? 'hidden' : ''}>`).join('');
  $('lista-lojas').innerHTML = S.LOJAS.map((l, i) => `<li><button type="button" aria-pressed="${!i}"><strong>${l.nome}</strong><span>${l.end}</span></button><div><a href="tel:+55${l.fone.replace(/\D/g, '')}">${l.fone}</a><a target="_blank" rel="noopener" aria-label="Como chegar em ${l.nome}" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Sermi Auto Peças ' + l.end + ' ' + l.nome)}">Como chegar</a></div></li>`).join('');
  const escolhe = i => {
    const fotos = [...$('loja-foto').children];
    if (!fotos[i].hidden) return;
    fotos.forEach((f, k) => { f.hidden = k !== i; });
    document.querySelectorAll('#lista-lojas button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    move(fotos[i], [{ opacity: 0 }, { opacity: 1 }], 260);
  };
  document.querySelectorAll('#lista-lojas button').forEach((b, i) => b.addEventListener('click', () => escolhe(i)));

  /* ---- CNPJ: mesma conta de dígitos do b2b/verificar-cnpj.js. A aprovação de verdade roda no servidor. ---- */
  const limpar = v => v.toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, 14);
  function valido(c) {
    if (!/^[0-9A-Z]{12}\d{2}$/.test(c) || /^(.)\1+$/.test(c)) return false;
    const pesos = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const digito = p => { const r = p.reduce((t, x, i) => t + x * (c.charCodeAt(i) - 48), 0) % 11; return r < 2 ? 0 : 11 - r; };
    return digito(pesos.slice(1)) === +c[12] && digito(pesos) === +c[13];
  }
  const mascara = c => [c.slice(0, 2), c.slice(2, 5), c.slice(5, 8)].filter(Boolean).join('.') + (c.length > 8 ? '/' + c.slice(8, 12) : '') + (c.length > 12 ? '-' + c.slice(12) : '');

  const campo = $('cnpj'), erro = $('erro-cnpj'), resposta = $('resposta');
  function mostraErro(t) { erro.textContent = t; campo.setAttribute('aria-invalid', !!t); if (t) campo.focus(); }
  campo.addEventListener('input', () => {
    mostraErro('');
    if (campo.selectionStart === campo.value.length) campo.value = mascara(limpar(campo.value));
  });
  $('form-cnpj').addEventListener('submit', e => {
    e.preventDefault();
    const c = limpar(campo.value);
    if (!c) return mostraErro('Digite o CNPJ da empresa.');
    if (!valido(c)) return mostraErro('Confira o CNPJ. Algum caractere está errado.');
    campo.value = mascara(c);
    mostra('aprovado');
  });

  const contato = (botao) => `<form id="form-contato" novalidate>
      <div class="dupla"><div><label for="nome">Seu nome</label><input id="nome" autocomplete="name"></div>
      <div><label for="zap">WhatsApp</label><input id="zap" type="tel" inputmode="tel" autocomplete="tel"></div></div>
      <p class="erro" id="erro-contato" role="alert"></p>
      <button class="btn btn-primario" type="submit">${botao}</button></form>`;
  const CASOS = {
    aprovado: `<h3>Empresa aprovada</h3><p>Falta só dizer quem vai comprar.</p>${contato('Entrar na revenda')}`,
    analise: `<h3>Vamos analisar o cadastro</h3><p>A resposta chega no seu WhatsApp em até 1 dia útil.</p>${contato('Enviar para análise')}`,
    inativo: `<h3>CNPJ inativo na Receita Federal</h3><p>A revenda é só para empresa ativa. Você pode comprar na loja com CPF.</p><a class="btn btn-contorno" href="${C.loja}">Entrar na loja</a>`
  };
  const voltar = '<button class="link-claro" type="button" id="outro">Usar outro CNPJ</button>';
  function mostra(caso) {
    $('passo-cnpj').hidden = true;
    resposta.hidden = false;
    resposta.innerHTML = CASOS[caso] + voltar;
    move(resposta, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], 260);
    resposta.focus({ preventScroll: true });
    $('outro').onclick = () => { resposta.hidden = true; $('passo-cnpj').hidden = false; campo.value = ''; mostraErro(''); campo.focus(); };
    const f = $('form-contato');
    if (f) f.addEventListener('submit', e => {
      e.preventDefault();
      const nome = $('nome').value.trim(), fone = $('zap').value.replace(/\D/g, '');
      const falta = !nome ? ['nome', 'Digite o seu nome.'] : fone.length < 10 ? ['zap', 'Digite o WhatsApp com DDD.'] : null;
      if (falta) { $('erro-contato').textContent = falta[1]; $(falta[0]).focus(); return; }
      if (caso === 'aprovado') { S.guarda.grava('comprador', nome); location.href = C.b2b; return; }
      resposta.innerHTML = `<h3>Cadastro enviado</h3><p>A resposta chega em até 1 dia útil. Se tiver pressa, compre agora pela loja.</p><a class="btn btn-contorno" href="${C.loja}">Entrar na loja</a>`;
      resposta.focus();
    });
  }
  document.querySelectorAll('[data-caso]').forEach(b => b.addEventListener('click', () => {
    mostra(b.dataset.caso);
  }));
})();
