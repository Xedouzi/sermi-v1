/* Login e cadastro (mock): ícones, mostrar senha, máscaras e erros nos campos. Nada é enviado nem guardado. */
(function () {
  'use strict';
  const S = window.Sermi;
  if (!S) return; /* o aviso já está na tela */
  document.querySelectorAll('[data-icone]').forEach(el => { el.innerHTML = S.ic(el.dataset.icone); });

  document.querySelectorAll('[data-mostrar]').forEach(b => b.addEventListener('click', () => {
    const c = document.getElementById(b.dataset.mostrar);
    const ver = c.type === 'password';
    c.type = ver ? 'text' : 'password';
    b.textContent = ver ? 'Ocultar' : 'Mostrar';
    b.setAttribute('aria-label', ver ? 'Ocultar senha' : 'Mostrar senha');
  }));

  const so = v => v.replace(/\D/g, '');
  const DDD = /^(1[1-9]|2[12478]|3[1-578]|4[1-9]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])/;
  /* DDD que existe; celular tem 11 números e começa com 9, fixo tem 10 e começa de 2 a 5 */
  const foneOk = d => DDD.test(d) && (d.length === 11 ? d[2] === '9' : d.length === 10 && /[2-5]/.test(d[2]));
  const mais = v => /^\D*\+/.test(v);
  const poe = d => d.length < 3 ? d : '(' + d.slice(0, 2) + ') ' + (d.length > 10 ? d.slice(2, 7) + '-' + d.slice(7) : d.length > 6 ? d.slice(2, 6) + '-' + d.slice(6) : d.slice(2));
  /* o telefone sem 0, operadora e 55 do país, em qualquer combinação. '' = não dá para ter certeza de qual é */
  function numero(v) {
    const d = so(v), fora = mais(v) || d.startsWith('00'), z = d.replace(/^0+/, ''), l = [];
    if (!fora) l.push(d); /* antes do 55 do país, porque 55 também é DDD */
    if (!fora && z !== d) l.push(z, z.slice(2));
    if (z.startsWith('55')) { const p = z.slice(2), q = p.replace(/^0+/, ''); l.push(q); if (q !== p) l.push(q.slice(2)); }
    return l.find(foneOk) || '';
  }
  /* enquanto digita nenhum número some: com 0 ou + na frente, ou comprido demais, fica como foi digitado até sair do campo */
  const fone = v => { const d = so(v); return mais(v) ? '+' + d : d[0] === '0' || d.length > 11 ? d : poe(d); };
  /* colado, preenchido pelo navegador ou ao sair do campo: põe o telefone no formato. Sem certeza, não mexe, e a conferência recusa */
  function arruma(c, digitado) {
    const v = c.value.replace(/\bramal.*$/i, ''), d = so(v);
    /* DDD 55 completo com um número a mais: erro de digitação, e não o 55 do país */
    const n = (digitado || /^\D*\(55\)/.test(v)) && d.length === 12 && !mais(v) && foneOk(d.slice(0, 11)) ? '' : numero(v);
    c.value = n ? poe(n) : fone(v);
  }
  const MASCARAS = {
    cpf: v => so(v).slice(0, 11).replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2'),
    /* o CNPJ novo aceita letras */
    cnpj: v => { const c = v.toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, 14); return [c.slice(0, 2), c.slice(2, 5), c.slice(5, 8)].filter(Boolean).join('.') + (c.length > 8 ? '/' + c.slice(8, 12) : '') + (c.length > 12 ? '-' + c.slice(12) : ''); },
    cep: v => so(v).slice(0, 8).replace(/(\d{5})(\d)/, '$1-$2'),
    fone,
    data: v => so(v).slice(0, 8).replace(/(\d{2})(\d)/, '$1/$2').replace(/(\d{2})(\d{1,4})$/, '$1/$2')
  };
  /* no meio do campo a máscara também vale, e o cursor fica depois do mesmo número. Campo cheio: o que passa do limite não entra */
  document.querySelectorAll('[data-mascara]').forEach(c => {
    const m = c.dataset.mascara, sinal = m === 'cnpj' ? /[0-9A-Za-z]/ : /\d/, conta = t => [...t].filter(x => sinal.test(x)).length;
    let ultimo = '';
    c.addEventListener('focus', () => { ultimo = c.value; });
    c.addEventListener('input', e => {
      /* não veio tecla por tecla: colado ou preenchido pelo navegador */
      if (m === 'fone' && !/^(delete|insertComposition)/.test(e.inputType) && !(e.inputType === 'insertText' && (e.data || '').length < 2)) { arruma(c); ultimo = c.value; return; }
      const v = c.value, novo = MASCARAS[m](v), i = c.selectionStart;
      if (i === v.length) c.value = novo;
      else {
        const passou = m === 'fone' ? conta(ultimo) === 11 && conta(v) > 11 && !/^(\+|0|\(55)/.test(ultimo) : conta(novo) < conta(v);
        let n = conta(v.slice(0, i)) - (passou ? conta(v) - conta(ultimo) : 0), k = 0;
        c.value = passou ? ultimo : novo;
        while (n > 0 && k < c.value.length) if (sinal.test(c.value[k++])) n--;
        c.setSelectionRange(k, k);
      }
      ultimo = c.value;
    });
  });

  const TAMANHO = { cpf: [14, 'O CPF tem 11 números.'], cnpj: [18, 'O CNPJ tem 14 caracteres.'], cep: [9, 'O CEP tem 8 números.'], fone: [10, 'Digite o telefone com DDD.'] };
  /* dígitos verificadores: pega número inventado ou digitado errado */
  const digito = (v, pesos) => { const r = pesos.reduce((t, p, i) => t + p * (v.charCodeAt(i) - 48), 0) % 11; return r < 2 ? 0 : 11 - r; };
  const CONFERE = {
    fone: t => { const d = so(t); return t[0] !== '+' && DDD.test(d) && (d.length === 10 || foneOk(d)); },
    cpf: t => { const v = so(t), p = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]; return !/^(\d)\1+$/.test(v) && digito(v, p.slice(1)) === +v[9] && digito(v, p) === +v[10]; },
    cnpj: t => { const v = t.toUpperCase().replace(/[^0-9A-Z]/g, ''), p = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]; return !/^(.)\1+$/.test(v) && digito(v, p.slice(1)) === +v[12] && digito(v, p) === +v[13]; }
  };
  function erroDe(c) {
    const v = c.value.trim();
    if (!v) return c.required ? c.dataset.vazio || 'Preencha este campo.' : '';
    if (c.type === 'email' && !c.validity.valid) return 'Confira o e-mail. Exemplo: nome@email.com';
    const m = c.dataset.mascara, t = TAMANHO[m];
    if (t && (m === 'fone' ? so(v) : MASCARAS[m](v)).length < t[0]) return t[1];
    if (CONFERE[m] && !CONFERE[m](v)) return m === 'fone' ? 'Confira o telefone. Digite só o DDD e o número.' : `Confira o ${m.toUpperCase()}. Algum número está errado.`;
    return '';
  }
  function marca(c) {
    const msg = erroDe(c), id = c.id + '-erro';
    let p = document.getElementById(id);
    if (msg && !p) { p = document.createElement('p'); p.id = id; p.className = 'ct-erro'; c.closest('.campo').append(p); }
    if (p) p.textContent = msg;
    c.setAttribute('aria-invalid', !!msg);
    if (msg) c.setAttribute('aria-describedby', id); else c.removeAttribute('aria-describedby');
    return !msg;
  }
  document.querySelectorAll('form[data-conta]').forEach(f => {
    f.noValidate = true;
    const campos = () => [...f.querySelectorAll('.input,.select')].filter(c => !c.matches(':disabled'));
    const confere = c => { if (c.dataset.mascara === 'fone') arruma(c, true); return marca(c); };
    f.addEventListener('focusout', e => { if (e.target.matches('.input,.select') && e.target.value) confere(e.target); });
    f.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') marca(e.target); });
    f.addEventListener('submit', e => {
      e.preventDefault();
      const ruins = campos().filter(c => !confere(c));
      const r = f.querySelector('.ct-retorno');
      r.hidden = !!ruins.length;
      if (ruins.length) return ruins[0].focus();
      r.textContent = f.dataset.conta;
    });
  });
})();
