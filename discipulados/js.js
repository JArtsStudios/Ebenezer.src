// MISMA LÓGICA ORIGINAL (sin cambios)
const barriosList = document.getElementById('barriosList');
const detalleTitulo = document.getElementById('detalleTitulo');
const detalleSub = document.getElementById('detalleSub');
const gruposContainer = document.getElementById('gruposContainer');

function renderBarrios() {
  BARRIOS.forEach(b => {
    const btn = document.createElement('button');
    btn.className = 'btn-bar';
    btn.textContent = b.nombre;
    btn.onclick = () => showDetalle(b.id, btn);
    barriosList.appendChild(btn);
  });
}

function showDetalle(id, btn) {
  document.querySelectorAll('.btn-bar').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');

  const barrio = BARRIOS.find(b=>b.id===id);

  detalleTitulo.textContent = barrio.nombre;
  detalleSub.textContent = barrio.grupos.length + " discipulados";

  gruposContainer.innerHTML = '';

  barrio.grupos.forEach(g=>{
    const card = document.createElement('div');
    card.className = 'grupo-card';
    card.innerHTML = `
      <h3>${g.nombre}</h3>
      <p>${g.direccion}</p>
      <div>${g.iframe}</div>
    `;
    gruposContainer.appendChild(card);
  });
}

renderBarrios();
document.querySelector('.btn-bar')?.click();