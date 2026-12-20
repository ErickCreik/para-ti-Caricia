document.querySelectorAll(".nombre").forEach(el => el.textContent = CONFIG.nombre);

const portadaEl = document.getElementById("portada");
const appEl = document.getElementById("app");
const flashPestana = document.getElementById("flash-pestana");

function dispararFlashPestana() {
  flashPestana.classList.remove("activo");
  void flashPestana.offsetWidth;
  flashPestana.classList.add("activo");
}

function entrarApp() {
  portadaEl.classList.add("oculto");
  appEl.classList.add("visible");
  dispararFlashPestana();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function volverPortada() {
  resetearHuidas();
  appEl.classList.remove("visible");
  portadaEl.classList.remove("oculto");
  window.scrollTo({ top: 0, behavior: "instant" });
}

document.getElementById("btn-entrar").addEventListener("click", entrarApp);
document.getElementById("btn-portada").addEventListener("click", volverPortada);

// Rotador de frases
let idxFrase = 0;
const rotadorEl = document.getElementById("rotador-frase");
setInterval(() => {
  idxFrase = (idxFrase + 1) % FRASES_CORTAS.length;
  rotadorEl.textContent = FRASES_CORTAS[idxFrase];
}, 4500);

// Video de YouTube
const videoMarco = document.getElementById("video-marco");
const videoPoster = document.getElementById("video-poster");
const videoAyuda = document.getElementById("video-ayuda");

function montarIframeVideo() {
  if (videoMarco.dataset.cargado) return;
  videoMarco.dataset.cargado = "1";
  const iframe = document.createElement("iframe");
  iframe.src = `https://www.youtube-nocookie.com/embed/${CONFIG.ytId}?autoplay=1&rel=0&playsinline=1`;
  iframe.title = "Video para Caricia";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  videoMarco.innerHTML = "";
  videoMarco.appendChild(iframe);
  return iframe;
}

function reproducirVideo() {
  if (location.protocol === "file:") {
    window.open(CONFIG.ytUrl, "_blank", "noopener,noreferrer");
    videoAyuda.textContent = "Como abriste el archivo local desde el teléfono o PC se abrió directo en YouTube para evitar bloqueos de reproducción";
    return;
  }
  montarIframeVideo();
}

function abrirVideoCompleto() {
  if (location.protocol === "file:") {
    window.open(CONFIG.ytUrl, "_blank", "noopener,noreferrer");
    return;
  }
  const iframe = montarIframeVideo();
  if (iframe && iframe.requestFullscreen) {
    iframe.requestFullscreen().catch(() => {
      window.open(CONFIG.ytUrl, "_blank", "noopener,noreferrer");
    });
  } else {
    window.open(CONFIG.ytUrl, "_blank", "noopener,noreferrer");
  }
}

videoPoster.addEventListener("click", reproducirVideo);
videoPoster.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    reproducirVideo();
  }
});
document.getElementById("btn-abrir-pantalla-completa").addEventListener("click", abrirVideoCompleto);

// Navegación
const resetCallbacks = [];
function resetearHuidas() {
  resetCallbacks.forEach(fn => fn());
}

const navBtns = [...document.querySelectorAll("nav button")];
const secciones = [...document.querySelectorAll("section")];

