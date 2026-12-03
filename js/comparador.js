let navios = [];
const a = document.getElementById('nav-a');
const b = document.getElementById('nav-b');
carregar('data/navios.json').then(d => {
  navios = d;
  d.forEach(s => { a.innerHTML += `<option value="${s.casco}">${s.nome}</option>`; b.innerHTML += `<option value="${s.casco}">${s.nome}</option>`; });
  b.selectedIndex = 1; comparar();
});
function comparar() {
  const x = navios.find(s => s.casco === a.value), y = navios.find(s => s.casco === b.value);
  const campos = [['Casco','casco'],['Classe','classe'],['Categoria','categoria'],['Incorporação','ano'],['Comprimento','comprimento'],['Deslocamento','deslocamento'],['Finalidade','funcao']];
  document.getElementById('tabela').innerHTML = campos.map(([t, k]) => `<tr><th>${t}</th><td>${x[k]}</td><td>${y[k]}</td></tr>`).join('');
}
a.addEventListener('input', comparar); b.addEventListener('input', comparar);
