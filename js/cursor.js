/* ═══════════════════════════════════════════════════════════
   VISIO — Cursor v3
   Dot + Ring con lag. El ring tiene inercia — peso visual.
   El dot es preciso. El ring sigue con delay.
   ═══════════════════════════════════════════════════════════ */

window.VisioCursor = (function () {
  'use strict';

  var cursorDot, cursorRing, cursorText;
  var mouseX = 0, mouseY = 0;
  var ringX = 0, ringY = 0;
  var isTouch = false;

  function init() {
    // Detectar touch
    isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    cursorDot = document.getElementById('cursor-dot');
    cursorRing = document.getElementById('cursor-ring');
    cursorText = document.getElementById('cursor-text');

    if (!cursorDot || !cursorRing) return;

    // Track mouse
    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      // Dot sigue inmediatamente — preciso
      gsap.to(cursorDot, { x: mouseX, y: mouseY, duration: 0.05 });
    });

    // Ring sigue con lag — inercia, peso
    function animateRing() {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      gsap.set(cursorRing, { x: ringX, y: ringY });
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover en proyectos — ring se expande, muestra "VER"
    var projectItems = document.querySelectorAll('.project-item:not(.project-item--placeholder)');
    projectItems.forEach(function (item) {
      item.addEventListener('mouseenter', function () {
        gsap.to(cursorRing, { scale: 5, duration: 0.4, ease: 'power2.out' });
        cursorText.textContent = 'VER';
        gsap.to(cursorText, { opacity: 1, duration: 0.2 });
      });
      item.addEventListener('mouseleave', function () {
        gsap.to(cursorRing, { scale: 1, duration: 0.4, ease: 'power2.out' });
        gsap.to(cursorText, { opacity: 0, duration: 0.2 });
        cursorText.textContent = '';
      });
    });

    // Hover en links y botones — dot desaparece, ring verde
    var interactives = document.querySelectorAll('a, button, .btn-contact');
    interactives.forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        gsap.to(cursorDot, { scale: 0, duration: 0.2 });
        gsap.to(cursorRing, { scale: 2, borderColor: '#C8FF00', duration: 0.3 });
      });
      el.addEventListener('mouseleave', function () {
        gsap.to(cursorDot, { scale: 1, duration: 0.2 });
        gsap.to(cursorRing, { scale: 1, borderColor: 'rgba(255,255,255,0.6)', duration: 0.3 });
      });
    });

    // Ocultar cursor al salir del viewport
    document.addEventListener('mouseleave', function () {
      gsap.to(cursorDot, { opacity: 0, duration: 0.15 });
      gsap.to(cursorRing, { opacity: 0, duration: 0.15 });
    });
    document.addEventListener('mouseenter', function () {
      gsap.to(cursorDot, { opacity: 1, duration: 0.15 });
      gsap.to(cursorRing, { opacity: 1, duration: 0.15 });
    });
  }

  return { init: init };

})();
