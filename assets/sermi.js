/* Sermi: novo layout (mock). Cabeçalho, rodapé, dados e interações compartilhados. */
(function () {
  'use strict';
  const AQUI = (document.currentScript || {}).src;

  /* ---------------- Ícones sólidos, 24px: Material Design Icons (Pictogrammers, Apache 2.0) ---------------- */
  const I = {
    busca: 'M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z',
    usuario: 'M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z',
    carrinho: 'M17,18C15.89,18 15,18.89 15,20A2,2 0 0,0 17,22A2,2 0 0,0 19,20C19,18.89 18.1,18 17,18M1,2V4H3L6.6,11.59L5.24,14.04C5.09,14.32 5,14.65 5,15A2,2 0 0,0 7,17H19V15H7.42A0.25,0.25 0 0,1 7.17,14.75C7.17,14.7 7.18,14.66 7.2,14.63L8.1,13H15.55C16.3,13 16.96,12.58 17.3,11.97L20.88,5.5C20.95,5.34 21,5.17 21,5A1,1 0 0,0 20,4H5.21L4.27,2M7,18C5.89,18 5,18.89 5,20A2,2 0 0,0 7,22A2,2 0 0,0 9,20C9,18.89 8.1,18 7,18Z',
    suporte: 'M12,1C7,1 3,5 3,10V17A3,3 0 0,0 6,20H9V12H5V10A7,7 0 0,1 12,3A7,7 0 0,1 19,10V12H15V20H19V21H12V23H18A3,3 0 0,0 21,20V10C21,5 16.97,1 12,1Z',
    menu: 'M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z',
    entrega: 'M3,13.5L2.25,12H7.5L6.9,10.5H2L1.25,9H9.05L8.45,7.5H1.11L0.25,6H4A2,2 0 0,1 6,4H18V8H21L24,12V17H22A3,3 0 0,1 19,20A3,3 0 0,1 16,17H12A3,3 0 0,1 9,20A3,3 0 0,1 6,17H4V13.5H3M19,18.5A1.5,1.5 0 0,0 20.5,17A1.5,1.5 0 0,0 19,15.5A1.5,1.5 0 0,0 17.5,17A1.5,1.5 0 0,0 19,18.5M20.5,9.5H18V12H22.46L20.5,9.5M9,18.5A1.5,1.5 0 0,0 10.5,17A1.5,1.5 0 0,0 9,15.5A1.5,1.5 0 0,0 7.5,17A1.5,1.5 0 0,0 9,18.5Z',
    loja: 'M12,18H6V14H12M21,14V12L20,7H4L3,12V14H4V20H14V14H18V20H20V14M20,4H4V6H20V4Z',
    cartao: 'M20 4H4A2 2 0 0 0 2 6V18A2 2 0 0 0 4 20H20A2 2 0 0 0 22 18V6A2 2 0 0 0 20 4M20 11H4V8H20Z',
    conversa: 'M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 14C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.5 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.5 11.15 9.61 11 9.73 10.89C9.84 10.78 10 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.34 8.7 7.33 8.53 7.33Z',
    mensagem: 'M20,2H4A2,2 0 0,0 2,4V22L6,18H20A2,2 0 0,0 22,16V4A2,2 0 0,0 20,2M6,9H18V11H6M14,14H6V12H14M18,8H6V6H18',
    pin: 'M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z',
    email: 'M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z',
    fone: 'M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z',
    relogio: 'M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M16.2,16.2L11,13V7H12.5V12.2L17,14.9L16.2,16.2Z',
    escudo: 'M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1Z',
    cadeado: 'M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z',
    check: 'M9,20.42L2.79,14.21L5.62,11.38L9,14.77L18.88,4.88L21.71,7.71L9,20.42Z',
    esq: 'M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z',
    dir: 'M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z',
    filtro: 'M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z',
    x: 'M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z',
    sair: 'M17 7L15.59 8.41L18.17 11H8V13H18.17L15.59 15.58L17 17L22 12M4 5H12V3H4C2.9 3 2 3.9 2 5V19C2 20.1 2.9 21 4 21H12V19H4V5Z',
    cookie: 'M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A9,9 0 0,0 21,12C21,11.5 20.96,11 20.87,10.5C20.6,10 20,10 20,10H18V9C18,8 17,8 17,8H15V7C15,6 14,6 14,6H13V4C13,3 12,3 12,3M9.5,6A1.5,1.5 0 0,1 11,7.5A1.5,1.5 0 0,1 9.5,9A1.5,1.5 0 0,1 8,7.5A1.5,1.5 0 0,1 9.5,6M6.5,10A1.5,1.5 0 0,1 8,11.5A1.5,1.5 0 0,1 6.5,13A1.5,1.5 0 0,1 5,11.5A1.5,1.5 0 0,1 6.5,10M11.5,11A1.5,1.5 0 0,1 13,12.5A1.5,1.5 0 0,1 11.5,14A1.5,1.5 0 0,1 10,12.5A1.5,1.5 0 0,1 11.5,11M16.5,13A1.5,1.5 0 0,1 18,14.5A1.5,1.5 0 0,1 16.5,16H16.5A1.5,1.5 0 0,1 15,14.5H15A1.5,1.5 0 0,1 16.5,13M11,16A1.5,1.5 0 0,1 12.5,17.5A1.5,1.5 0 0,1 11,19A1.5,1.5 0 0,1 9.5,17.5A1.5,1.5 0 0,1 11,16Z',
    info: 'M13,9H11V7H13M13,17H11V11H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z',
    caixa: 'M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L10.11,5.22L16,8.61L17.96,7.5L12,4.15M6.04,7.5L12,10.85L13.96,9.75L8.08,6.35L6.04,7.5M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z',
    carroIcone: 'M16,6L19,10H21C22.11,10 23,10.89 23,12V15H21A3,3 0 0,1 18,18A3,3 0 0,1 15,15H9A3,3 0 0,1 6,18A3,3 0 0,1 3,15H1V12C1,10.89 1.89,10 3,10L6,6H16M10.5,7.5H6.75L4.86,10H10.5V7.5M12,7.5V10H17.14L15.25,7.5H12M6,13.5A1.5,1.5 0 0,0 4.5,15A1.5,1.5 0 0,0 6,16.5A1.5,1.5 0 0,0 7.5,15A1.5,1.5 0 0,0 6,13.5M18,13.5A1.5,1.5 0 0,0 16.5,15A1.5,1.5 0 0,0 18,16.5A1.5,1.5 0 0,0 19.5,15A1.5,1.5 0 0,0 18,13.5Z',
    voltar: 'M13.5,7A6.5,6.5 0 0,1 20,13.5A6.5,6.5 0 0,1 13.5,20H10V18H13.5C16,18 18,16 18,13.5C18,11 16,9 13.5,9H7.83L10.91,12.09L9.5,13.5L4,8L9.5,2.5L10.92,3.91L7.83,7H13.5M6,18H8V20H6V18Z',
    ferramenta: 'M22.7,19L13.6,9.9C14.5,7.6 14,4.9 12.1,3C10.1,1 7.1,0.6 4.7,1.7L9,6L6,9L1.6,4.7C0.4,7.1 0.9,10.1 2.9,12.1C4.8,14 7.5,14.5 9.8,13.6L18.9,22.7C19.3,23.1 19.9,23.1 20.3,22.7L22.6,20.4C23.1,20 23.1,19.3 22.7,19Z',
    trocar: 'M8,10V13H14V18H8V21L2,15.5L8,10M22,8.5L16,3V6H10V11H16V14L22,8.5Z',
    alerta: 'M13 14H11V9H13M13 18H11V16H13M1 21H23L12 2L1 21Z'
  };
  const ic = (n, cls = 'icone') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;

  /* Tipos de veículo, da mesma biblioteca */
  const V = {
    carro: 'M16,6L19,10H21C22.11,10 23,10.89 23,12V15H21A3,3 0 0,1 18,18A3,3 0 0,1 15,15H9A3,3 0 0,1 6,18A3,3 0 0,1 3,15H1V12C1,10.89 1.89,10 3,10L6,6H16M10.5,7.5H6.75L4.86,10H10.5V7.5M12,7.5V10H17.14L15.25,7.5H12M6,13.5A1.5,1.5 0 0,0 4.5,15A1.5,1.5 0 0,0 6,16.5A1.5,1.5 0 0,0 7.5,15A1.5,1.5 0 0,0 6,13.5M18,13.5A1.5,1.5 0 0,0 16.5,15A1.5,1.5 0 0,0 18,16.5A1.5,1.5 0 0,0 19.5,15A1.5,1.5 0 0,0 18,13.5Z',
    van: 'M3,7C1.89,7 1,7.89 1,9V17H3A3,3 0 0,0 6,20A3,3 0 0,0 9,17H15A3,3 0 0,0 18,20A3,3 0 0,0 21,17H23V13C23,11.89 22.11,11 21,11L18,7H3M15,8.5H17.5L19.46,11H15V8.5M6,15.5A1.5,1.5 0 0,1 7.5,17A1.5,1.5 0 0,1 6,18.5A1.5,1.5 0 0,1 4.5,17A1.5,1.5 0 0,1 6,15.5M18,15.5A1.5,1.5 0 0,1 19.5,17A1.5,1.5 0 0,1 18,18.5A1.5,1.5 0 0,1 16.5,17A1.5,1.5 0 0,1 18,15.5Z',
    picape: 'M16,6H10.5V10H1V15H3A3,3 0 0,0 6,18A3,3 0 0,0 9,15H15A3,3 0 0,0 18,18A3,3 0 0,0 21,15H23V12C23,10.89 22.11,10 21,10H19L16,6M12,7.5H15.5L17.46,10H12V7.5M6,13.5A1.5,1.5 0 0,1 7.5,15A1.5,1.5 0 0,1 6,16.5A1.5,1.5 0 0,1 4.5,15A1.5,1.5 0 0,1 6,13.5M18,13.5A1.5,1.5 0 0,1 19.5,15A1.5,1.5 0 0,1 18,16.5A1.5,1.5 0 0,1 16.5,15A1.5,1.5 0 0,1 18,13.5Z',
    caminhao: 'M18,18.5A1.5,1.5 0 0,1 16.5,17A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 19.5,17A1.5,1.5 0 0,1 18,18.5M19.5,9.5L21.46,12H17V9.5M6,18.5A1.5,1.5 0 0,1 4.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,17A1.5,1.5 0 0,1 6,18.5M20,8H17V4H3C1.89,4 1,4.89 1,6V17H3A3,3 0 0,0 6,20A3,3 0 0,0 9,17H15A3,3 0 0,0 18,20A3,3 0 0,0 21,17H23V12L20,8Z',
    onibus: 'M3,6C1.89,6 1,6.89 1,8V15H3A3,3 0 0,0 6,18A3,3 0 0,0 9,15H15A3,3 0 0,0 18,18A3,3 0 0,0 21,15H23V8C23,6.89 22.11,6 21,6H3M2.5,7.5H6.5V10H2.5V7.5M8,7.5H12V10H8V7.5M13.5,7.5H17.5V10H13.5V7.5M19,7.5H21.5V13L19,11V7.5M6,13.5A1.5,1.5 0 0,1 7.5,15A1.5,1.5 0 0,1 6,16.5A1.5,1.5 0 0,1 4.5,15A1.5,1.5 0 0,1 6,13.5M18,13.5A1.5,1.5 0 0,1 19.5,15A1.5,1.5 0 0,1 18,16.5A1.5,1.5 0 0,1 16.5,15A1.5,1.5 0 0,1 18,13.5Z',
    carreta: 'M22,15V17H10A3,3 0 0,1 7,20A3,3 0 0,1 4,17H2V6A2,2 0 0,1 4,4H17A2,2 0 0,1 19,6V15H22M7,16A1,1 0 0,0 6,17A1,1 0 0,0 7,18A1,1 0 0,0 8,17A1,1 0 0,0 7,16Z',
    moto: 'M17.42,10L13.41,6H9V8H12.59L14.59,10H6.5C4,10 2,12 2,14.5C2,17 4,19 6.5,19C8.72,19 10.56,17.38 10.92,15.27L13.04,14C13,14.17 13,14.33 13,14.5C13,17 15,19 17.5,19C20,19 22,17 22,14.5C22,12 20,10 17.5,10M8.84,15.26C8.5,16.27 7.58,17 6.47,17C5.09,17 3.97,15.88 3.97,14.5C3.97,13.12 5.09,12 6.47,12C7.59,12 8.5,12.74 8.84,13.75H6V15.25L8.84,15.26M17.47,17C16.09,17 14.97,15.88 14.97,14.5C14.97,13.12 16.09,12 17.47,12A2.5,2.5 0 0,1 19.97,14.5A2.5,2.5 0 0,1 17.47,17Z'
  };
  const veic = (t, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${V[t]}"/></svg>`;

  /* preenche os [data-icone] da página: o ícone toma o lugar do elemento; em quem casa com `manter`, entra dentro dele */
  const icones = (manter) => document.querySelectorAll('[data-icone]').forEach((el) => {
    if (manter && el.matches(manter)) el.innerHTML = ic(el.dataset.icone); else el.outerHTML = ic(el.dataset.icone);
  });

  /* ---------------- Dados reais (base 14/12/2026) ---------------- */
  const CDN = 'https://cdn.shoppub.io/cdn-cgi/image/w=600,h=600,q=80,f=auto/sermi/media/';
  /* NÃO MUDE O FORMATO: a rotina diária troca preço e estoque aqui por texto. Um produto por linha, 4 espaços no começo e os campos
     nesta ordem: id, sku, nome, marca, preco, est. Com menos de 10 linhas neste formato a rotina para (shoppub/scripts/atualizar_site.py). */
  const PRODUTOS = [
    { id: 82798, sku: '82798', nome: 'Kit Coxim Dianteiro Motor Sup/Inf Ford Novo Cargo 1722 2428 2429 2622 3132 R9024', marca: 'Suporte Rei', preco: 176.48, est: 0, cat: 'Motor', tipos: ['caminhao'], mont: ['Ford'], anos: [2012, 2026], aplica: 'Ford Cargo 1722 a 3132', img: CDN + 'migration/4c1853d52dadd6a8ea6f1484a4d280ba69a84d20/68442d62386cc.jpg', pos: ['Dianteiro'], vendas: 0 },
    { id: 72069, sku: '72069', nome: 'Aditivo Bardahl Combustível Max S10 Diesel 500ml', marca: 'Bardahl', preco: 50.98, est: 899, cat: 'Aditivos', tipos: ['caminhao', 'picape', 'carro', 'van'], mont: [], anos: [], aplica: 'Motores a diesel S10', img: CDN + 'migration/e69535d699671893ee01fb98df0428edd6a48b51/667962673c003.jpg', pos: [], vendas: 0 },
    { id: 71911, sku: '71911', nome: 'Óleo Motor Mobil Delvac MX Power CI4 15W40 4L', marca: 'Mobil', preco: 189.06, est: 35, cat: 'Lubrificantes', tipos: ['picape', 'caminhao', 'van'], mont: [], anos: [], aplica: 'Diesel leve e pesado', img: CDN + 'uploads/produtos/foto/trcmxtjl/71911-1.png', pos: [], vendas: 0 },
    { id: 75371, sku: '75371', nome: 'Óleo Motor Lubrax Top Turbo Essencial 15W40 CI4 1L', marca: 'Lubrax', preco: 37.17, est: 0, cat: 'Lubrificantes', tipos: ['picape', 'caminhao', 'van'], mont: [], anos: [], aplica: 'Diesel turbo', img: CDN + 'uploads/produtos/foto/noejmvcl/75371-1.png', pos: [], vendas: 0 },
    { id: 78809, sku: '78809', nome: 'Roda Alumínio 22.5 Forjada Alto Brilho 10 Furos Polida Ext/Int', marca: 'Roadline', preco: 1529.5, est: 8, cat: 'Rodas de Caminhão', tipos: ['caminhao'], mont: ['Mercedes-Benz', 'Volvo', 'Scania', 'Volkswagen'], anos: [2000, 2026], aplica: 'Cubo 10 furos', img: CDN + 'migration/c826f30d2876fb6c440756ec6c8de84154971bc9/663b80c728269.jpg', pos: [], vendas: 0 },
    { id: 82730, sku: '82730', nome: 'Espelho Retrovisor Completo Lado Esquerdo Ford Cargo 1215 a 4030 98/08', marca: 'Bepo', preco: 442.12, est: 0, cat: 'Cabine', tipos: ['caminhao'], mont: ['Ford'], anos: [1998, 2008], aplica: 'Ford Cargo 1998 a 2008', img: CDN + 'migration/6707357e4ef9046db9d65583042144960e2f9e08/6856a54d0b311.jpg', pos: ['Esquerdo'], vendas: 0 },
    { id: 70425, sku: '70425', nome: 'Graxa Rolamento Evora Lith Blue 1kg', marca: 'Evora', preco: 55.39, est: 12, cat: 'Lubrificantes', tipos: ['carro', 'picape', 'caminhao', 'van'], mont: [], anos: [], aplica: 'Rolamentos e chassi', img: CDN + 'migration/c3e19ffb2b44c7ae72c51118c074920d2deefa79/608c3416011dc.jpg', pos: [], vendas: 0 },
    { id: 83062, sku: '83062', nome: 'Placa Painel Comando Climatizador Bepo Revolution 12v/24v', marca: 'Bepo', preco: 173.08, est: 8, cat: 'Climatização', tipos: ['caminhao'], mont: ['Mercedes-Benz', 'Scania', 'Volvo', 'Volkswagen'], anos: [2010, 2026], aplica: 'Climatizador Bepo Revolution', img: CDN + 'uploads/produtos/foto/ondqsoqk/file.png', pos: [], vendas: 0 },
    { id: 1460, sku: '01460', nome: 'Pastilha de Freio Dianteira Mercedes-Benz 709 912', marca: 'Sermi', preco: 75.48, est: 2, cat: 'Freios', tipos: ['caminhao'], mont: ['Mercedes-Benz'], anos: [1987, 2012], aplica: 'Mercedes-Benz 709 e 912', img: CDN + 'migration/d37eb2e6a8d8a5c64834505e6bb73ae5113d0586/611ac672a56bb.jpg', pos: ['Dianteiro'], vendas: 0 },
    { id: 57230, sku: '57230', nome: 'Bomba d’Água Chevrolet Chevette Marajó Chevy 1976 em diante', marca: 'Indisa', preco: 156.87, est: 1, cat: 'Arrefecimento', tipos: ['carro', 'picape'], mont: ['Chevrolet'], anos: [1976, 1994], aplica: 'Chevette, Marajó e Chevy 500', img: CDN + 'migration/16bfb19d8c66643bf6b0610f33ebfdd215e53025/67addc69ef818.jpg', pos: [], vendas: 0 },
    { id: 71362, sku: '71362', nome: 'Kit Embreagem Dupla DSG Audi A1 A3 Golf Jetta 1.4 TFSI', marca: 'LuK', preco: 4444.74, est: 1, cat: 'Embreagem', tipos: ['carro'], mont: ['Audi', 'Volkswagen'], anos: [2010, 2020], aplica: 'Audi A1/A3, VW Golf e Jetta 1.4 TFSI', img: CDN + 'migration/8545e4bf143a36f347bd91790f318a57d2f9cf5e/656723697b178.jpg', pos: [], vendas: 0 },
    { id: 74740, sku: '74740', nome: 'Suporte Tanque Combustível 300L Mercedes-Benz Axor/Ônibus Esquerdo com Cinta', marca: 'Bepo', preco: 487.41, est: 1, cat: 'Tanques', tipos: ['caminhao'], mont: ['Mercedes-Benz'], anos: [2005, 2026], aplica: 'Mercedes-Benz Axor e ônibus', img: CDN + 'migration/aaf78cc14d3470e5ab41f7ae52c60d31806ae25c/63b889e735040.jpg', pos: ['Esquerdo'], vendas: 0 }
  ];

  const VEICULOS = {
    carro: { nome: 'Carro', mont: { Chevrolet: ['Onix', 'Prisma', 'Celta', 'Corsa', 'Chevette', 'Cruze'], Fiat: ['Uno', 'Palio', 'Argo', 'Mobi', 'Siena'], Ford: ['Ka', 'Fiesta', 'Focus', 'EcoSport'], Volkswagen: ['Gol', 'Polo', 'Golf', 'Jetta', 'Voyage', 'Fox'], Audi: ['A1', 'A3', 'A4'], Toyota: ['Corolla', 'Etios', 'Yaris'], Honda: ['Civic', 'City', 'Fit', 'HR-V'], Hyundai: ['HB20', 'Creta'] } },
    van: { nome: 'Van', mont: { 'Mercedes-Benz': ['Sprinter 313', 'Sprinter 415', 'Sprinter 515'], Renault: ['Master'], Fiat: ['Ducato'], Iveco: ['Daily'], Peugeot: ['Boxer'] } },
    picape: { nome: 'Picape', mont: { Toyota: ['Hilux'], Chevrolet: ['S10', 'Montana'], Ford: ['Ranger', 'F-250'], Volkswagen: ['Amarok', 'Saveiro'], Mitsubishi: ['L200 Triton'], Fiat: ['Toro', 'Strada'] } },
    caminhao: { nome: 'Caminhão', mont: { 'Mercedes-Benz': ['Accelo', 'Atego', 'Axor', 'Actros', '709', '912', '1620', '1634'], Volvo: ['FH', 'FM', 'VM'], Scania: ['R 450', 'G 420', 'P 310'], Ford: ['Cargo 1722', 'Cargo 2428', 'Cargo 2429', 'Cargo 2622', 'Cargo 3132'], Volkswagen: ['Constellation', 'Delivery', 'Worker'], Iveco: ['Tector', 'Daily', 'Stralis'], DAF: ['XF', 'CF'] } },
    onibus: { nome: 'Ônibus', mont: {} },
    carreta: { nome: 'Carreta', mont: {} },
    moto: { nome: 'Moto', mont: {} }
  };

  const LOJAS = [
    { nome: 'Cravinhos', cidade: 'Cravinhos', tag: 'Matriz', zap: '5516994017495', lat: -21.340, lng: -47.729, end: 'R. Hilário Pessarelo, 97, Cravinhos - SP, 14140-000', fone: '16 3951-9191', foto: 'https://cdn.shoppub.io/cdn-cgi/image/w=700,q=80,f=auto/sermi/media/filer_public/36/af/36af1fab-ee2b-421a-883a-1fea0910d73f/sermi_pecas_-_cravinhos.jpg' },
    { nome: 'Cravinhos Centro', cidade: 'Cravinhos', zap: '5516991767293', lat: -21.338, lng: -47.732, end: 'Rua XV de Novembro, 1068, Centro, Cravinhos - SP, 14140-000', fone: '16 3951-9192', foto: 'https://cdn.shoppub.io/cdn-cgi/image/w=700,q=80,f=auto/sermi/media/filer_public/38/c0/38c0c268-cd23-4cb7-b27d-205fa5d0b3c4/sermi_pecas_-_loja_2_-__rua_xv_de_novembro_1068.jpg' },
    { nome: 'Tambaú', cidade: 'Tambaú', zap: '5519991911812', lat: -21.705, lng: -47.274, end: 'Av. José Gatto, 1845, Tambaú - SP, 13710-000', fone: '(19) 3673-4676', foto: 'https://cdn.shoppub.io/cdn-cgi/image/w=700,q=80,f=auto/sermi/media/filer_public/c8/be/c8be938a-6021-4aa7-9fd9-7eb595c492d9/sermi_pecas_-_tambau.jpg' },
    { nome: 'Santa Rosa de Viterbo', cidade: 'Santa Rosa de Viterbo', zap: '5516991795794', lat: -21.473, lng: -47.363, end: 'R. Luís Bigneli, 58, Jardim Primavera, Santa Rosa de Viterbo - SP, 14270-000', fone: '(16) 3954-7240', foto: 'https://cdn.shoppub.io/cdn-cgi/image/w=700,q=80,f=auto/sermi/media/filer_public/ce/50/ce504941-ca42-4120-853d-b75864c6b144/sermi_pecas_-_santa_rosa_de_viterbo.jpg' },
    { nome: 'Araraquara', cidade: 'Araraquara', zap: '5516994017930', lat: -21.794, lng: -48.176, end: 'Rua Maurício Galli, 3385, Jd. Imperador, Araraquara - SP, 14806-245', fone: '(16) 3357-1771', foto: 'https://cdn.shoppub.io/cdn-cgi/image/w=700,q=80,f=auto/sermi/media/filer_public/9a/02/9a0210fd-e639-4fee-80ad-d115dff52554/sermi_pecas_-_araraquara.jpg' },
    { nome: 'Centro de Distribuição', cidade: 'Cravinhos', cd: true, zap: '5516994017495', lat: -21.340, lng: -47.729, end: 'R. Hilário Pessarelo, 97, Cravinhos - SP, 14140-000', fone: '16 3951-9191', foto: 'https://cdn.shoppub.io/cdn-cgi/image/w=700,q=80,f=auto/sermi/media/filer_public/f0/ab/f0ab6836-d21c-4518-bc8d-4c3baa61ddde/sermi_pecas_-_centro_distribuicao.jpg' }
  ];
  const lojaAlt = (l) => l.cd ? 'Fachada do Centro de Distribuição da Sermi em Cravinhos' : 'Fachada da loja Sermi em ' + l.nome;
  const lojaZap = (l) => `https://wa.me/${l.zap}?text=${encodeURIComponent('Olá! Vim pelo site e quero falar com ' + (l.cd ? 'o Centro de Distribuição' : 'a loja de ' + l.nome) + '.')}`;
  const ZAP = 'https://wa.me/5516994017495';
  const mapa = (e) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Sermi Auto Peças ' + e);

  /* cartões das lojas mais o convite do WhatsApp (início e Quem somos) */
  const cartoesLojas = () => LOJAS.map(l => `<article class="loja">
    <img class="loja-foto" src="${l.foto}" alt="${lojaAlt(l)}" loading="lazy">
    <div class="loja-info">
      <h3>${l.nome}${l.tag ? `<span class="tag">${l.tag}</span>` : ''}</h3>
      <p>${ic('pin')}<span>${l.end}</span></p>
      <p>${ic('fone')}<a href="tel:+55${l.fone.replace(/\D/g, '')}">${l.fone}</a></p>
      <div class="loja-acoes"><a class="btn btn-contorno" href="${mapa(l.end)}" target="_blank" rel="noopener">${ic('pin')}Como chegar</a><a class="btn btn-zap" href="${lojaZap(l)}" target="_blank" rel="noopener">${ic('conversa')}WhatsApp</a></div>
    </div>
  </article>`).join('') + `<article class="loja loja-cta">
    <div class="loja-info">
      <h3>Não sabe qual peça pedir?</h3>
      <p>Mande o modelo, o ano ou uma foto da peça antiga. Um vendedor responde e separa na loja mais perto de você.</p>
      <div class="loja-acoes"><a class="btn btn-claro" href="${ZAP}" target="_blank" rel="noopener">${ic('conversa')}Chamar no WhatsApp</a></div>
    </div>
    <img class="cta-foto" src="assets/fotos/mecanico.webp" alt="Mecânico mostrando uma lista de peças a um cliente, com um caminhão ao fundo" width="1000" height="667" loading="lazy">
  </article>`;

  /* texto do catálogo dentro de atributo: aspas no nome (4") não podem fechar o atributo */
  const attr = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const estoqueTxt = (n) => n <= 0 ? '<span class="estoque sem">Sem estoque</span>' : n <= 2 ? `<span class="estoque baixo">${n === 1 ? "Última unidade" : "Últimas " + n + " unidades"}</span>` : '<span class="estoque">Em estoque</span>';

  /* Catálogo completo (assets/catalogo.js): monta os produtos e troca as montadoras e modelos do seletor pelos que existem de verdade */
  const ordem = (a, b) => a.localeCompare(b, 'pt-BR', { numeric: true });
  function completo(m) {
    const K = window.SERMI_CATALOGO;
    if (!K) return;
    const F = window.SERMI_FICHAS = window.SERMI_FICHAS || {}, mini = K.cdn.replace('w=1000,h=1000', 'w=400,h=400');
    K.p.forEach(([id, sku, nome, marca, preco, cheio, est, cats, subs, foto, tipos, pos, uni, veic]) => {
      const v = veic.map(([i, ...a]) => ({ mont: K.modelos[i][0], mod: K.modelos[i][1], tipo: K.modelos[i][2], anos: a }));
      const p = { vendas: 0, aplica: '', nome, marca, img: foto ? mini + foto : 'assets/logo-sermi.svg', ...m.get(id), id, sku, preco, est, cat: cats[0], cats, subs, tipos, pos, uni: !!uni, veic: v };
      p.mont = [...new Set(v.map(x => x.mont))];
      m.set(id, p);
      if (!F[id]) F[id] = { sku, est, cheio, fotos: foto ? [K.cdn + foto] : [], desc: '', parte: id % K.partes };
      else {
        Object.assign(F[id], { est, cheio }); /* o catálogo pode ser relido com a página aberta */
        if (!F[id].desc) F[id].parte = id % K.partes; /* ficha fixa sem texto: a descrição vem do catálogo */
      }
    });
    Object.values(VEICULOS).forEach(v => { v.mont = {}; });
    K.modelos.forEach(([mt, md, t]) => { if (!VEICULOS[t]) return; const l = VEICULOS[t].mont[mt] = VEICULOS[t].mont[mt] || []; if (md) l.push(md); });
    Object.values(VEICULOS).forEach(v => { v.mont = Object.fromEntries(Object.keys(v.mont).sort(ordem).map(k => [k, v.mont[k].sort(ordem)])); });
  }

  /* ---------------- Compatibilidade ----------------
     Regra única do site. "Universal" vale só entre veículos do mesmo tipo e do mesmo combustível: roda de caminhão não serve em carro. */
  const tiposDe = (mont, mod) => Object.keys(VEICULOS).filter((t) => VEICULOS[t].mont[mont] && (!mod || VEICULOS[t].mont[mont].includes(mod)));
  const porte = (t) => t === 'moto' ? 'moto' : ['caminhao', 'onibus', 'carreta'].includes(t) ? 'pesado' : 'leve';
  /* van e picape que usam mecânica de caminhão */
  const LEVE_COM_PECA_PESADA = ['Sprinter', 'MB 180D', 'Daily', 'F-250', 'F-350', 'F-1000', 'Marruá', 'D10', 'D20', 'Silverado'];
  /* carro a diesel é exceção no Brasil; estas picapes e vans pequenas só existem a gasolina, etanol ou flex. Na dúvida, o modelo fica de fora e a peça aparece */
  const CARRO_DIESEL = ['Compass', 'Renegade', 'Cherokee', 'Pajero', 'Sorento', 'Sportage', 'Carnival', 'Santa Fe', 'TrailBlazer', 'Blazer', 'Veraneio', 'Bonanza', 'Land Cruiser Prado', 'X-Terra', 'Vitara'];
  const SO_FLEX = ['Strada', 'Saveiro', 'Montana', 'Courier', 'Pampa', 'Hoggar', 'Oroch', 'Corsa Pick-up', 'Chevy 500', 'Doblò', 'Space Van'];
  const combustivel = (nome) => /diesel|\bs-?10\b|\bdpf\b|\bd600\b|delvac|brutus|top turbo|max turbo|\bc[ik]-?4\b/i.test(nome) ? 'diesel' : /gasolina|etanol|[aá]lcool|\balc\b|\bflex\b|clean gas|fuel special/i.test(nome) ? 'flex' : '';
  function universalServe(p, { tipo, mont, mod }) {
    const soMoto = p.tipos.length === 1 && p.tipos[0] === 'moto';
    if (!tipo && !mont) return !soMoto;
    let ts = tipo ? [tipo] : tiposDe(mont, mod);
    if (!tipo && !mod && ts.some((t) => t !== 'moto')) ts = ts.filter((t) => t !== 'moto'); /* Honda sem modelo: carro */
    if (mod) {
      const c = combustivel(p.nome);
      if (c === 'diesel' && (ts.every((t) => t === 'carro') && !CARRO_DIESEL.includes(mod) || SO_FLEX.includes(mod))) return false;
      if (c === 'flex' && ts.every((t) => porte(t) === 'pesado') && mod !== 'C60') return false;
      if (ts.some((t) => t === 'picape' || t === 'van')) ts = [...ts, 'carro']; /* óleo e limpeza de carro também são de picape e van */
    }
    return p.tipos.some((t) => ts.includes(t));
  }
  /* peça que só informa a montadora: de caminhão VW não vai para Gol */
  const mesmoPorte = (tipos, mont, mod) => !tipos.length || LEVE_COM_PECA_PESADA.includes(mod) || tiposDe(mont, mod).some((t) => tipos.some((x) => porte(x) === porte(t)));
  const mesmoTipo = (a, b) => a.tipos.some((t) => b.tipos.includes(t));

  /* Mais vendidos de verdade (assets/vendidos.js): a ordem vem do ERP. O selo fica nos 20 primeiros */
  const VENDIDOS = () => (window.SERMI_VENDIDOS || {}).ordem || [];

  /* Todos os produtos, sem repetir (o id é o código Sermi). Sem o catálogo completo na página, fica só a amostra */
  let lista;
  function catalogo() {
    if (lista) return lista;
    const m = new Map();
    const vitrines = Object.entries(window.SERMI_VITRINES || {}).flatMap(([cat, l]) => l.map(p => ({ ...p, cat })));
    [...PRODUTOS, ...vitrines, ...(window.SERMI_EXTRAS || []), ...((window.SERMI_VENDIDOS || {}).vitrine || [])].forEach(p => { if (!m.has(p.id)) m.set(p.id, { tipos: [], mont: [], anos: [], pos: [], vendas: 0, aplica: '', ...p }); });
    completo(m);
    /* catálogo em partes ainda incompleto: produto da loja que não veio nas partes baixadas fica de fora, em vez de aparecer com dado de amostra */
    const K = window.SERMI_CATALOGO;
    if (K && K.onde && !K.tudo) { const veio = new Set(K.p.map(l => l[0])); [...m.keys()].forEach(id => { if (id in K.onde && !veio.has(id)) m.delete(id); }); }
    VENDIDOS().forEach((id, i, l) => { if (m.has(id)) m.get(id).vendas = l.length - i; });
    return (lista = [...m.values()]);
  }

  /* Catálogo em partes (assets/catalogo/, gerado por shoppub/scripts/gerar_catalogo_partes.js): cada página baixa só o que usa.
     carrega({ deps: ['Freios'] }) = departamentos; ({ ids: [82798] }) = a parte de cada produto; ({ junto: true }) = sugestões do "Compre junto";
     carrega() = tudo; com novo: true, relê da loja em vez de usar o que já veio. Junta o que já veio, na ordem original, e refaz a lista. Parte que falhar fica de fora e é tentada de novo na próxima vez. */
  const PASTA = (AQUI || '').replace(/sermi\.js.*/, 'catalogo/'), VERSAO = ((AQUI || '').match(/\?.*/) || [''])[0];
  let indice;
  const partes = new Map();
  const pega = (f, novo) => fetch(PASTA + f + VERSAO, novo ? { cache: 'no-cache', signal: AbortSignal.timeout?.(20000) } : {}).then(r => { if (!r.ok) throw new Error(f); return r.json(); });
  const parte = (f, novo) => partes.get(f) || partes.set(f, pega(f, novo).catch(() => { partes.delete(f); return []; })).get(f);
  async function carrega(o) {
    const novo = !!(o && o.novo);
    if (novo) { indice = null; partes.clear(); }
    indice = indice || pega('indice.json', novo).catch((e) => { indice = null; throw e; });
    const I = await indice, n = o ? [...(o.deps || []).map(d => I.deps.indexOf(d)), ...(o.ids || []).map(id => I.onde[id])].filter(x => x >= 0) : I.deps.map((_, i) => i);
    await Promise.all([...new Set(n)].map(i => parte(`d${i}.json`, novo)).concat(o && o.junto ? [parte('junto.json')] : []));
    const linhas = new Map();
    for (const l of await Promise.all(partes.values())) l.forEach(x => linhas.set(x[0], x));
    window.SERMI_CATALOGO = { ...I, tudo: I.deps.every((_, i) => partes.has(`d${i}.json`)), p: [...linhas.keys()].sort((a, b) => a - b).map(i => linhas.get(i).slice(1)) };
    lista = null;
    return window.SERMI_CATALOGO;
  }

  /* lista guardada neste navegador. Se o texto estiver estragado, aproveita os itens que ainda dá para ler */
  function guardado(chave) {
    let t = '', l;
    try { t = localStorage.getItem(chave) || ''; } catch { /* navegador sem armazenamento */ }
    try { l = JSON.parse(t); } catch { l = (t.match(/\{[^{}]*\}/g) || []).flatMap(o => { try { return [JSON.parse(o)]; } catch { return []; } }); }
    return [].concat(l).filter(o => o && typeof o === 'object');
  }

  /* ---------------- Carrinho (fica só neste navegador) ---------------- */
  const CHAVE = 'sermi-carrinho';
  let semCatalogo = false; /* a última conferência não conseguiu baixar o catálogo */
  const carrinho = {
    /* só código e quantidade que valem; peça com a quantidade ilegível fica com 1, para não sumir */
    itens() {
      const m = new Map();
      guardado(CHAVE).forEach(o => {
        const id = Number(o.id), q = Number(o.qtd ?? NaN), qtd = Number.isFinite(q) ? Math.floor(q) : 1;
        if (Number.isInteger(id) && id > 0 && qtd > 0) m.set(id, (m.get(id) || 0) + qtd);
      });
      return [...m].map(([id, qtd]) => ({ id, qtd }));
    },
    /* toda peça guardada, com o que impede a compra em `falta`: 'carga' = os dados dela não baixaram; 'loja' = saiu da loja; 'estoque' = pediu mais do que há; '' = nada.
       Nenhuma some da lista: quem mostra ou fecha o pedido decide o que dizer. Com falta, `p` pode não existir */
    situacao() {
      const K = window.SERMI_CATALOGO;
      return carrinho.itens().map(i => {
        const p = catalogo().find(p => p.id === i.id), nome = p ? p.nome : 'Peça cód. ' + i.id;
        if (semCatalogo || !p && (!K || i.id in K.onde)) return { ...i, p, nome, falta: 'carga' };
        if (K && !(i.id in K.onde)) return { ...i, nome, falta: 'loja' }; /* mesmo que ainda esteja na amostra */
        return { ...i, p, nome, falta: i.qtd > p.est ? 'estoque' : '' };
      });
    },
    /* baixa os dados das peças do carrinho e devolve a situação; novo: relê o estoque e o preço da loja */
    async confere(novo) {
      const ids = () => carrinho.itens().map(i => i.id);
      let pedidos;
      try {
        do { pedidos = ids(); await carrega({ ids: pedidos, novo }); } while (ids().some(id => !pedidos.includes(id))); /* outra aba pode somar peça enquanto baixa */
        semCatalogo = false;
      } catch { semCatalogo = true; }
      return carrinho.situacao();
    },
    problema: (i) => ({
      carga: () => 'Não deu para carregar esta peça.',
      loja: () => 'Esta peça saiu da loja. Remova para finalizar.',
      estoque: () => i.p.est < 1 ? 'Sem estoque. Remova para finalizar.' : `${i.p.est === 1 ? 'Só temos 1 unidade' : `Só temos ${i.p.est} unidades`}, e você pediu ${i.qtd}.`
    })[i.falta]?.() || '',
    /* itens, total no Pix e total cheio (cartão). Produto sem ficha conta pelo preço do Pix */
    totais(l) {
      const F = window.SERMI_FICHAS || {}, soma = (f) => l.reduce((t, i) => t + f(i) * i.qtd, 0);
      return { n: soma(() => 1), pix: soma((i) => i.p.preco), cheio: soma((i) => F[i.id] ? F[i.id].cheio : i.p.preco) };
    },
    grava(l) { try { localStorage.setItem(CHAVE, JSON.stringify(l)); } catch { /* navegador sem armazenamento */ } carrinho.conta(); },
    /* troca a quantidade no carrinho gravado; false = outra aba já tirou a peça */
    muda(id, nova) {
      const l = carrinho.itens(), i = l.find(x => x.id === id);
      if (!i) return false;
      i.qtd = Math.max(1, nova(i.qtd));
      carrinho.grava(l);
      return true;
    },
    /* "Comprar de novo": põe a quantidade do pedido, sem cortar. O que passar do estoque é avisado na página do carrinho */
    repoe(pecas) {
      const l = carrinho.itens();
      pecas.forEach(({ id, qtd }) => { const i = l.find(x => x.id === id); if (i) i.qtd += qtd; else l.push({ id, qtd }); });
      carrinho.grava(l);
    },
    soma(id, n = 1) {
      const p = catalogo().find(x => x.id === id);
      if (!p) return;
      if (p.est < 1) return aviso(`${p.nome} está sem estoque.`);
      const l = carrinho.itens(), i = l.find(x => x.id === id), antes = i ? i.qtd : 0, qtd = Math.min(p.est, antes + n);
      if (i) i.qtd = qtd; else l.push({ id, qtd });
      carrinho.grava(l);
      gaveta.abre(id, qtd - antes < n ? `Só temos ${p.est} em estoque desta peça.` : 'Peça adicionada ao carrinho.');
    },
    conta() {
      const n = carrinho.itens().reduce((t, x) => t + x.qtd, 0), a = document.querySelector('.topo .carrinho');
      if (!a) return;
      const q = a.querySelector('.qtd');
      q.hidden = !n; q.textContent = n;
      a.setAttribute('aria-label', n ? `Carrinho, ${n} ${n === 1 ? 'item' : 'itens'}` : 'Carrinho vazio');
    }
  };
  /* ---------------- Login de teste: guarda só "entrou", nenhum dado da pessoa ---------------- */
  const CLIENTE = { nome: 'Cliente Exemplo', email: 'cliente@exemplo.com.br', cpf: '***.456.789-**', fone: '(16) 99999-0000' };
  const conta = {
    ativa() { try { return localStorage.getItem('sermi-conta') === '1'; } catch { return false; } },
    entra() { try { localStorage.setItem('sermi-conta', '1'); } catch { /* navegador sem armazenamento */ } },
    sai() { try { localStorage.removeItem('sermi-conta'); } catch { /* navegador sem armazenamento */ } }
  };
  let tAviso;
  function aviso(texto) {
    let a = document.querySelector('.aviso-carrinho');
    if (!a) { a = document.createElement('div'); a.className = 'aviso-carrinho'; a.setAttribute('role', 'status'); document.body.append(a); }
    a.innerHTML = `${ic('info')}<span></span>`;
    a.querySelector('span').textContent = texto;
    clearTimeout(tAviso); tAviso = setTimeout(() => a.remove(), 5000);
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-comprar]'); if (b) carrinho.soma(Number(b.dataset.comprar)); });

  /* script da página que não baixou: troca o conteúdo por um aviso, em vez de deixar a tela vazia ou pela metade.
     pedidos.js e conta.js também são obrigatórios nas páginas que os usam */
  addEventListener('error', e => {
    const src = e.target.tagName === 'SCRIPT' ? e.target.src : '';
    if (/\/(paginas\/|pedidos\.js)/.test(src)) falha();
    /* sem conta.js ninguém confere os campos. No Suporte só o formulário sai; o resto da página não depende dele */
    if (/\/conta\.js/.test(src) && document.querySelector('form[data-conta]')) falha(document.getElementById('fale') || undefined);
  }, true);
  function falha(m = document.querySelector('main')) {
    document.documentElement.classList.remove('abrindo');
    m.innerHTML = `<div class="container"><div class="vazio" role="alert" style="margin-block:3rem">${ic('info')}<h1>Não deu para carregar esta página</h1><p>Confira sua internet e recarregue.</p><button class="btn btn-primario" type="button">Recarregar</button></div></div>`;
    m.querySelector('button').addEventListener('click', () => location.reload());
  }

  /* ---------------- Carrinho lateral: abre ao adicionar e ao tocar no carrinho do topo ---------------- */
  const gaveta = (() => {
    let d, novo;
    const SAIU = 'Esta peça já tinha saído do carrinho.';
    const falta = () => carrinho.itens().some(i => !catalogo().some(p => p.id === i.id) || !(window.SERMI_FICHAS || {})[i.id]);
    /* página sem o catálogo completo: baixa só quando o carrinho tem peça que ela não conhece */
    const prepara = () => !falta() ? Promise.resolve() : carrega({ ids: carrinho.itens().map(i => i.id) });
    function cria() {
      d = document.createElement('dialog');
      d.className = 'gc'; d.setAttribute('aria-labelledby', 'gc-titulo');
      d.innerHTML = `<div class="gc-dentro">
        <div class="gc-topo"><h2 id="gc-titulo">Carrinho</h2><button class="gc-fecha" type="button" aria-label="Fechar carrinho">${ic('x')}</button></div>
        <p class="gc-aviso" role="status"></p>
        <div class="gc-corpo"></div>
      </div>`;
      document.body.append(d);
      d.addEventListener('click', async e => {
        if (e.target === d || e.target.closest('.gc-fecha, .gc-segue')) return d.close();
        const li = e.target.closest('.gc-item'), muda = e.target.closest('[data-muda]');
        if (!li || !muda && !e.target.closest('.ca-tirar')) return;
        const id = Number(li.dataset.id);
        let ok = true;
        if (muda) ok = carrinho.muda(id, q => q + Number(muda.dataset.muda)); else carrinho.grava(carrinho.itens().filter(i => i.id !== id));
        diz(!ok ? SAIU : muda ? '' : 'Peça removida.');
        if (falta()) await prepara().catch(() => {}); /* outra aba somou peça que esta página ainda não baixou */
        desenha();
        (muda && d.querySelector(`[data-id="${id}"] [data-muda="${muda.dataset.muda}"]:not(:disabled)`) || d.querySelector('.gc-fecha')).focus();
      });
      d.addEventListener('close', () => { document.documentElement.style.paddingRight = ''; });
    }
    const diz = (t) => { d.querySelector('.gc-aviso').textContent = t; };
    const falhou = () => { d.querySelector('.gc-corpo').innerHTML = '<div class="gc-vazio"><p>Não deu para carregar o carrinho aqui.</p><a class="btn btn-primario" href="carrinho.html">Abrir a página do carrinho</a></div>'; };
    function linha(i) {
      const { p, qtd, nome } = i, erro = carrinho.problema(i);
      return `<li class="gc-item" data-id="${i.id}">
          <img src="${p ? p.img : 'assets/logo-sermi.svg'}" alt="" width="72" height="72">
          <div>${p ? `<a class="ca-nome" href="produto.html?id=${p.id}">${nome}</a>
            <div class="gc-linha"><div class="qtd"><button type="button" data-muda="-1" aria-label="Diminuir quantidade de ${attr(nome)}"${qtd < 2 ? ' disabled' : ''}>−</button><span>${qtd}</span><button type="button" data-muda="1" aria-label="Aumentar quantidade de ${attr(nome)}"${qtd >= p.est ? ' disabled' : ''}>+</button></div><strong>${brl(p.preco * qtd)}</strong></div>` : `<span class="ca-nome">${nome}</span>`}
            ${erro ? `<p class="ct-erro">${erro}</p>` : ''}<button class="ca-tirar" type="button" aria-label="Remover ${attr(nome)}">Remover</button>
          </div></li>`;
    }
    function desenha() {
      const corpo = d.querySelector('.gc-corpo');
      const l = carrinho.situacao().sort((a, b) => (b.id === novo) - (a.id === novo));
      if (l.some(i => i.falta === 'carga')) return falhou();
      const { n, pix, cheio } = carrinho.totais(l.filter(i => i.p)), preso = l.some(i => i.falta);
      d.querySelector('#gc-titulo').textContent = n ? `Carrinho (${n})` : 'Carrinho';
      if (!l.length) {
        corpo.innerHTML = `<div class="gc-vazio">${ic('carrinho')}<strong>Seu carrinho está vazio</strong><p>Busque pelo nome da peça ou escolha um departamento.</p><a class="btn btn-primario" href="categoria.html">Ver peças</a></div>`;
        return;
      }
      corpo.innerHTML = `<ul class="gc-itens">${l.map(linha).join('')}</ul>
        <div class="gc-fim">
          <p class="gc-total"><span>Total no Pix</span><strong>${brl(pix)}</strong></p>
          <p class="gc-cartao">No cartão, ${brl(cheio)} em até 6x sem juros. Frete calculado pelo CEP.</p>
          ${preso ? '<a class="btn btn-primario" href="carrinho.html">Ajustar no carrinho</a>' : '<a class="btn btn-primario" href="finalizar.html">Finalizar compra</a>'}
          <div class="gc-outros"><a class="btn btn-contorno" href="carrinho.html">Ver carrinho</a><button class="btn btn-contorno gc-segue" type="button">Continuar comprando</button></div>
        </div>`;
    }
    return {
      abre(id, texto = '') {
        if (!d) cria();
        novo = id;
        diz(texto);
        if (!d.open) {
          /* a barra de rolagem some com a gaveta aberta: compensa a largura para a página não pular */
          document.documentElement.style.paddingRight = innerWidth - document.documentElement.clientWidth + 'px';
          d.showModal();
        }
        if (falta() && !window.SERMI_CATALOGO) d.querySelector('.gc-corpo').innerHTML = '<p class="gc-espera">Carregando seu carrinho...</p>';
        prepara().then(desenha, falhou);
      }
    };
  })();

  function card(p, compat, ja) { /* ja: está na primeira tela, carrega a foto na hora */
    const etq = [];
    if (compat) etq.push(`<span class="etiqueta ${compat.ok ? 'etiqueta-verde' : 'etiqueta-clara'}">${compat.texto}</span>`);
    if (VENDIDOS().slice(0, 20).includes(p.id)) etq.push('<span class="etiqueta etiqueta-vermelha">Mais vendido</span>');
    if (p.tipos.length === 1 && !compat) etq.push(`<span class="etiqueta etiqueta-clara">${VEICULOS[p.tipos[0]].nome}</span>`);
    return `<li><article class="produto">
      <a class="produto-foto" href="produto.html?id=${p.id}" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt="" ${ja ? 'fetchpriority="high"' : 'loading="lazy"'} width="300" height="300"><span class="etiquetas">${etq.join('')}</span></a>
      <div class="produto-info">
        <span class="produto-marca">${p.marca}</span>
        <h3 class="produto-nome"><a href="produto.html?id=${p.id}">${p.nome}</a></h3>
        ${p.aplica ? `<span class="produto-aplica">${ic('carroIcone')}${p.aplica}</span>` : ''}
        <span class="produto-preco">${brl(p.preco)}</span>
        ${estoqueTxt(p.est)}
        ${p.est > 0 ? `<button class="btn btn-primario" type="button" data-comprar="${p.id}">Adicionar</button>` : '<button class="btn btn-primario" type="button" disabled>Esgotado</button>'}
      </div></article></li>`;
  }

  /* ---------------- Cabeçalho e rodapé ---------------- */
  function cabecalho() {
    const alvo = document.getElementById('topo');
    if (!alvo) return;
    alvo.outerHTML = `<header class="topo">
      <div class="container topo-linha">
        <a class="logo" href="index.html" aria-label="Sermi Auto Peças, página inicial"><img src="assets/logo-sermi.svg" alt="Sermi Auto Peças" width="150" height="63"></a>
        <form class="busca" role="search" action="categoria.html">
          <label class="sr-only" for="q">Buscar peças</label>
          <input id="q" name="q" type="search" placeholder="Buscar" autocomplete="off">
          <button type="submit" aria-label="Buscar">${ic('busca')}</button>
        </form>
        <div class="acoes">
          ${conta.ativa()
            ? `<a class="entrar" href="conta.html" aria-label="Minha conta"><span class="bola">${ic('usuario')}</span><span><small>Olá, ${CLIENTE.nome.split(' ')[0]}</small><strong>Minha conta</strong></span></a>`
            : `<a class="entrar" href="entrar.html" aria-label="Entrar ou cadastrar"><span class="bola">${ic('usuario')}</span><span><small>Olá! Faça seu</small><strong>Entrar / Cadastrar</strong></span></a>`}
          <a class="carrinho" href="carrinho.html" aria-label="Carrinho">${ic('carrinho')}<span class="qtd" hidden></span></a>
          <a class="suporte" href="suporte.html" aria-label="Suporte" title="Suporte">${ic('suporte')}</a>
        </div>
      </div>
      <nav class="menu" aria-label="Departamentos">
        <div class="container"><ul>
          <li><a class="todos" href="categoria.html">${ic('menu')}Todos os departamentos</a></li>
          <li><a href="categoria.html?cat=Lubrificantes">Lubrificantes</a></li>
          <li><a href="categoria.html?cat=Aditivos">Aditivos</a></li>
          <li><a href="categoria.html?cat=Motor">Motor</a></li>
          <li><a href="categoria.html?cat=Freios">Freios</a></li>
          <li><a href="categoria.html?cat=Arrefecimento">Arrefecimento</a></li>
          <li><a href="categoria.html?cat=Direção">Direção</a></li>
          <li><a href="categoria.html?cat=Embreagem">Embreagem</a></li>
          <li><a href="categoria.html?cat=Cabine">Cabine</a></li>
          <li><a href="categoria.html?cat=Tanques">Tanques</a></li>
        </ul></div>
      </nav>
    </header>`;
    /* no carrinho e na finalização o botão segue como link: a página já mostra os itens */
    if (!['carrinho', 'finalizar'].includes(document.body.dataset.pagina)) document.querySelector('.topo .carrinho').addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault(); gaveta.abre();
    });
    /* o texto curto acompanha a largura, também ao girar o celular */
    const estreito = matchMedia('(max-width:40rem)'), dica = () => { document.getElementById('q').placeholder = estreito.matches ? 'Buscar' : 'Busque por peça, marca ou código'; };
    estreito.addEventListener('change', dica); dica();
    /* celular: a busca abre e fecha ao ganhar foco. O toque na lupa não pode mudar o foco, senão ela sai do lugar e o clique se perde; sem texto, a lupa abre a busca */
    const lupa = document.querySelector('.topo .busca button'), campo = document.getElementById('q');
    lupa.addEventListener('mousedown', e => { if (estreito.matches) e.preventDefault(); });
    lupa.addEventListener('click', e => { if (estreito.matches && !campo.value.trim()) { e.preventDefault(); campo.focus(); } });
  }

  function rodape() {
    const alvo = document.getElementById('rodape');
    if (!alvo) return;
    alvo.outerHTML = `<footer class="rodape">
      <div class="container rodape-topo">
        <a class="logo" href="index.html"><img src="assets/logo-sermi.svg" alt="Sermi Auto Peças" width="110" height="46"></a>
        <ul class="rodape-links">
          <li><a href="quem-somos.html">Quem somos</a></li>
          <li><a href="nossas-lojas.html">Nossas lojas</a></li>
          <li><a href="como-comprar.html">Como comprar</a></li>
          <li><a href="oficinas-e-frotistas.html">Oficinas e frotistas</a></li>
          <li><a href="prazos-e-entregas.html">Prazos e entregas</a></li>
          <li><a href="trocas-e-devolucoes.html">Trocas e devoluções</a></li>
          <li><a href="suporte.html#duvidas">Dúvidas frequentes</a></li>
          <li><a href="suporte.html">Suporte</a></li>
          <li><a href="privacidade.html">Privacidade</a></li>
        </ul>
        <div class="rodape-contato">
          <span>${ic('fone')}<a href="tel:+551639519191">16 3951-9191</a></span>
          <span>${ic('conversa')}<a href="${ZAP}">16 99401-7495</a></span>
        </div>
      </div>
      <div class="container rodape-base">
        <span>Seg. a sex., 8h às 18h.<br>contato@sermi.com.br</span>
        <span class="selos"><span class="selo-seg">${ic('cadeado')}Site seguro</span><span class="selo-seg">${ic('escudo')}Compra protegida</span></span>
        <span>Sermi Auto Peças LTDA, desde 1988<br>CNPJ 58.419.227/0001-56, Cravinhos - SP</span>
      </div>
    </footer>
    <aside aria-label="Atendimento"><a class="zap-flutuante" href="${ZAP}" aria-label="Falar no WhatsApp">${ic('conversa', '')}</a></aside>`;
  }


  /* ---------------- Avaliações do Google (texto literal do Google, consulta 14/12/2026) ---------------- */
  const GOOGLE_SVG = '<svg class="logo-google" viewBox="0 0 48 48" aria-hidden="true"><path class="g-amarelo" d="M43.6 20.1H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path class="g-vermelho" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path class="g-verde" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path class="g-azul" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>';
  const AVALIACOES = [
    { nome: 'Ingrid Barreto', texto: 'A primeira foi um jogo de porcas centralizadora que não estava conseguindo achar em lugar nenhum perto de mim, a segunda foi um kit embreagem para caminhão. […] Toda vez que eu preciso de algo para meu caminhão acho aqui.' },
    { nome: 'Antônio Maria Coutinho', texto: 'Já é a terceira compra que faço a distância (resido em Santa Catarina) e foi atendida plenamente.' },
    { nome: 'Alexandre Pasquini', texto: 'Envio super rápido, com excelente pós venda.' }
  ];
  const GOOGLE_LINK = 'https://share.google/IBtFHIB51m0q24mQ3';
  function avaliacoes() {
    document.querySelectorAll('[data-avaliacoes]').forEach(alvo => {
      const selo = alvo.dataset.avaliacoes === 'selo';
      alvo.innerHTML = `<div class="container">
        <div class="secao-cabeca qs-cabeca"><div><h2 id="t-confianca">Quem compra, volta</h2><p class="fonte-google">Avaliações de clientes no ${GOOGLE_SVG}<span>Google</span></p></div><a class="link-seta" href="${GOOGLE_LINK}" target="_blank" rel="noopener">Ver todas no Google</a></div>
        <div class="qs-confianca" data-swiper>${AVALIACOES.map((a, i) => `<figure class="qs-depo${i === 0 ? ' qs-depo-grande' : ''}">
          <blockquote><p>${a.texto}</p></blockquote>
          <figcaption><span class="depo-autor"><span class="depo-avatar" aria-hidden="true">${a.nome.split(' ').filter((p, k, l) => k === 0 || k === l.length - 1).map(p => p[0]).join('')}</span><span><strong>${a.nome}</strong><small>Avaliação no Google</small></span></span>${GOOGLE_SVG}</figcaption>
        </figure>`).join('')}</div>${selo ? `<div class="qs-selos"><div class="qs-selo">
          <span class="selo-medalha"><img src="https://cdn.shoppub.io/sermi/media/filer_public/e5/9f/e59fd9a1-8dc7-4c02-8572-2985484c28c4/sermi_mercadolider_platinum.png" alt="Selo MercadoLíder Platinum" width="395" height="251" loading="lazy"></span>
          <p><strong>MercadoLíder Platinum</strong>Mais de 10 mil vendas no Mercado Livre.</p>
          <a class="link-seta" href="https://www.mercadolivre.com.br/pagina/sermipecas" target="_blank" rel="noopener">Ver a loja no Mercado Livre</a>
        </div><div class="qs-selo">
          <svg class="selo-shopee" viewBox="0 0 24 24" role="img" aria-label="Shopee"><path d="M15.9414 17.9633c.229-1.879-.981-3.077-4.1758-4.0969-1.548-.528-2.277-1.22-2.26-2.1719.065-1.056 1.048-1.825 2.352-1.85a5.2898 5.2898 0 0 1 2.8838.89c.116.072.197.06.263-.039.09-.145.315-.494.39-.62.051-.081.061-.187-.068-.281-.185-.1369-.704-.4149-.983-.5319a6.4697 6.4697 0 0 0-2.5118-.514c-1.909.008-3.4129 1.215-3.5389 2.826-.082 1.1629.494 2.1078 1.73 2.8278.262.152 1.6799.716 2.2438.892 1.774.552 2.695 1.5419 2.478 2.6969-.197 1.047-1.299 1.7239-2.818 1.7439-1.2039-.046-2.2878-.537-3.1278-1.19l-.141-.11c-.104-.08-.218-.075-.287.03-.05.077-.376.547-.458.67-.077.108-.035.168.045.234.35.293.817.613 1.134.775a6.7097 6.7097 0 0 0 2.8289.727 4.9048 4.9048 0 0 0 2.0759-.354c1.095-.465 1.8029-1.394 1.9449-2.554zM11.9986 1.4009c-2.068 0-3.7539 1.95-3.8329 4.3899h7.6657c-.08-2.44-1.765-4.3899-3.8328-4.3899zm7.8516 22.5981-.08.001-15.7843-.002c-1.074-.04-1.863-.91-1.971-1.991l-.01-.195L1.298 6.2858a.459.459 0 0 1 .45-.494h4.9748C6.8448 2.568 9.1607 0 11.9996 0c2.8388 0 5.1537 2.5689 5.2757 5.7898h4.9678a.459.459 0 0 1 .458.483l-.773 15.5883-.007.131c-.094 1.094-.979 1.9769-2.0709 2.0059z"/></svg>
          <p><strong>Loja Oficial na Shopee</strong>Compre nossas peças também pela Shopee.</p>
          <a class="link-seta" href="https://shopee.com.br/sermi_auto_pecas" target="_blank" rel="noopener">Ver a loja na Shopee</a>
        </div></div>` : ''}
      </div>`;
    });
  }

  /* ---------------- Carrossel ---------------- */
  function carrossel(raiz) {
    const trilho = raiz.querySelector('.trilho');
    const slides = [...trilho.children];
    const pontos = raiz.querySelector('.pontos');
    let atual = 0, alvo = null, timer;
    slides.forEach((s, i) => {
      const b = document.createElement('button');
      b.className = 'ponto'; b.type = 'button'; b.setAttribute('aria-label', `Ir para o destaque ${i + 1}`);
      b.addEventListener('click', () => { ir(i); reinicia(); });
      pontos.appendChild(b);
    });
    function marca() {
      [...pontos.children].forEach((b, i) => b.setAttribute('aria-current', i === atual));
      raiz.classList.toggle('claro', slides[atual].classList.contains('slide-claro'));
    }
    function ir(i) { atual = (i + slides.length) % slides.length; alvo = atual; trilho.scrollTo({ left: trilho.clientWidth * atual }); marca(); }
    raiz.querySelector('[data-ant]').addEventListener('click', () => { ir(atual - 1); reinicia(); });
    raiz.querySelector('[data-prox]').addEventListener('click', () => { ir(atual + 1); reinicia(); });
    // alvo: slide pedido por botão. Até chegar nele a posição não é relida, senão o meio da animação conta como slide errado
    trilho.addEventListener('scroll', () => {
      if (alvo !== null) { if (Math.abs(trilho.scrollLeft - alvo * trilho.clientWidth) < 2) alvo = null; return; }
      const i = Math.round(trilho.scrollLeft / trilho.clientWidth); if (i !== atual) { atual = i; marca(); }
    }, { passive: true });
    ['pointerdown', 'touchstart', 'wheel'].forEach((e) => trilho.addEventListener(e, () => { alvo = null; }, { passive: true }));
    function reinicia() { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => ir(atual + 1), 6500); }
    raiz.addEventListener('mouseenter', () => clearInterval(timer));
    raiz.addEventListener('mouseleave', reinicia);
    raiz.addEventListener('focusin', () => clearInterval(timer));
    raiz.addEventListener('focusout', reinicia);
    marca(); reinicia();
  }

  /* ---------------- Faixa que desliza no celular: põe os pontos embaixo só quando há o que deslizar ---------------- */
  function swiper(faixa) {
    const pontos = document.createElement('div');
    pontos.className = 'pontos';
    faixa.after(pontos);
    const passo = () => faixa.clientWidth + (parseFloat(getComputedStyle(faixa).columnGap) || 0);
    const marca = () => { const i = Math.round(faixa.scrollLeft / passo()); [...pontos.children].forEach((b, k) => b.setAttribute('aria-current', k === i)); };
    function monta() {
      const n = faixa.scrollWidth > faixa.clientWidth + 8 ? Math.ceil((faixa.scrollWidth - 8) / passo()) : 0;
      pontos.hidden = n < 2;
      if (n < 2) faixa.removeAttribute('tabindex'); else faixa.tabIndex = 0; /* desliza também pelo teclado */
      if (pontos.children.length !== n) pontos.innerHTML = Array.from({ length: n }, (_, i) => `<button class="ponto" type="button" aria-label="Ir para a parte ${i + 1} de ${n}"></button>`).join('');
      marca();
    }
    pontos.addEventListener('click', e => { const i = [...pontos.children].indexOf(e.target); if (i >= 0) faixa.scrollTo({ left: i * passo(), behavior: 'smooth' }); });
    faixa.addEventListener('scroll', marca, { passive: true });
    new ResizeObserver(monta).observe(faixa);
    new MutationObserver(() => { faixa.scrollLeft = 0; monta(); }).observe(faixa, { childList: true });
    monta();
  }

  /* ---------------- Seletor de veículo (cascata) ---------------- */
  function cascata({ tipoInicial, montSel, modSel, anoDe, anoAte, aoMudar }) {
    let tipo = tipoInicial || '';
    const opc = (arr, ph) => `<option value="">${ph}</option>` + arr.map((v) => `<option>${v}</option>`).join('');
    function anos(sel, ph) { const a = []; for (let y = 2026; y >= 1960; y--) a.push(y); sel.innerHTML = opc(a, ph); }
    function preencheMont() {
      const m = tipo ? Object.keys(VEICULOS[tipo].mont) : [...new Set(Object.values(VEICULOS).flatMap((v) => Object.keys(v.mont)))].sort(ordem);
      montSel.innerHTML = opc(m, 'Montadora');
      modSel.innerHTML = opc([], 'Modelo'); modSel.disabled = true;
    }
    montSel.addEventListener('change', () => {
      const m = montSel.value;
      const mods = m ? (tipo ? VEICULOS[tipo].mont[m] || [] : [...new Set(Object.values(VEICULOS).flatMap((v) => v.mont[m] || []))].sort(ordem)) : [];
      modSel.innerHTML = opc(mods, 'Modelo'); modSel.disabled = !m;
      aoMudar && aoMudar();
    });
    modSel.addEventListener('change', () => aoMudar && aoMudar());
    if (anoDe) { anos(anoDe, anoAte ? 'De' : 'Ano'); anoDe.addEventListener('change', () => aoMudar && aoMudar()); }
    if (anoAte) { anos(anoAte, 'Até'); anoAte.addEventListener('change', () => aoMudar && aoMudar()); }
    preencheMont();
    return { setTipo(t) { tipo = t; preencheMont(); }, get tipo() { return tipo; } };
  }

  window.Sermi = { carrega, falha, guardado, aviso, attr, universalServe, mesmoPorte, mesmoTipo, catalogo, carrinho, conta, CLIENTE, ic, icones, veic, VEICULOS, LOJAS, cartoesLojas, lojaAlt, lojaZap, ZAP, mapa, brl, card, carrossel, cascata };
  cabecalho();
  carrinho.conta();
  rodape();
  avaliacoes();
  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-swiper]').forEach(swiper));
})();
