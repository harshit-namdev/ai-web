/* ================================================
   NYXTARA — MAIN ENTRY POINT
   ================================================ */
(function () {
    /* ---- Lenis Smooth Scroll ---- */
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        touchMultiplier: 1.5,
        infinite: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    /* ---- Scroll Progress Bar ---- */
    const progressBar = document.querySelector('.scroll-progress-bar');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    }

    /* ---- Contact Form ---- */
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const btnText = btn.querySelector('span');
            const originalText = btnText.textContent;

            // Morphing button state
            gsap.to(btn, { width: 60, borderRadius: '50%', duration: 0.4, ease: 'power2.inOut' });
            btnText.textContent = '✓';

            setTimeout(() => {
                gsap.to(btn, { width: '100%', borderRadius: '60px', duration: 0.4, ease: 'power2.inOut' });
                btnText.textContent = 'Sent!';
                setTimeout(() => { btnText.textContent = originalText; }, 2000);
            }, 1500);

            form.reset();
        });
    }

    /* ---- Prefers Reduced Motion ---- */
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) {
        gsap.globalTimeline.timeScale(0);
        document.querySelectorAll('[style*="animation"]').forEach(el => {
            el.style.animation = 'none';
        });
    }
})();