function irASeccion(destino) {
  resetearHuidas();
  navBtns.forEach(b => {
    const activa = b.dataset.go === destino;
    b.classList.toggle("on", activa);
    if (activa) {
      b.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  });
  secciones.forEach(sec => sec.classList.toggle("on", sec.id === destino));
  document.body.dataset.sec = destino;
  dispararFlashPestana();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navBtns.forEach(btn => {
  btn.addEventListener("click", () => irASeccion(btn.dataset.go));
});

// Generador de razones
let facetaActiva = "Todas";
let textoBusqueda = "";
let contadorSacadas = 1;
let historialRazones = [];

const razonCardEl = document.getElementById("razon-card");
const razonIndiceEl = document.getElementById("razon-indice");
const razonFacetaEl = document.getElementById("razon-faceta");
const razonTituloEl = document.getElementById("razon-titulo");
const razonTextoEl = document.getElementById("razon-texto");
const razonesListaEl = document.getElementById("razones-lista");
const contadorFiltradosEl = document.getElementById("contador-filtrados");
const buscadorRazonEl = document.getElementById("buscador-razon");
const filtroBtns = [...document.querySelectorAll(".filtro-btn")];

function poolPorFiltro() {
  const q = textoBusqueda.trim().toLowerCase();
  const base = RAZONES_BASE.filter(([, , fac]) => facetaActiva === "Todas" || fac === facetaActiva);
  if (!q) return base.length ? base : RAZONES_BASE;
  const filtradas = base.filter(([tit, det, fac]) =>
    tit.toLowerCase().includes(q) || det.toLowerCase().includes(q) || fac.toLowerCase().includes(q)
  );
  if (filtradas.length) return filtradas;
  const globalMatch = RAZONES_BASE.filter(([tit, det, fac]) =>
    tit.toLowerCase().includes(q) || det.toLowerCase().includes(q) || fac.toLowerCase().includes(q)
  );
  return globalMatch.length ? globalMatch : base;
}

function generarNuevaRazon() {
  const pool = poolPorFiltro();
  const idxBase = Math.floor(Math.random() * pool.length);
  const [titBase, detBase, fac] = pool[idxBase];

  let titulo = titBase;
  let detalle = detBase;

  if (contadorSacadas > RAZONES_BASE.length) {
    const vuelta = Math.floor((contadorSacadas - 1) / RAZONES_BASE.length);
    const matiz = MATICES_EXTRA[(contadorSacadas + idxBase) % MATICES_EXTRA.length];
    titulo = `${titBase} · parte ${vuelta + 1}`;
    detalle = `${detBase} ${matiz}`;
  }

  const entrada = { nro: contadorSacadas, titulo, detalle, faceta: fac };
  contadorSacadas++;

  historialRazones.unshift(entrada);
  if (historialRazones.length > 60) historialRazones.pop();

  renderizarRazonPrincipal(entrada);
  renderizarHistorialRazones();
}

function renderizarRazonPrincipal(entrada) {
  razonIndiceEl.textContent = `Razón #${entrada.nro} · Sigue creciendo`;
  razonFacetaEl.textContent = entrada.faceta;
  razonTituloEl.textContent = entrada.titulo;
  razonTextoEl.textContent = entrada.detalle;

  [...razonesListaEl.children].forEach(el => {
    el.classList.toggle("activa", Number(el.dataset.nro) === entrada.nro);
  });
}

function renderizarHistorialRazones() {
  contadorFiltradosEl.textContent = `Has descubierto ${historialRazones.length} razones en esta sesión · Nunca paran de salir más`;
  razonesListaEl.innerHTML = "";

  historialRazones.forEach(item => {
    const fila = document.createElement("div");
    fila.className = "razon-fila" + (Number(razonIndiceEl.textContent.replace(/\D/g, "")) === item.nro ? " activa" : "");
    fila.dataset.nro = String(item.nro);

    const spanTit = document.createElement("span");
    spanTit.textContent = `#${item.nro} ${item.titulo}`;

    const spanFac = document.createElement("span");
    spanFac.className = "razon-fila-faceta";
    spanFac.textContent = item.faceta;

    fila.append(spanTit, spanFac);
    fila.addEventListener("click", () => renderizarRazonPrincipal(item));
    razonesListaEl.appendChild(fila);
  });
}

filtroBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    facetaActiva = btn.dataset.faceta;
    filtroBtns.forEach(b => b.classList.toggle("on", b === btn));
    generarNuevaRazon();
  });
});

buscadorRazonEl.addEventListener("input", () => {
  textoBusqueda = buscadorRazonEl.value;
  generarNuevaRazon();
});

document.getElementById("btn-otra-razon").addEventListener("click", generarNuevaRazon);
generarNuevaRazon();

// Cofre de sorpresas
let idxSorpresa = 0;
const cofreResultadoEl = document.getElementById("cofre-resultado");
document.getElementById("btn-cofre").addEventListener("click", () => {
  cofreResultadoEl.textContent = SORPRESAS_COFRE[idxSorpresa % SORPRESAS_COFRE.length];
  idxSorpresa++;
  dispararFlashPestana();
});

// Galería de fotos y visor
const rejillaFotos = document.getElementById("rejilla-fotos");
const visor = document.getElementById("visor");
const visorImg = document.getElementById("visor-img");
const visorPieTexto = document.getElementById("visor-pie-texto");

