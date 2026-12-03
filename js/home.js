carregar('data/navios.json').then(navios => {
  const el = document.getElementById('numero');
  const total = navios.length;
  let n = 0;
  const t = setInterval(() => {
    n++; el.textContent = n;
    if (n >= total) clearInterval(t);
  }, 150);
  const dest = document.getElementById('destaques');
  navios.slice(0, 3).forEach(s => {
    dest.innerHTML += `<div class="col-md-4"><div class="card">
      <img src="${s.foto}" alt="${s.nome}" onerror="this.src=SEM_FOTO">
      <div class="card-body"><h3>${s.nome}</h3><p>${s.casco} • ${s.classe}</p></div></div></div>`;
  });
});
