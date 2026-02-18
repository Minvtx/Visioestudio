/* ═══════════════════════════════════════════════════════════
   VISIO — Main v3
   Init. Sin ruido.
   ═══════════════════════════════════════════════════════════ */

(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {

        // Init cursor
        if (window.VisioCursor) {
            window.VisioCursor.init();
        }

        // Init animations
        if (window.VisioAnimations) {
            window.VisioAnimations.init();
        }

        // Smooth scroll para anchor links
        document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                var target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Performance: limpiar will-change después de hero settle
        setTimeout(function () {
            var els = document.querySelectorAll('.cursor-dot, .cursor-ring');
            els.forEach(function (el) {
                el.style.willChange = 'auto';
            });
        }, 5000);

    });
})();
