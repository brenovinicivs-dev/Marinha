let navios = [];
const lista = document.getElementById('lista');
const busca = document.getElementById('busca');
const fCat = document.getElementById('f-cat');
const fClasse = document.getElementById('f-classe');
const ordem = document.getElementById('ordem');

carregar('data/navios.json').then(d => {
  navios = d;
  [...new Set(d.map(s => s.categoria))].sort().forEach(c => fCat.innerHTML += `<option>${c}</option>`);
  [...new Set(d.map(s => s.classe))].sort().forEach(c => fClasse.innerHTML += `<option>${c}</option>`);
  mostrar();
});

function mostrar() {
  const q = busca.value.toLowerCase();
  let r = navios.filter(s =>
    (s.nome.toLowerCase().includes(q) || s.casco.toLowerCase().includes(q)) &&
    (!fCat.value || s.categoria === fCat.value) &&
    (!fClasse.value || s.classe === fClasse.value));
  if (ordem.value === 'nome') r.sort((a, b) => a.nome.localeCompare(b.nome));
  else r.sort((a, b) => a.ano - b.ano);
  lista.innerHTML = r.length ? '' : '<p>Nenhum navio encontrado.</p>';
  r.forEach(s => {
    lista.innerHTML += `<div class="col-sm-6 col-lg-4"><div class="card">
      <img src="${s.foto}" alt="${s.nome}" onerror="this.src=SEM_FOTO">
      <div class="card-body"><h3>${s.nome}</h3><p>${s.casco} • ${s.classe}</p>
      <button class="btn btn-naval btn-sm" onclick="ficha('${s.casco}')">Ficha técnica</button></div></div></div>`;
  });
}
[busca, fCat, fClasse, ordem].forEach(e => e.addEventListener('input', mostrar));

function ficha(casco) {
  const s = navios.find(x => x.casco === casco);
  document.getElementById('modal-titulo').textContent = `${s.nome} (${s.casco})`;
  document.getElementById('modal-corpo').innerHTML = `
    <img src="${s.foto}" class="img-fluid mb-3" onerror="this.src=SEM_FOTO">
    <p><b>Classe:</b> ${s.classe}</p><p><b>Categoria:</b> ${s.categoria}</p>
    <p><b>Incorporação:</b> ${s.ano}</p><p><b>Comprimento:</b> ${s.comprimento}</p>
    <p><b>Deslocamento:</b> ${s.deslocamento}</p><p><b>Funções:</b> ${s.funcao}</p>`;
  new bootstrap.Modal(document.getElementById('modal')).show();
}
