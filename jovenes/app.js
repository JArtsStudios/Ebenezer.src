/* ===== EDITÁ AQUÍ (datos de ejemplo) ===== */
// dia: 0=domingo ... 6=sábado
const servicios = [
  {nombre:"Sábado 09 Enero", dia:6, hora:18, texto:"Noche de jóvenes, 2:00 p. m."},
  {nombre:"Sabado 30 Enero", dia:0, hora:9, texto:"Servicio de jóvenes, 6:30 p. m."},
//   {nombre:"Miércoles", dia:3, hora:19, texto:"Oración, 7:00 p. m."}
];
const eventos = [
  ["2027-01-09","Convivio","Iglesia Ebenezer"],
//   ["2027-02-13","Convivio","Lugar por confirmar"],
//   ["2027-03-20","Torneo deportivo","Lugar por confirmar"],
//   ["2027-04-17","Campamento","Lugar por confirmar"]
];
/* ========================================= */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

const lista = eventos.filter(e => new Date(e[0]+"T23:59") >= new Date());
$("#mazo").innerHTML = lista.map(([d,t,l],i) => {
  const f = new Date(d+"T12:00");
  return `<article class="carta" style="z-index:${lista.length-i}"><div><b>${f.getDate()}</b><p>${f.toLocaleDateString("es-HN",{month:"long"})}</p></div><div><h3>${t}</h3><p>${l}</p></div></article>`;
}).join("") || "<p>Pronto habrá nuevas fechas.</p>";

$("#filas").innerHTML = servicios.map(s => `<div class="fila"><h3>${s.nombre}</h3><p>${s.texto}</p></div>`).join("");
const obs = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("ver", e.isIntersecting)));
$$(".fila").forEach(f => obs.observe(f));

// Fotos: fotos/1.jpg ... fotos/9.jpg
$("#muro").innerHTML = '<div class="foto"></div>'.repeat(9);
$$(".foto").forEach((el,i) => {
  const img = new Image(), src = `fotos/${i+1}.jpg`;
  img.onload = () => el.style.backgroundImage = `url("${src}")`;
  img.src = src;
});

const lema = $("#lema");
lema.innerHTML = lema.textContent.split(" ").map(p => `<span>${p}</span>`).join(" ");

// El aro sigue al mouse
addEventListener("pointermove", e => $("#aro").style.translate = `${(e.clientX-innerWidth/2)*.06}px ${(e.clientY-innerHeight/2)*.06}px`);

function mover(){
  $("#barra").style.scale = `${scrollY/(document.body.scrollHeight-innerHeight)} 1`;
  // Los títulos aparecen y el menú marca la sección actual
  $$("h2").forEach(t => t.classList.toggle("visto", t.getBoundingClientRect().top < innerHeight*.88));
  $$('nav a[href^="#"]').forEach(a => { const r = $(a.hash).getBoundingClientRect();
    a.classList.toggle("activo", r.top < innerHeight/2 && r.bottom > innerHeight/2); });
  $$("[data-s]").forEach(el => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--p", Math.min(1,Math.max(0,-r.top/(r.height-innerHeight))).toFixed(4));
  });
  const l = lema.getBoundingClientRect(), av = (innerHeight*.8-l.top)/l.height;
  [...lema.children].forEach((s,i,a) => s.classList.toggle("on", av > i/a.length));
  // Las cartas salen una por una
  const p = $(".ev").style.getPropertyValue("--p");
  $$(".carta").forEach((c,i,a) => c.classList.toggle("fuera", i < a.length-1 && p*a.length > i+1));
}
addEventListener("scroll", () => requestAnimationFrame(mover), {passive:true});
addEventListener("resize", mover);
mover();