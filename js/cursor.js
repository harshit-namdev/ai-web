/* ================================================
   NYXTARA — PREMIUM CURSOR SYSTEM
   ================================================ */
(function () {
    if (matchMedia('(pointer: coarse)').matches) return;

    const dot = document.querySelector('.cursor-dot');
    const circle = document.querySelector('.cursor-circle');
    const glow = document.querySelector('.cursor-glow');
    const cursorText = document.querySelector('.cursor-text');
    if (!dot || !circle) return;

    let mx = -100, my = -100;
    let cx = -100, cy = -100;
    let gx = -100, gy = -100;
    let visible = false;

    /* ---- Mouse tracking ---- */
    document.addEventListener('mousemove', (e) => {
        mx = e.clientX;
        my = e.clientY;
        if (!visible) {
            visible = true;
            gsap.to([dot, circle], { autoAlpha: 1, duration: 0.3 });
            if (glow) gsap.to(glow, { opacity: 1, duration: 0.5 });
        }
    });

    document.addEventListener('mouseleave', () => {
        visible = false;
        gsap.to([dot, circle], { autoAlpha: 0, duration: 0.3 });
        if (glow) gsap.to(glow, { opacity: 0, duration: 0.3 });
    });

    /* ---- Animation loop ---- */
    function tick() {
        cx += (mx - cx) * 0.15;
        cy += (my - cy) * 0.15;
        gx += (mx - gx) * 0.06;
        gy += (my - gy) * 0.06;

        dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
        circle.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
        if (glow) {
            glow.style.left = gx + 'px';
            glow.style.top = gy + 'px';
        }
        requestAnimationFrame(tick);
    }
    tick();

    /* ---- Hover states ---- */
    const hoverTargets = {
        'a, button, .btn, [data-magnetic]': { scale: 1.6, dotScale: 0.5, blend: true },
        '.project-image, .blog-thumb, .member-avatar': { scale: 2.5, dotScale: 0, text: 'VIEW' },
        '.bento-card, .feature-item, .solution-card': { scale: 2, dotScale: 0.3, border: true },
        '.nav-cta': { scale: 1.8, dotScale: 0.4, blend: true },
    };

    Object.entries(hoverTargets).forEach(([sel, cfg]) => {
        document.querySelectorAll(sel).forEach(el => {
            el.addEventListener('mouseenter', () => {
                gsap.to(circle, {
                    width: 40 * (cfg.scale || 1), height: 40 * (cfg.scale || 1),
                    borderColor: cfg.border ? 'rgba(124,58,237,0.4)' : 'rgba(255,255,255,0.4)',
                    duration: 0.3
                });
                gsap.to(dot, { scale: cfg.dotScale ?? 1, duration: 0.3 });
                if (cfg.text && cursorText) {
                    cursorText.textContent = cfg.text;
                    gsap.to(cursorText, { opacity: 1, duration: 0.2 });
                }
            });
            el.addEventListener('mouseleave', () => {
                gsap.to(circle, { width: 40, height: 40, borderColor: 'rgba(255,255,255,0.4)', duration: 0.3 });
                gsap.to(dot, { scale: 1, duration: 0.3 });
                if (cursorText) gsap.to(cursorText, { opacity: 0, duration: 0.2 });
            });
        });
    });

    /* ---- Mouse down / up ---- */
    document.addEventListener('mousedown', () => {
        gsap.to(dot, { scale: 0.6, duration: 0.1 });
        gsap.to(circle, { scale: 0.85, duration: 0.15 });
    });
    document.addEventListener('mouseup', () => {
        gsap.to(dot, { scale: 1, duration: 0.2 });
        gsap.to(circle, { scale: 1, duration: 0.2 });
    });

    /* ---- Magnetic effect ---- */
    document.querySelectorAll('[data-magnetic]').forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const relX = e.clientX - rect.left - rect.width / 2;
            const relY = e.clientY - rect.top - rect.height / 2;
            gsap.to(el, { x: relX * 0.3, y: relY * 0.3, duration: 0.3, ease: 'power2.out' });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
        });
    });

    /* ---- Button shimmer on hover ---- */
    document.querySelectorAll('.btn-shimmer').forEach(shimmer => {
        const btn = shimmer.parentElement;
        btn.addEventListener('mouseenter', () => {
            gsap.fromTo(shimmer, { left: '-100%' }, { left: '100%', duration: 0.6, ease: 'power2.inOut' });
        });
    });

    /* ---- Button liquid fill position ---- */
    document.querySelectorAll('.btn-fill').forEach(fill => {
        const btn = fill.parentElement;
        btn.addEventListener('mouseenter', (e) => {
            const rect = btn.getBoundingClientRect();
            fill.style.setProperty('--fill-x', (e.clientX - rect.left) + 'px');
            fill.style.setProperty('--fill-y', (e.clientY - rect.top) + 'px');
        });
    });

    /* ---- Click ripple ---- */
    document.addEventListener('click', (e) => {
        const ripple = document.createElement('div');
        ripple.className = 'click-ripple';
        ripple.style.left = e.clientX + 'px';
        ripple.style.top = e.clientY + 'px';
        document.body.appendChild(ripple);
        setTimeout(() => ripple.remove(), 700);
    });
})();
