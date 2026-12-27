


document.addEventListener("DOMContentLoaded", function() {
    // Verifica si ya se ha aceptado las cookies
    if (!localStorage.getItem("cookiesAccepted")) {
      document.getElementById("cookie-banner").style.display = "block";
    }
  
    document.getElementById("accept-cookies").addEventListener("click", function() {
      // Almacena la aceptación en localStorage
      localStorage.setItem("cookiesAccepted", "true");
      document.getElementById("cookie-banner").style.display = "none"; // Oculta el banner
    });
  });
  





const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
  nav.classList.toggle("show");
});





let items = document.querySelectorAll('.slider .list .item');
let next = document.getElementById('next');
let prev = document.getElementById('prev');
let thumbnails = document.querySelectorAll('.thumbnail .item');

// config param
let countItem = items.length;
let itemActive = 0;
// event next click
next.onclick = function(){
    itemActive = itemActive + 1;
    if(itemActive >= countItem){
        itemActive = 0;
    }
    showSlider();
}
//event prev click
prev.onclick = function(){
    itemActive = itemActive - 1;
    if(itemActive < 0){
        itemActive = countItem - 1;
    }
    showSlider();
}
// auto run slider
let refreshInterval = setInterval(() => {
    next.click();
}, 8000)
function showSlider(){
    // remove item active old
    let itemActiveOld = document.querySelector('.slider .list .item.active');
    let thumbnailActiveOld = document.querySelector('.thumbnail .item.active');
    itemActiveOld.classList.remove('active');
    thumbnailActiveOld.classList.remove('active');

    // active new item
    items[itemActive].classList.add('active');
    thumbnails[itemActive].classList.add('active');

    // clear auto time run slider
    clearInterval(refreshInterval);
    refreshInterval = setInterval(() => {
        next.click();
    }, 8000)
}

// click thumbnail
thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => {
        itemActive = index;
        showSlider();
    })
})




// Jovenes ----------------------

const escena = document.querySelector('.escena');
const canvas = escena.querySelector('canvas');
const ctx = canvas.getContext('2d');
const TEXTO = escena.dataset.texto;
const FAMILIA = '"Anton", sans-serif'; // cambia aquí la fuente
const PESO = 400;
const sinAnimacion = matchMedia('(prefers-reduced-motion: reduce)').matches;

let W, H, fuente, punto, escalaFinal;
let actual = 0, objetivo = 0;

function preparar() {
  W = canvas.clientWidth;
  H = canvas.clientHeight;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Ajustar el texto al 85% del ancho
  ctx.font = `${PESO} 100px ${FAMILIA}`;
  const tam = Math.min(100 * W * 0.85 / ctx.measureText(TEXTO).width, H * 0.6);
  fuente = `${PESO} ${tam}px ${FAMILIA}`;

  punto = buscarPunto();
  // Cuánto hay que agrandar para que la letra tape toda la pantalla
  escalaFinal = Math.hypot(W, H) / 2 / punto.r * 1.15;
  actual = objetivo = progreso();
  dibujar(actual);
}

// Busca el punto más "grueso" dentro de las letras (cerca del centro) para hacer zoom ahí
function buscarPunto() {
  const c = document.createElement('canvas');
  const w = c.width = Math.round(W), h = c.height = Math.round(H);
  const x = c.getContext('2d', { willReadFrequently: true });
  x.font = fuente;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(TEXTO, W / 2, H / 2);

  const px = x.getImageData(0, 0, w, h).data;
  const d = new Float32Array(w * h);
  for (let i = 0; i < d.length; i++) d[i] = px[i * 4 + 3] > 200 ? 1e6 : 0;

  // Distancia de cada píxel al borde de la letra (dos pasadas)
  for (let j = 1; j < h; j++)
    for (let i = 1; i < w - 1; i++) {
      const k = j * w + i;
      d[k] = Math.min(d[k], d[k-1] + 1, d[k-w] + 1, d[k-w-1] + 1.41, d[k-w+1] + 1.41);
    }
  for (let j = h - 2; j >= 0; j--)
    for (let i = w - 2; i > 0; i--) {
      const k = j * w + i;
      d[k] = Math.min(d[k], d[k+1] + 1, d[k+w] + 1, d[k+w+1] + 1.41, d[k+w-1] + 1.41);
    }

  let mejor = { x: W / 2, y: H / 2, r: 1 }, nota = 0;
  for (let k = 0; k < d.length; k++) {
    const i = k % w, j = Math.floor(k / w);
    const n = d[k] * (1 - Math.abs(i - w / 2) / w);
    if (n > nota) { nota = n; mejor = { x: i, y: j, r: d[k] }; }
  }
  return mejor;
}

// 0 = inicio de la escena, 1 = texto cubriendo todo
function progreso() {
  const r = escena.getBoundingClientRect();
  const p = -r.top / (r.height - H);
  return Math.min(Math.max(p / 0.85, 0), 1); // el 15% final deja ver el contenido
}

function dibujar(p) {
  ctx.clearRect(0, 0, W, H);
  if (p >= 0.999) return; // ya se ve todo el div

  // Capa negra
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#06151c';
  ctx.fillRect(0, 0, W, H);

  // Recortar el texto (la máscara)
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  const escala = Math.pow(escalaFinal, p); // zoom exponencial, se siente fluido
  ctx.translate(punto.x + (W / 2 - punto.x) * p, punto.y + (H / 2 - punto.y) * p);
  ctx.scale(escala, escala);
  ctx.translate(-punto.x, -punto.y);
  ctx.font = fuente;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(TEXTO, W / 2, H / 2);
  ctx.restore();
}

function animar() {
  objetivo = progreso();
  const antes = actual;
  actual += (objetivo - actual) * (sinAnimacion ? 1 : 0.12); // suavizado
  if (Math.abs(objetivo - actual) < 0.0005) actual = objetivo;
  if (actual !== antes) dibujar(actual);
  requestAnimationFrame(animar);
}

document.fonts.load(`${PESO} 100px ${FAMILIA}`).catch(() => {}).then(() => {
  preparar();
  addEventListener('resize', preparar);
  animar();
});


// buscadorrr







// Novedades script-------------------------------------------------

const novedadesSlides = document.querySelectorAll('.novedades-slide');
let novedadesCurrentIndex = 0;

function novedadesShowSlide(index) {
  novedadesSlides.forEach((slide, i) => {
    slide.classList.remove('novedades-active');
    if (i === index) {
      slide.classList.add('novedades-active');
    }
  });
}

function novedadesChangeSlide(direction) {
  novedadesCurrentIndex += direction;
  if (novedadesCurrentIndex < 0) novedadesCurrentIndex = novedadesSlides.length - 1;
  if (novedadesCurrentIndex >= novedadesSlides.length) novedadesCurrentIndex = 0;
  novedadesShowSlide(novedadesCurrentIndex);
}

setInterval(() => novedadesChangeSlide(1), 7000);






