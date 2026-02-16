/* ================================================
   CUSTOM CURSOR — Dot + Circle Follower
   ================================================ */
(function () {
    const dot = document.querySelector('.cursor-dot');
    const circle = document.querySelector('.cursor-circle');
    if (!dot || !circle) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth GSAP follow
    gsap.ticker.add(() => {
        gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.08, ease: 'power2.out' });
        gsap.to(circle, { x: mouseX, y: mouseY, duration: 0.25, ease: 'power2.out' });
    });

    // Hover scale on interactive elements
    const interactiveEls = 'a, button, [data-magnetic], .spotlight-card, input, textarea, select';

    document.querySelectorAll(interactiveEls).forEach((el) => {
        el.addEventListener('mouseenter', () => {
            gsap.to(dot, { scale: 2, duration: 0.3, ease: 'power2.out' });
            gsap.to(circle, { scale: 1.5, borderColor: 'rgba(124,58,237,0.6)', duration: 0.3 });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(dot, { scale: 1, duration: 0.3, ease: 'power2.out' });
            gsap.to(circle, { scale: 1, borderColor: 'rgba(255,255,255,0.4)', duration: 0.3 });
        });
    });

    // Magnetic effect on [data-magnetic] elements
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const relX = e.clientX - rect.left - rect.width / 2;
            const relY = e.clientY - rect.top - rect.height / 2;
            gsap.to(el, { x: relX * 0.25, y: relY * 0.25, duration: 0.3, ease: 'power2.out' });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
        });
    });

    // Button shimmer on hover
    document.querySelectorAll('.btn-shimmer').forEach(shimmer => {
        const btn = shimmer.parentElement;
        btn.addEventListener('mouseenter', () => {
            gsap.fromTo(shimmer, { left: '-100%' }, { left: '100%', duration: 0.6, ease: 'power2.inOut' });
        });
    });
})();