FOTOS.forEach(([src, pie]) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "ficha-foto";
  const img = document.createElement("img");
  img.src = src;
  img.alt = pie;
  img.loading = "lazy";
  const span = document.createElement("span");
  span.textContent = pie;
  card.append(img, span);
  card.addEventListener("click", () => {
    visorImg.src = src;
    visorImg.alt = pie;
    visorPieTexto.textContent = pie;
    visor.classList.add("abierto");
  });
  rejillaFotos.appendChild(card);
});

document.getElementById("visor-cerrar").addEventListener("click", () => visor.classList.remove("abierto"));
visor.addEventListener("click", e => {
  if (e.target === visor) visor.classList.remove("abierto");
});

// Contador de tiempo (actualizado al domingo 20 de diciembre)
function getDomingo20() {
  const hoy = new Date();
  let anio = hoy.getFullYear();
  let meta = new Date(anio, 11, 20, 10, 0, 0);
  if (meta < new Date(anio, hoy.getMonth(), hoy.getDate(), 0, 0, 0)) {
    meta = new Date(anio + 1, 11, 20, 10, 0, 0);
  }
  return meta;
}
const fechaDomingo20 = getDomingo20();
const msInicio = new Date(CONFIG.fechaInicio).getTime();

function actualizarTiempo() {
  const segTotal = Math.max(0, Math.floor((Date.now() - msInicio) / 1000));
  const dias = Math.floor(segTotal / 86400);
  const semanas = Math.floor(dias / 7);
  const horas = Math.floor((segTotal % 86400) / 3600);
  const mins = Math.floor((segTotal % 3600) / 60);
  const segs = segTotal % 60;

  document.getElementById("t-dias").textContent = dias;
  document.getElementById("t-semanas").textContent = semanas;
  document.getElementById("reloj-exacto").innerHTML =
    `Tiempo exacto transcurrido: <strong>${dias} días ${horas} h ${mins} min y ${segs} s</strong> desde el 29 de septiembre a las 9:00 p. m.`;

  const hoyCero = new Date();
  hoyCero.setHours(0, 0, 0, 0);
  const metaCero = new Date(fechaDomingo20.getFullYear(), fechaDomingo20.getMonth(), fechaDomingo20.getDate());
  const faltan = Math.max(0, Math.round((metaCero - hoyCero) / 86400000));

  document.getElementById("t-faltan").textContent = faltan;
  document.getElementById("cuenta-domingo").textContent = faltan > 1
    ? `Faltan ${faltan} días para ese domingo 20 de diciembre. Quiero pasar el día completo a tu lado sin prisas`
    : faltan === 1
      ? "¡Mañana es domingo 20 de diciembre! Quiero pasar el día completo a tu lado"
      : faltan === 0
        ? "¡Hoy es domingo 20 de diciembre! Un día entero para compartir juntos"
        : "Un día pensado para estar contigo sin prisas";
}
actualizarTiempo();
setInterval(actualizarTiempo, 1000);

// Efectos de toque (optimizados para gama media)
let ultimoToqueEfecto = 0;
document.addEventListener("pointerdown", e => {
  if (e.target.closest("button, a, input, .hito, .razon-fila, .ficha-foto")) return;
  const ahora = Date.now();
  if (ahora - ultimoToqueEfecto < 180) return;
  ultimoToqueEfecto = ahora;

  const onda = document.createElement("span");
  onda.className = "onda-toque";
  onda.style.left = e.clientX + "px";
  onda.style.top = e.clientY + "px";
  document.body.appendChild(onda);
  setTimeout(() => onda.remove(), 500);

  const simbolos = ["✦", "💜", "✨", "🪻"];
  const chip = document.createElement("span");
  chip.className = "chispa-toque";
  chip.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
  chip.style.left = e.clientX + "px";
  chip.style.top = e.clientY + "px";
  chip.style.color = "var(--rose)";
  chip.style.setProperty("--dx", ((Math.random() * 28) - 14) + "px");
  document.body.appendChild(chip);
  setTimeout(() => chip.remove(), 700);
});

