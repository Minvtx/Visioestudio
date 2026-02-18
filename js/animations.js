/* ═══════════════════════════════════════════════════════════
   VISIO — Animations v6
   Hero entrance. Showroom parallax. Blur reveals.
   ═══════════════════════════════════════════════════════════ */

window.VisioAnimations = (function () {
    'use strict';

    gsap.registerPlugin(ScrollTrigger);

    /* ── Hero entrance timeline ───────────────────────────── */
    function heroEntrance() {
        var tl = gsap.timeline({
            defaults: { ease: 'power3.out' },
            delay: 0.3
        });

        // 1. Isotipo — blur to sharp
        tl.from('#hero-isotipo', {
            scale: 0.6,
            opacity: 0,
            filter: 'blur(24px)',
            duration: 1.0,
            ease: 'power3.out'
        })
            // 2. Título — clip-path reveal izquierda a derecha
            .from('#hero-title', {
                clipPath: 'inset(0 100% 0 0)',
                duration: 0.9,
                ease: 'power3.inOut'
            }, '-=0.4')
            // 3. Hero Info Line
            .fromTo('.hero__info-line',
                { opacity: 0, y: -10 },
                { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
                , '-=0.5')
            // 4. Nav Links (stagger)
            .fromTo('.nav-link',
                { opacity: 0, y: -10 },
                { opacity: 0.85, y: 0, duration: 0.5, stagger: 0.05, ease: 'power2.out' }
                , '-=0.5')
            // 5. Año
            .from('#hero-year', {
                y: 16,
                opacity: 0,
                duration: 0.5,
                ease: 'power2.out'
            }, '-=0.4');

        return tl;
    }

    /* ── Isotipo idle breathing ────────────────────────────── */
    function isotipoIdle() {
        gsap.to('#visio-isotipo', {
            scale: 1.03,
            duration: 2,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay: 2.5,
            transformOrigin: 'center center'
        });
    }

    /* ── Scroll reveals — blur to sharp ───────────────────── */
    function scrollReveals() {
        var revealElements = gsap.utils.toArray('.reveal');

        revealElements.forEach(function (el, i) {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 88%',
                    toggleActions: 'play none none none',
                    once: true
                },
                opacity: 0,
                y: 30,
                filter: 'blur(12px)',
                duration: 0.7,
                delay: i * 0.03,
                ease: 'power2.out'
            });
        });
    }

    /* ── Manifesto — clip-path reveal  ────────────────────── */
    function manifestoReveal() {
        var textBlocks = gsap.utils.toArray('.manifesto__text');

        textBlocks.forEach(function (block, i) {
            gsap.from(block, {
                scrollTrigger: {
                    trigger: block,
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                    once: true
                },
                clipPath: 'inset(100% 0 0 0)',
                opacity: 0,
                duration: 0.8,
                delay: i * 0.15,
                ease: 'power3.inOut'
            });
        });
    }

    /* ── Capabilities — slide desde la izquierda ──────────── */
    function capabilitiesSlide() {
        var items = gsap.utils.toArray('.capability-item');

        items.forEach(function (el, i) {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 90%',
                    toggleActions: 'play none none none',
                    once: true
                },
                x: -60,
                opacity: 0,
                duration: 0.6,
                delay: i * 0.08,
                ease: 'power3.out'
            });
        });
    }

    /* ══════════════════════════════════════════════════════════
       SHOWROOM — Two-row parallax (SHIO-inspired)
       Fila superior → izquierda
       Fila inferior → derecha
       Sin scroll hijacking — parallax libre
       ══════════════════════════════════════════════════════════ */
    function showroomParallax() {
        // Disabled for infinite CSS loop
        return;

        var trackTop = document.getElementById('trackTop');

        // Cuánto se mueve la fila (50% del overflow)
        var getTopOffset = function () {
            return -(trackTop.scrollWidth - window.innerWidth) * 0.5;
        };

        // Fila superior — va hacia la izquierda
        gsap.fromTo(trackTop,
            { x: 0 },
            {
                x: getTopOffset,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.showroom',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1.5,
                    invalidateOnRefresh: true
                }
            }
        );

        // Card entrance stagger
        var allCards = gsap.utils.toArray('.showroom .project-card');
        gsap.from(allCards, {
            scrollTrigger: {
                trigger: '.showroom',
                start: 'top 85%',
                once: true
            },
            opacity: 0,
            y: 40,
            duration: 0.6,
            stagger: 0.06,
            ease: 'power2.out'
        });
    }

    /* ── Footer entrance — content reveals ───────────────────── */
    function footerEntrance() {
        // Email block: clip-path reveal
        gsap.from('.footer-email', {
            scrollTrigger: {
                trigger: '.footer',
                start: 'top 80%',
            },
            clipPath: 'inset(0 100% 0 0)',
            duration: 1.0,
            ease: 'power2.inOut'
        });

        // CTA + nav: fade up
        gsap.from('.footer-cta, .footer-nav-top', {
            scrollTrigger: {
                trigger: '.footer',
                start: 'top 80%',
            },
            y: 15,
            opacity: 0,
            duration: 0.8,
            delay: 0.4,
            ease: 'power2.out'
        });

        // Bottom cols: stagger fade up
        gsap.from('.footer-col', {
            scrollTrigger: {
                trigger: '.footer-bottom',
                start: 'top 90%',
            },
            y: 20,
            opacity: 0,
            stagger: 0.1,
            duration: 0.6,
            ease: 'power2.out'
        });
    }

    /* ── Init ─────────────────────────────────────────────── */
    function init() {
        heroEntrance();
        isotipoIdle();
        scrollReveals();
        manifestoReveal();
        capabilitiesSlide();
        showroomParallax();
        footerEntrance();
    }

    return { init: init };

})();
