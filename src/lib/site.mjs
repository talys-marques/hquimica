// Prefixes internal paths with the base path (/repositorio on GitHub Pages, empty on the final domain)
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path) => (/^(https?:|mailto:|tel:|#)/.test(path) ? path : BASE + path);

// Current page check for menu highlighting; "/" only matches the home page itself
export const ativo = (href, pathname) => {
  const atual = pathname.slice(BASE.length) || '/';
  return href === '/' ? atual === '/' : atual.startsWith(href);
};

export const dataPorExtenso = (data) =>
  data.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
