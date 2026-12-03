// Tema claro/escuro
const root = document.documentElement;
if (localStorage.getItem('tema') === 'dark') root.setAttribute('data-theme', 'dark');
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('tema').addEventListener('click', () => {
    if (root.getAttribute('data-theme') === 'dark') {
      root.removeAttribute('data-theme'); localStorage.setItem('tema', 'light');
    } else {
      root.setAttribute('data-theme', 'dark'); localStorage.setItem('tema', 'dark');
    }
  });
  const pag = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-bar a').forEach(a => {
    if (a.getAttribute('href') === pag) a.classList.add('active');
  });
});

const SEM_FOTO = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect width='100%25' height='100%25' fill='%231B4B82'/%3E%3Ctext x='50%25' y='50%25' fill='%23C9A227' font-size='20' text-anchor='middle'%3ESem foto%3C/text%3E%3C/svg%3E";
// Usa o JSON; se o navegador bloquear (abrindo o arquivo direto), usa data/*.js
async function carregar(arquivo) {
  try {
    const r = await fetch(arquivo);
    if (!r.ok) throw new Error();
    return await r.json();
  } catch (e) {
    return arquivo.includes('projetos') ? window.PROJETOS : window.NAVIOS;
  }
}
