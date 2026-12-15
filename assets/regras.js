/* Menu de regras com painel: Trocas e devoluções e Política de privacidade */
(function () {
  'use strict';
  /* computador: menu ao lado do painel; celular: sanfona */
  const regras = document.getElementById('regras');
  const largo = matchMedia('(min-width:60.01rem)');
  regras.classList.add('com-js');
  function ativa(li) {
    regras.querySelectorAll('.td-regra').forEach(r => {
      r.classList.toggle('ativo', r === li);
      r.querySelector('.td-botao').setAttribute('aria-expanded', r === li);
    });
  }
  regras.addEventListener('click', e => {
    const b = e.target.closest('.td-botao');
    if (!b) return;
    const li = b.closest('.td-regra');
    ativa(!largo.matches && li.classList.contains('ativo') ? null : li);
  });
  largo.addEventListener('change', () => { if (!regras.querySelector('.ativo')) ativa(regras.firstElementChild); });
  /* o link do caso abre a regra certa */
  function abre(hash) {
    const p = hash.length > 1 && document.getElementById(hash.slice(1));
    const li = p && p.closest('.td-regra');
    if (!li) return;
    ativa(li);
    const b = li.querySelector('.td-botao');
    (largo.matches ? document.querySelector('.td-cabeca') : b).scrollIntoView();
    b.focus({ preventScroll: true });
  }
  document.querySelectorAll('[data-abre-regra], .pe-forma a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    history.replaceState(null, '', a.hash);
    abre(a.hash);
  }));
  addEventListener('hashchange', () => abre(location.hash));
  abre(location.hash);
})();
