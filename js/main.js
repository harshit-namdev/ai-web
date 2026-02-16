/* ================================================
   MAIN.JS — Entry point, Lenis smooth scroll
   ================================================ */
(function () {
    /* ---- Lenis Smooth Scroll ---- */
    let lenis;

    function initLenis() {
        if (typeof Lenis === 'undefined') return;

        lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smooth: true,
            smoothTouch: false
        });

        // Sync with GSAP ScrollTrigger
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => { lenis.raf(time * 1000); });
        gsap.ticker.lagSmoothing(0);
    }

    /* ---- Contact Form Handler ---- */
    function initContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('.btn');
            const span = btn.querySelector('span');
            const origText = span.textContent;

            // Loading state
            span.textContent = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                span.textContent = '✓ Sent!';
                btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';

                setTimeout(() => {
                    span.textContent = origText;
                    btn.style.background = '';
                    btn.disabled = false;
                    form.reset();
                }, 2000);
            }, 1500);
        });
    }

    /* ---- Initialize ---- */
    window.addEventListener('DOMContentLoaded', () => {
        initLenis();
        initContactForm();
    });
})();