function festejarVivo() {
  const iconos = ["💜", "🪻", "✨", "🔮", "🎉", "🌸"];
  for (let i = 0; i < 20; i++) {
    const chip = document.createElement("div");
    chip.className = "chip-festejo";
    chip.textContent = iconos[i % iconos.length];
    chip.style.left = (6 + Math.random() * 88) + "%";
    chip.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
    chip.style.animationDuration = (1.5 + Math.random() * 1.1) + "s";
    document.body.appendChild(chip);
    setTimeout(() => chip.remove(), 2700);
  }
}

// Propuestas con botón que huye
document.querySelectorAll(".propuesta-card").forEach(card => {
  const qBox = card.querySelector(".q");
  const okBox = card.querySelector(".respuesta-si");
  const btnSi = card.querySelector(".btn-si");
  const btnNo = card.querySelector(".btn-no");
  const aviso = card.querySelector(".aviso-escape");
  const zona = card.querySelector(".zona-botones");
  const textoNoInicial = btnNo.textContent;
  let escapes = 0;

  function limpiarEstado() {
    escapes = 0;
    btnNo.classList.remove("huyendo");
    btnNo.style.left = "";
    btnNo.style.top = "";
    btnNo.textContent = textoNoInicial;
    if (btnNo.parentElement !== zona) zona.appendChild(btnNo);
    btnSi.style.fontSize = "";
    btnSi.style.padding = "";
    aviso.textContent = "";
    okBox.classList.remove("mostrar");
    qBox.style.display = "";
  }
  resetCallbacks.push(limpiarEstado);

  function moverNo(e) {
    if (e && e.cancelable) e.preventDefault();
    escapes++;
    const paso = Math.min(escapes, 5);
    btnSi.style.fontSize = (.95 + paso * 0.05).toFixed(2) + "rem";
    btnSi.style.padding = (13 + paso * 1.4) + "px " + (22 + paso * 2.6) + "px";
    btnNo.textContent = BURLAS_NO[(escapes - 1) % BURLAS_NO.length];
    aviso.textContent = "Mira cómo crece el Sí cada vez que esquivas el botón";

    if (!btnNo.classList.contains("huyendo")) {
      document.body.appendChild(btnNo);
      btnNo.classList.add("huyendo");
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const w = btnNo.offsetWidth || 106;
    const h = btnNo.offsetHeight || 42;
    const x = 14 + Math.random() * Math.max(20, vw - w - 28);
    const y = 76 + Math.random() * Math.max(24, vh - h - 104);

    btnNo.style.left = Math.round(x) + "px";
    btnNo.style.top = Math.round(y) + "px";
  }

  btnNo.addEventListener("pointerdown", moverNo);
  btnNo.addEventListener("click", moverNo);

  btnSi.addEventListener("click", () => {
    limpiarEstado();
    qBox.style.display = "none";
    okBox.classList.add("mostrar");
    festejarVivo();
  });

  card.querySelector("[data-reset]").addEventListener("click", limpiarEstado);
});

// Efectos románticos ambientales (ligeros para gama media)
(() => {
  const fxContenedor = document.getElementById("fx-fondo");
  if (!fxContenedor) return;

  const esGamaBaja = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const maxParticulas = esGamaBaja ? 6 : 12;
  const intervaloMs = esGamaBaja ? 2400 : 1400;
  const simbolos = ["💜", "✦", "🪻", "♡", "✨"];
  let timerId = null;

  function spawnParticula() {
    if (document.hidden) return;
    if (fxContenedor.childElementCount >= maxParticulas) return;

    const el = document.createElement("span");
    el.className = "particula-romantica";
    el.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];

    const left = 4 + Math.random() * 92;
    const size = 13 + Math.random() * 11;
    const duracion = 7.5 + Math.random() * 5.5;
    const drift = (Math.random() * 70 - 35).toFixed(1) + "px";

    el.style.left = `${left}%`;
    el.style.fontSize = `${size}px`;
    el.style.setProperty("--drift", drift);
    el.style.animationDuration = `${duracion}s`;

    fxContenedor.appendChild(el);
    setTimeout(() => el.remove(), (duracion + 0.4) * 1000);
  }

  function iniciarFx() {
    if (timerId) return;
    for (let i = 0; i < Math.min(4, maxParticulas); i++) {
      setTimeout(spawnParticula, i * 350);
    }
    timerId = setInterval(spawnParticula, intervaloMs);
  }

  function detenerFx() {
    clearInterval(timerId);
    timerId = null;
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) detenerFx();
    else iniciarFx();
  });

  iniciarFx();
})();
