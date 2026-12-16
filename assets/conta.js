/* Login e cadastro (mock): ícones, mostrar senha, máscaras e erros nos campos. Nada é enviado nem guardado. */
(function () {
  'use strict';
  const S = window.Sermi;
  document.querySelectorAll('[data-icone]').forEach(el => { el.innerHTML = S.ic(el.dataset.icone); });

  document.querySelectorAll('[data-mostrar]').forEach(b => b.addEventListener('click', () => {
    const c = document.getElementById(b.dataset.mostrar);
    const ver = c.type === 'password';
    c.type = ver ? 'text' : 'password';
    b.textContent = ver ? 'Ocultar' : 'Mostrar';
    b.setAttribute('aria-label', ver ? 'Ocultar senha' : 'Mostrar senha');
  }));

  const so = v => v.replace(/\D/g, '');
  const MASCARAS = {
    cpf: v => so(v).slice(0, 11).replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2'),
    /* o CNPJ novo aceita letras */
    cnpj: v => { const c = v.toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, 14); return [c.slice(0, 2), c.slice(2, 5), c.slice(5, 8)].filter(Boolean).join('.') + (c.length > 8 ? '/' + c.slice(8, 12) : '') + (c.length > 12 ? '-' + c.slice(12) : ''); },
    cep: v => so(v).slice(0, 8).replace(/(\d{5})(\d)/, '$1-$2'),
    fone: v => { const d = so(v).slice(0, 11); return d.length < 3 ? d : '(' + d.slice(0, 2) + ') ' + (d.length > 10 ? d.slice(2, 7) + '-' + d.slice(7) : d.length > 6 ? d.slice(2, 6) + '-' + d.slice(6) : d.slice(2)); },
    data: v => so(v).slice(0, 8).replace(/(\d{2})(\d)/, '$1/$2').replace(/(\d{2})(\d{1,4})$/, '$1/$2')
  };
  document.querySelectorAll('[data-mascara]').forEach(c => c.addEventListener('input', () => {
    if (c.selectionStart === c.value.length) c.value = MASCARAS[c.dataset.mascara](c.value);
  }));

  const TAMANHO = { cpf: [14, 'O CPF tem 11 números.'], cnpj: [18, 'O CNPJ tem 14 caracteres.'], cep: [9, 'O CEP tem 8 números.'], fone: [14, 'Digite o telefone com DDD.'] };
  /* dígitos verificadores: pega número inventado ou digitado errado */
  const digito = (v, pesos) => { const r = pesos.reduce((t, p, i) => t + p * (v.charCodeAt(i) - 48), 0) % 11; return r < 2 ? 0 : 11 - r; };
  const CONFERE = {
    cpf: t => { const v = so(t), p = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]; return !/^(\d)\1+$/.test(v) && digito(v, p.slice(1)) === +v[9] && digito(v, p) === +v[10]; },
    cnpj: t => { const v = t.toUpperCase().replace(/[^0-9A-Z]/g, ''), p = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]; return !/^(.)\1+$/.test(v) && digito(v, p.slice(1)) === +v[12] && digito(v, p) === +v[13]; }
  };
  function erroDe(c) {
    const v = c.value.trim();
    if (!v) return c.required ? c.dataset.vazio || 'Preencha este campo.' : '';
    if (c.type === 'email' && !c.validity.valid) return 'Confira o e-mail. Exemplo: nome@email.com';
    const m = c.dataset.mascara, t = TAMANHO[m];
    if (t && MASCARAS[m](v).length < t[0]) return t[1];
    if (CONFERE[m] && !CONFERE[m](v)) return `Confira o ${m.toUpperCase()}. Algum número está errado.`;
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
    f.addEventListener('focusout', e => { if (e.target.matches('.input,.select') && e.target.value) marca(e.target); });
    f.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') marca(e.target); });
    f.addEventListener('submit', e => {
      e.preventDefault();
      const ruins = campos().filter(c => !marca(c));
      const r = f.querySelector('.ct-retorno');
      r.hidden = !!ruins.length;
      if (ruins.length) return ruins[0].focus();
      r.textContent = f.dataset.conta;
    });
  });
})();
