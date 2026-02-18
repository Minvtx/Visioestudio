/* ═══════════════════════════════════════════════════════════
   VISIO — Eye Background · Canvas 2D · Noir B&W
   Black & white eye, no color. Film grain via CSS.
   ═══════════════════════════════════════════════════════════ */

(function () {
    "use strict";

    var canvas = document.getElementById("footer-eye-canvas");
    if (!canvas) return;

    var ctx = canvas.getContext("2d");
    var W, H;
    var target = { x: 0.5, y: 0.5 };
    var current = { x: 0.5, y: 0.5 };
    var LERP = 0.04;

    /* ── RESIZE ─────────────────────────────────────────────── */
    function resize() {
        // Use 1x resolution for performance — the eye is subtle bg anyway
        W = canvas.offsetWidth;
        H = canvas.offsetHeight;
        canvas.width = W;
        canvas.height = H;
    }

    /* ── EVENTS ─────────────────────────────────────────────── */
    window.addEventListener("mousemove", function (e) {
        target.x = e.clientX / window.innerWidth;
        target.y = e.clientY / window.innerHeight;
    });

    window.addEventListener(
        "touchmove",
        function (e) {
            var t = e.touches[0];
            target.x = t.clientX / window.innerWidth;
            target.y = t.clientY / window.innerHeight;
        },
        { passive: true }
    );

    window.addEventListener("resize", resize);

    /* ── EYE SHAPE — bezier almond ──────────────────────────── */
    function eyePath(cx, cy, rx, ry) {
        ctx.beginPath();
        ctx.moveTo(cx - rx, cy);
        ctx.bezierCurveTo(cx - rx * 0.55, cy - ry, cx + rx * 0.55, cy - ry, cx + rx, cy);
        ctx.bezierCurveTo(cx + rx * 0.55, cy + ry, cx - rx * 0.55, cy + ry, cx - rx, cy);
        ctx.closePath();
    }

    /* ── DRAW ────────────────────────────────────────────────── */
    function draw() {
        // Lerp
        current.x += (target.x - current.x) * LERP;
        current.y += (target.y - current.y) * LERP;

        // Clear
        ctx.clearRect(0, 0, W, H);

        // Eye position
        var eyeCX = W * 0.70;
        var eyeCY = H * 0.40;
        var eyeRX = W * 0.20;
        var eyeRY = H * 0.22;

        // ── Eye clip ──
        ctx.save();
        eyePath(eyeCX, eyeCY, eyeRX, eyeRY);
        ctx.clip();

        // Sclera — dark gray, barely brighter than bg
        var scleraGrad = ctx.createRadialGradient(eyeCX, eyeCY, 0, eyeCX, eyeCY, eyeRX);
        scleraGrad.addColorStop(0, "rgba(40, 40, 40, 1)");
        scleraGrad.addColorStop(0.7, "rgba(25, 25, 25, 1)");
        scleraGrad.addColorStop(1, "rgba(15, 15, 15, 1)");
        ctx.fillStyle = scleraGrad;
        ctx.fillRect(eyeCX - eyeRX, eyeCY - eyeRY, eyeRX * 2, eyeRY * 2);

        // Pupil follows cursor
        var lookX = eyeCX + (current.x - 0.5) * eyeRX * 0.5;
        var lookY = eyeCY + (current.y - 0.5) * eyeRY * 0.5;

        // Iris ring — soft white ring
        var irisR = eyeRX * 0.55;
        var irisGrad = ctx.createRadialGradient(lookX, lookY, irisR * 0.3, lookX, lookY, irisR);
        irisGrad.addColorStop(0, "rgba(255, 255, 255, 0.0)");
        irisGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.07)");
        irisGrad.addColorStop(0.8, "rgba(255, 255, 255, 0.03)");
        irisGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = irisGrad;
        ctx.beginPath();
        ctx.arc(lookX, lookY, irisR, 0, Math.PI * 2);
        ctx.fill();

        // Pupil — deep black
        var pupilR = eyeRX * 0.22;
        var pupilGrad = ctx.createRadialGradient(lookX, lookY, 0, lookX, lookY, pupilR);
        pupilGrad.addColorStop(0, "rgba(0, 0, 0, 0.95)");
        pupilGrad.addColorStop(0.6, "rgba(0, 0, 0, 0.7)");
        pupilGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = pupilGrad;
        ctx.beginPath();
        ctx.arc(lookX, lookY, pupilR, 0, Math.PI * 2);
        ctx.fill();

        // Reflex — tiny white highlight
        ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
        ctx.beginPath();
        ctx.arc(lookX + pupilR * 0.4, lookY - pupilR * 0.5, pupilR * 0.15, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        // ── Eye outline — very subtle white stroke ──
        ctx.save();
        eyePath(eyeCX, eyeCY, eyeRX, eyeRY);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();

        // ── Vignette ──
        var vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.95);
        vig.addColorStop(0, "rgba(0,0,0,0)");
        vig.addColorStop(1, "rgba(0,0,0,0.5)");
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, W, H);

        requestAnimationFrame(draw);
    }

    /* ── INIT ───────────────────────────────────────────────── */
    resize();
    draw();
})();
