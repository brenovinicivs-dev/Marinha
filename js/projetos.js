carregar('data/projetos.json').then(d => {
  const el = document.getElementById('projetos');
  d.forEach(p => el.innerHTML += `<div class="col-md-4"><div class="card">
    <img src="${p.foto}" alt="${p.nome}" onerror="this.src=SEM_FOTO">
    <div class="card-body"><span class="badge badge-status">${p.status}</span>
    <h3>${p.nome}</h3><p>${p.texto}</p></div></div></div>`);
});
