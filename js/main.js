/* ══════════════════════════════════════════
   main.js — Lógica del portafolio GBA SP

   Controla:
   1. Cursor personalizado (cruz pixelada)
   2. Sistema de pantallas (tabs / juegos)
   3. Animación de encendido (boot screen)
   4. Barras de stats y habilidades
   5. HP del proyecto
   6. Botones físicos de la consola
══════════════════════════════════════════ */

/* ── 1. CURSOR PERSONALIZADO ────────────────
   Mueve el SVG de la cruz siguiendo el mouse.
   Al pasar por interactivos, escala 1.5x. */
const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});

document.querySelectorAll('a, button, .nav-tab, .btn-ab, .btn-small').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1.5)';
    cursor.querySelector('rect, circle') && (cursor.style.filter = 'drop-shadow(0 0 4px #4488ff)');
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    cursor.style.filter = '';
  });
});


/* ── 2. SISTEMA DE PANTALLAS ────────────────
   Cada tab de navegación muestra una pantalla
   diferente ocultando las demás.
   La animación CSS "screenOn" simula el
   encendido de la pantalla LCD al cambiar. */

const tabs    = document.querySelectorAll('.nav-tab');
const screens = document.querySelectorAll('.game-screen');

// switchScreen(id) — muestra la pantalla con ese id
// y actualiza el tab activo correspondiente.
function switchScreen(targetId) {
  screens.forEach(s => s.classList.remove('active'));
  tabs.forEach(t => t.classList.remove('active'));

  const target = document.getElementById(targetId);
  const tab    = document.querySelector(`[data-target="${targetId}"]`);

  if (target) target.classList.add('active');
  if (tab)    tab.classList.add('active');

  // Animar barras cuando se activa cada pantalla
  if (targetId === 'screen-about')    animateStatBars();
  if (targetId === 'screen-skills')   animateSkillBars();
  if (targetId === 'screen-projects') animateProjectHP();
}

// Asignamos el evento click a cada tab
tabs.forEach(tab => {
  tab.addEventListener('click', e => {
    e.preventDefault();
    switchScreen(tab.getAttribute('data-target'));
  });
});


/* ── 3. SECUENCIA DE ARRANQUE (BOOT) ────────
   Al cargar la página simulamos el boot de
   la GBA: 3 segundos de pantalla de inicio,
   luego transición automática a la home. */

window.addEventListener('load', () => {
  // Mostrar pantalla de boot primero
  switchScreen('screen-home');

  // Después de 2.8s pasar a "sobre mí" automáticamente
  // (el usuario también puede hacer clic antes)
  setTimeout(() => {
    switchScreen('screen-about');
  }, 2800);
});

// El botón START también salta la pantalla de boot
const btnStart = document.getElementById('btn-start');
if (btnStart) {
  btnStart.addEventListener('click', () => switchScreen('screen-about'));
}

// El botón SELECT va a habilidades
const btnSelect = document.getElementById('btn-select');
if (btnSelect) {
  btnSelect.addEventListener('click', () => switchScreen('screen-skills'));
}

// Botón A — proyectos, Botón B — volver a inicio
const btnA = document.getElementById('btn-a');
const btnB = document.getElementById('btn-b');
if (btnA) btnA.addEventListener('click', () => switchScreen('screen-projects'));
if (btnB) btnB.addEventListener('click', () => switchScreen('screen-about'));


/* ── 4. BARRAS DE STATS (Sobre mí) ─────────
   Anima las barras de estadísticas del perfil
   leyendo data-width de cada .stat-fill. */
function animateStatBars() {
  setTimeout(() => {
    document.querySelectorAll('.stat-fill').forEach(bar => {
      bar.style.width = bar.getAttribute('data-width') + '%';
    });
  }, 200);
}


/* ── 5. BARRAS DE HABILIDADES ───────────────
   Anima las barras de PP de cada habilidad
   leyendo data-width de cada .skill-bar-fill. */
function animateSkillBars() {
  setTimeout(() => {
    document.querySelectorAll('.skill-bar-fill').forEach(bar => {
      bar.style.width = bar.getAttribute('data-width') + '%';
    });
  }, 200);
}


/* ── 6. HP DEL PROYECTO ─────────────────────
   Anima la barra de HP del proyecto y el
   contador numérico con animateNumber(). */
function animateProjectHP() {
  setTimeout(() => {
    const bar = document.getElementById('proj-hp');
    if (bar) bar.style.width = bar.getAttribute('data-width') + '%';

    const num = document.getElementById('proj-hp-num');
    if (num) animateNumber(num, 0, 88, 1500, ' / 100');
  }, 300);
}


/* ── FUNCIÓN: animateNumber ─────────────────
   Cuenta progresivamente de start a end
   en duration ms actualizando el elemento. */
function animateNumber(el, start, end, duration, suffix = '') {
  const t0 = performance.now();
  function update(now) {
    const p = Math.min((now - t0) / duration, 1);
    el.textContent = Math.floor(start + (end - start) * p) + suffix;
    if (p < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}


/* ── 7. TECLADO ─────────────────────────────
   Las teclas de flecha y A/B/Start/Select
   permiten navegar como en una GBA real. */
document.addEventListener('keydown', e => {
  switch(e.key) {
    case 'ArrowRight': case 'd': switchScreen('screen-skills');   break;
    case 'ArrowLeft':  case 'a': switchScreen('screen-about');    break;
    case 'ArrowUp':    case 'w': switchScreen('screen-projects'); break;
    case 'Enter':      case 'z': switchScreen('screen-about');    break;
    case ' ':          case 'x': switchScreen('screen-projects'); break;
  }
});


/* ── 8. EFECTO SONIDO DE BOTONES (visual) ───
   Pequeño flash en la pantalla al presionar
   botones, simulando el feedback de la GBA. */
function flashScreen() {
  const screen = document.querySelector('.gba-screen');
  if (!screen) return;
  screen.style.filter = 'brightness(1.3)';
  setTimeout(() => { screen.style.filter = ''; }, 80);
}

document.querySelectorAll('.btn-ab, .btn-small').forEach(btn => {
  btn.addEventListener('click', flashScreen);
});
