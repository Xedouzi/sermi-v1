/* Sermi: novo layout (mock). Cabeçalho, rodapé, dados e interações compartilhados. */
(function () {
  'use strict';

  /* ---------------- Ícones (traço único, 24px) ---------------- */
  const I = {
    busca: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    usuario: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    carrinho: '<path d="M3 4h2.2l2.3 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="17.5" cy="20" r="1.4"/>',
    suporte: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v5H5.500A1.500 1.500 0 0 1 4 17.500zM20 14h-3v5h1.500a1.500 1.500 0 0 0 1.500-1.500z"/><path d="M18.500 19c0 1.400-1.600 2-3.500 2h-2"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    entrega: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
    loja: '<path d="M4 10v10h16V10M3 6l1.5-3h15L21 6v1.5a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0V6"/><path d="M10 20v-5h4v5"/>',
    cartao: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
    conversa: '<path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.6A8 8 0 1 1 21 12z"/><path d="M9 11h.01M12 11h.01M15 11h.01"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.500 7.500l8.500 6 8.500-6"/>',
    fone: '<path d="M5 4h3.5l1.5 4.5-2.3 1.4a11 11 0 0 0 6.4 6.4l1.4-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z"/>',
    relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    escudo: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    cadeado: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    esq: '<path d="M15 5l-7 7 7 7"/>',
    dir: '<path d="M9 5l7 7-7 7"/>',
    filtro: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    sair: '<path d="M14 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8"/><path d="M10 12h11M17 8l4 4-4 4"/>',
    cookie: '<path d="M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4.500-4.500A4.500 4.500 0 0 1 12 3z"/><path d="M8.500 10h.01M8 15h.01M12.500 13h.01M15.500 16.500h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    caixa: '<path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5l9 4.5 9-4.5M12 12v9"/>',
    chave: '<path d="M14.5 4a5.5 5.5 0 0 0-5.2 7.3L3 17.6V21h3.4l.8-.8V18h2.2v-2.2h2.2l1.6-1.6A5.5 5.5 0 1 0 14.5 4z"/><circle cx="16" cy="8" r="1"/>',
    carroIcone: '<path d="M3 16v-3.5l2-1 2.5-4.2a2 2 0 0 1 1.7-1h5.6a2 2 0 0 1 1.7 1l2.5 4.2 2 1V16"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/>',
    garantia: '<circle cx="12" cy="9" r="6"/><path d="M8.5 13.8L7 21l5-2.5 5 2.5-1.5-7.2"/>',
    voltar: '<path d="M8 5L4 9l4 4"/><path d="M4 9h10.500a5.500 5.500 0 0 1 0 11H8"/>',
    ferramenta: '<path d="M14.700 6.300a1 1 0 0 0 0 1.400l1.600 1.600a1 1 0 0 0 1.400 0l3.770-3.770a6 6 0 0 1-7.940 7.940l-6.910 6.910a2.120 2.120 0 0 1-3-3l6.910-6.910a6 6 0 0 1 7.940-7.940l-3.760 3.760z"/>',
    trocar: '<path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/>',
    alerta: '<path d="M12 4l9.5 16h-19z"/><path d="M12 10v4M12 17h.01"/>'
  };
  const ic = (n, cls = 'icone') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

  /* Silhuetas de veículo (64x40, mesmo traço) */
  const V = {
    carro: '<path d="M4 28v-5.6c0-1 .7-1.8 1.6-2l7.6-1.6 6.6-6.4c.7-.6 1.6-1 2.6-1h15.3c1 0 2 .4 2.7 1.1l6.4 6.4 8.2 1.6c1 .2 1.7 1 1.7 2V28"/><path d="M4 28h9M24 28h16M51 28h9"/><circle cx="18.5" cy="28" r="5"/><circle cx="45.5" cy="28" r="5"/><path d="M20 18.4h25M31 11.4v7"/>',
    van: '<path d="M4 28V12.5C4 11.1 5.1 10 6.5 10H44c1 0 1.9.5 2.4 1.3l7.2 9.2 4.9 1.6c1 .3 1.5 1.1 1.5 2.1V28"/><path d="M45 11.5V21h9"/><path d="M28 10v18"/><circle cx="16" cy="29" r="5"/><circle cx="48" cy="29" r="5"/>',
    picape: '<path d="M4 28v-6.4c0-.9.6-1.6 1.4-1.8l8.6-2.2 6.4-6.8c.6-.5 1.3-.8 2.1-.8H33c.8 0 1.5.7 1.5 1.5V19H58c1.1 0 2 .9 2 2v7"/><path d="M4 28h7.5M22.5 28h18M51.5 28H60"/><circle cx="17" cy="28" r="5"/><circle cx="46" cy="28" r="5"/><path d="M34.5 19H19.5"/>',
    caminhao: '<path d="M22 28V8.5C22 7.7 22.7 7 23.5 7h34c.8 0 1.5.7 1.5 1.5V28"/><path d="M22 12h-8.3c-.5 0-1 .2-1.3.6L5.7 20.4c-.5.6-.7 1.3-.7 2V28h3.3"/><path d="M5 21h17"/><path d="M15.7 28h22.6M56.3 28H59"/><circle cx="12" cy="28" r="3.8"/><circle cx="42" cy="28" r="3.8"/><circle cx="52.5" cy="28" r="3.8"/>',
    onibus: '<path d="M4 28V10.5C4 9.1 5.1 8 6.500 8h49c1.500 0 2.700 1 2.900 2.500L60 21v7"/><path d="M4 28h6.500M20.500 28h22M52.500 28H60"/><path d="M4 19h55.500M15 8v11M26 8v11M37 8v11M48 8v11"/><circle cx="15.500" cy="28.500" r="4.600"/><circle cx="47.500" cy="28.500" r="4.600"/>',
    carreta: '<path d="M4 7h56v16H4z"/><path d="M15 7v16M26 7v16M37 7v16M48 7v16"/><path d="M14 23v5M52 23v3"/><circle cx="34" cy="29" r="3.800"/><circle cx="43.500" cy="29" r="3.800"/><circle cx="53" cy="29" r="3.800"/><path d="M11 32h6"/>',
    moto: '<circle cx="14" cy="27" r="7"/><circle cx="50" cy="27" r="7"/><path d="M14 27l9-11h14l5 11H26l-6-7"/><path d="M50 27L41 9h-6M37 16l6-3M17 14h9"/>'
  };
  const veic = (t, cls = '') => `<svg class="${cls}" viewBox="0 0 64 40" aria-hidden="true">${V[t]}</svg>`;

  /* Silhuetas de peças (64x64, preenchidas), decorativas: <span data-peca="vela"></span> */
  const PECAS = {
    engrenagem: '<path fill-rule="evenodd" d="M28.37 8.28L29.33 2.12L34.67 2.12L35.63 8.28L40.72 9.64L44.63 4.79L49.25 7.46L47.01 13.27L50.73 16.99L56.54 14.75L59.21 19.37L54.36 23.28L55.72 28.37L61.88 29.33L61.88 34.67L55.72 35.63L54.36 40.72L59.21 44.63L56.54 49.25L50.73 47.01L47.01 50.73L49.25 56.54L44.63 59.21L40.72 54.36L35.63 55.72L34.67 61.88L29.33 61.88L28.37 55.72L23.28 54.36L19.37 59.21L14.75 56.54L16.99 50.73L13.27 47.01L7.46 49.25L4.79 44.63L9.64 40.72L8.28 35.63L2.12 34.67L2.12 29.33L8.28 28.37L9.64 23.28L4.79 19.37L7.46 14.75L13.27 16.99L16.99 13.27L14.75 7.46L19.37 4.79L23.28 9.64ZM25.5 32a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0ZM28.4 17a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0ZM42.67 27.36a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0ZM37.22 44.14a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0ZM19.58 44.14a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0ZM14.13 27.36a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0Z"/>',
    vela: '<path d="M29.5 2h5a1 1 0 0 1 1 1v5h-7V3a1 1 0 0 1 1-1zM28 9.5h8l1 4H27zM26.800 15h10.400l.5 4H26.300zM26 20.500h12l1 9H25zM21.500 31h21a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-21a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1zM24 41.500h16V44H24zM25.500 45.500h13v2.200h-13zM25.500 49h13v2.200h-13zM25.500 52.500h13v2.200h-13zM30.700 55.500h2.600V58h-2.600zM36 55.500h2.500v6.300H30v-2h6z"/>',
    pistao: '<path fill-rule="evenodd" d="M15 5a2 2 0 0 1 2-2h30a2 2 0 0 1 2 2v3H15zM15 9.500h34V12H15zM15 13.500h34V16H15zM15 17.500h34V32a2 2 0 0 1-2 2h-7.500L37.300 46.200a9 9 0 1 1-10.600 0L24.500 34H17a2 2 0 0 1-2-2zM32 21a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9zM32 49a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9z"/>',
    disco: '<path fill-rule="evenodd" d="M3 32a29 29 0 1 0 58 0a29 29 0 1 0 -58 0ZM27 32a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM30.1 22a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM39.61 28.91a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM35.98 40.09a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM24.22 40.09a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM20.59 28.91a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM50.5 32a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM54.65 38.47a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM47.82 42a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM48.18 49.68a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM40.5 49.32a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM36.97 56.15a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM30.5 52a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM24.03 56.15a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM20.5 49.32a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM12.82 49.68a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM13.18 42a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM6.35 38.47a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM10.5 32a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM6.35 25.53a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM13.18 22a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM12.82 14.32a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM20.5 14.68a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM24.03 7.85a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM30.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM36.97 7.85a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM40.5 14.68a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM48.18 14.32a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM47.82 22a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM54.65 25.53a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0Z"/>',
    farol: '<path d="M34 12c14 0 25 8 25 20S48 52 34 52c-4 0-6-9-6-20s2-20 6-20zM4 16.500l19 3v4l-19-3zM4 26l18 1.300v4L4 30zM4 36l18-1.300v4L4 40zM4 46.500l19-4v4l-19 4z"/>'
  };
  const peca = (n, cls = 'peca') => `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true">${PECAS[n]}</svg>`;

  const ZAP_SVG = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.8 8.8 0 0 1-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.5 5.6 4.9 2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5 0-.2-.3-.3-.6-.5z"/></svg>';

  /* ---------------- Dados reais (base 14/12/2026) ---------------- */
  const CDN = 'https://cdn.shoppub.io/cdn-cgi/image/w=600,h=600,q=80,f=auto/sermi/media/';
  const PRODUTOS = [
    { id: 82798, sku: '82798', nome: 'Kit Coxim Dianteiro Motor Sup/Inf Ford Novo Cargo 1722 2428 2429 2622 3132 R9024', marca: 'Suporte Rei', preco: 119.62, est: 9, cat: 'Motor', tipos: ['caminhao'], mont: ['Ford'], anos: [2012, 2026], aplica: 'Ford Cargo 1722 a 3132', img: CDN + 'migration/4c1853d52dadd6a8ea6f1484a4d280ba69a84d20/68442d62386cc.jpg', pos: ['Dianteiro'], vendas: 0 },
    { id: 72069, sku: '72069', nome: 'Aditivo Bardahl Combustível Max S10 Diesel 500ml', marca: 'Bardahl', preco: 50.98, est: 899, cat: 'Aditivos', tipos: ['caminhao', 'picape', 'carro', 'van'], mont: [], anos: [], aplica: 'Motores a diesel S10', img: CDN + 'migration/e69535d699671893ee01fb98df0428edd6a48b51/667962673c003.jpg', pos: [], vendas: 0 },
    { id: 71911, sku: '71911', nome: 'Óleo Motor Mobil Delvac MX Power CI4 15W40 4L', marca: 'Mobil', preco: 189.06, est: 37, cat: 'Lubrificantes', tipos: ['picape', 'caminhao', 'van'], mont: [], anos: [], aplica: 'Diesel leve e pesado', img: CDN + 'uploads/produtos/foto/trcmxtjl/71911-1.png', pos: [], vendas: 0 },
    { id: 75371, sku: '75371', nome: 'Óleo Motor Lubrax Top Turbo Essencial 15W40 CI4 1L', marca: 'Lubrax', preco: 45.71, est: 8, cat: 'Lubrificantes', tipos: ['picape', 'caminhao', 'van'], mont: [], anos: [], aplica: 'Diesel turbo', img: CDN + 'uploads/produtos/foto/noejmvcl/75371-1.png', pos: [], vendas: 0 },
    { id: 78809, sku: '78809', nome: 'Roda Alumínio 22.5 Forjada Alto Brilho 10 Furos Polida Ext/Int', marca: 'Roadline', preco: 1529.5, est: 8, cat: 'Rodas de Caminhão', tipos: ['caminhao'], mont: ['Mercedes-Benz', 'Volvo', 'Scania', 'Volkswagen'], anos: [2000, 2026], aplica: 'Cubo 10 furos', img: CDN + 'migration/c826f30d2876fb6c440756ec6c8de84154971bc9/663b80c728269.jpg', pos: [], vendas: 0 },
    { id: 82730, sku: '82730', nome: 'Espelho Retrovisor Completo Lado Esquerdo Ford Cargo 1215 a 4030 98/08', marca: 'Bepo', preco: 442.12, est: 1, cat: 'Cabine', tipos: ['caminhao'], mont: ['Ford'], anos: [1998, 2008], aplica: 'Ford Cargo 1998 a 2008', img: CDN + 'migration/6707357e4ef9046db9d65583042144960e2f9e08/6856a54d0b311.jpg', pos: ['Esquerdo'], vendas: 0 },
    { id: 70425, sku: '70425', nome: 'Graxa Rolamento Evora Lith Blue 1kg', marca: 'Evora', preco: 55.39, est: 20, cat: 'Lubrificantes', tipos: ['carro', 'picape', 'caminhao', 'van'], mont: [], anos: [], aplica: 'Rolamentos e chassi', img: CDN + 'migration/c3e19ffb2b44c7ae72c51118c074920d2deefa79/608c3416011dc.jpg', pos: [], vendas: 0 },
    { id: 83062, sku: '83062', nome: 'Placa Painel Comando Climatizador Bepo Revolution 12v/24v', marca: 'Bepo', preco: 173.08, est: 12, cat: 'Climatização', tipos: ['caminhao'], mont: ['Mercedes-Benz', 'Scania', 'Volvo', 'Volkswagen'], anos: [2010, 2026], aplica: 'Climatizador Bepo Revolution', img: CDN + 'uploads/produtos/foto/ondqsoqk/file.png', pos: [], vendas: 0 },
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
      else if (!F[id].desc) F[id].parte = id % K.partes; /* ficha fixa sem texto: a descrição vem do catálogo */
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
    [...PRODUTOS, ...vitrines, ...(window.SERMI_EXTRAS || [])].forEach(p => { if (!m.has(p.id)) m.set(p.id, { tipos: [], mont: [], anos: [], pos: [], vendas: 0, aplica: '', ...p }); });
    completo(m);
    VENDIDOS().forEach((id, i, l) => { if (m.has(id)) m.get(id).vendas = l.length - i; });
    return (lista = [...m.values()]);
  }

  /* ---------------- Carrinho (fica só neste navegador) ---------------- */
  const CHAVE = 'sermi-carrinho';
  const carrinho = {
    itens() { try { return JSON.parse(localStorage.getItem(CHAVE)) || []; } catch { return []; } },
    lista() { return carrinho.itens().map(i => ({ ...i, p: catalogo().find(p => p.id === i.id) })).filter(i => i.p && i.qtd > 0); },
    grava(l) { try { localStorage.setItem(CHAVE, JSON.stringify(l)); } catch { /* navegador sem armazenamento */ } carrinho.conta(); },
    soma(id, n = 1) {
      const p = catalogo().find(x => x.id === id);
      if (!p) return;
      if (p.est < 1) return aviso(`${p.nome} está sem estoque.`);
      const l = carrinho.itens(), i = l.find(x => x.id === id);
      if (i) i.qtd = Math.min(p.est, i.qtd + n); else l.push({ id, qtd: Math.min(p.est, n) });
      carrinho.grava(l);
      aviso(`${p.nome} está no carrinho.`);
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
    a.innerHTML = `${ic('check')}<span></span><a href="carrinho.html">Ver carrinho</a>`;
    a.querySelector('span').textContent = texto;
    clearTimeout(tAviso); tAviso = setTimeout(() => a.remove(), 5000);
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-comprar]'); if (b) carrinho.soma(Number(b.dataset.comprar)); });

  function card(p, compat) {
    const etq = [];
    if (compat) etq.push(`<span class="etiqueta ${compat.ok ? 'etiqueta-verde' : 'etiqueta-clara'}">${compat.texto}</span>`);
    if (VENDIDOS().slice(0, 20).includes(p.id)) etq.push('<span class="etiqueta etiqueta-vermelha">Mais vendido</span>');
    if (p.tipos.length === 1 && !compat) etq.push(`<span class="etiqueta etiqueta-clara">${VEICULOS[p.tipos[0]].nome}</span>`);
    return `<li><article class="produto">
      <a class="produto-foto" href="produto.html?id=${p.id}" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt="" loading="lazy" width="300" height="300"><span class="etiquetas">${etq.join('')}</span></a>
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
    <a class="zap-flutuante" href="${ZAP}" aria-label="Falar no WhatsApp">${ZAP_SVG}</a>`;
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
        <div class="qs-confianca">${AVALIACOES.map((a, i) => `<figure class="qs-depo${i === 0 ? ' qs-depo-grande' : ''}">
          <blockquote><p>${a.texto}</p></blockquote>
          <figcaption><span class="depo-autor"><span class="depo-avatar" aria-hidden="true">${a.nome.split(' ').filter((p, k, l) => k === 0 || k === l.length - 1).map(p => p[0]).join('')}</span><span><strong>${a.nome}</strong><small>Avaliação no Google</small></span></span>${GOOGLE_SVG}</figcaption>
        </figure>`).join('')}${selo ? `<div class="qs-selos"><div class="qs-selo">
          <span class="selo-medalha"><img src="https://cdn.shoppub.io/sermi/media/filer_public/e5/9f/e59fd9a1-8dc7-4c02-8572-2985484c28c4/sermi_mercadolider_platinum.png" alt="Selo MercadoLíder Platinum" width="395" height="251" loading="lazy"></span>
          <p><strong>MercadoLíder Platinum</strong>Mais de 10 mil vendas no Mercado Livre.</p>
          <a class="link-seta" href="https://www.mercadolivre.com.br/pagina/sermipecas" target="_blank" rel="noopener">Ver a loja no Mercado Livre</a>
        </div><div class="qs-selo">
          <svg class="selo-shopee" viewBox="0 0 24 24" role="img" aria-label="Shopee"><path d="M15.9414 17.9633c.229-1.879-.981-3.077-4.1758-4.0969-1.548-.528-2.277-1.22-2.26-2.1719.065-1.056 1.048-1.825 2.352-1.85a5.2898 5.2898 0 0 1 2.8838.89c.116.072.197.06.263-.039.09-.145.315-.494.39-.62.051-.081.061-.187-.068-.281-.185-.1369-.704-.4149-.983-.5319a6.4697 6.4697 0 0 0-2.5118-.514c-1.909.008-3.4129 1.215-3.5389 2.826-.082 1.1629.494 2.1078 1.73 2.8278.262.152 1.6799.716 2.2438.892 1.774.552 2.695 1.5419 2.478 2.6969-.197 1.047-1.299 1.7239-2.818 1.7439-1.2039-.046-2.2878-.537-3.1278-1.19l-.141-.11c-.104-.08-.218-.075-.287.03-.05.077-.376.547-.458.67-.077.108-.035.168.045.234.35.293.817.613 1.134.775a6.7097 6.7097 0 0 0 2.8289.727 4.9048 4.9048 0 0 0 2.0759-.354c1.095-.465 1.8029-1.394 1.9449-2.554zM11.9986 1.4009c-2.068 0-3.7539 1.95-3.8329 4.3899h7.6657c-.08-2.44-1.765-4.3899-3.8328-4.3899zm7.8516 22.5981-.08.001-15.7843-.002c-1.074-.04-1.863-.91-1.971-1.991l-.01-.195L1.298 6.2858a.459.459 0 0 1 .45-.494h4.9748C6.8448 2.568 9.1607 0 11.9996 0c2.8388 0 5.1537 2.5689 5.2757 5.7898h4.9678a.459.459 0 0 1 .458.483l-.773 15.5883-.007.131c-.094 1.094-.979 1.9769-2.0709 2.0059z"/></svg>
          <p><strong>Loja Oficial na Shopee</strong>Compre nossas peças também pela Shopee.</p>
          <a class="link-seta" href="https://shopee.com.br/sermi_auto_pecas" target="_blank" rel="noopener">Ver a loja na Shopee</a>
        </div></div>` : ''}</div>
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

  window.Sermi = { universalServe, mesmoPorte, mesmoTipo, catalogo, carrinho, conta, CLIENTE, peca, I, ic, veic, PRODUTOS, VEICULOS, LOJAS, lojaAlt, lojaZap, ZAP, mapa, brl, card, carrossel, cascata, estoqueTxt };
  cabecalho();
  carrinho.conta();
  rodape();
  avaliacoes();
})();
