/* ================================================
   PRELOADER — counter, logo SVG draw, split reveal
   ================================================ */
(function () {
    const preloader = document.querySelector('.preloader');
    if (!preloader) return;

    const hex = preloader.querySelector('.preloader-hex');
    const text = preloader.querySelector('.preloader-text');
    const counter = preloader.querySelector('.preloader-counter');
    const overlayTop = preloader.querySelector('.preloader-overlay-top');
    const overlayBottom = preloader.querySelector('.preloader-overlay-bottom');

    // Set initial states
    gsap.set(text, { opacity: 0, y: 20 });
    gsap.set(counter, { opacity: 0 });

    // SVG draw
    if (hex) {
        const len = hex.getTotalLength ? hex.getTotalLength() : 400;
        gsap.set(hex, { strokeDasharray: len, strokeDashoffset: len });
    }

    const tl = gsap.timeline({
        onComplete: () => {
            preloader.style.display = 'none';
            document.body.style.overflow = '';
            // Dispatch custom event for other scripts to listen
            window.dispatchEvent(new Event('preloader-done'));
        }
    });

    const counterProxy = { val: 0 };

    tl
        // Draw hexagon
        .to(hex, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' })
        // Show name
        .to(text, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        // Show and animate counter
        .to(counter, { opacity: 1, duration: 0.3 }, '-=0.2')
        .to(counterProxy, {
            val: 100, duration: 1.8, ease: 'power1.inOut',
            onUpdate() {
                counter.textContent = Math.round(counterProxy.val) + '%';
            }
        })
        // Fade out content
        .to([text, counter], { y: -40, opacity: 0, duration: 0.4, ease: 'power2.in' })
        // Split overlay
        .to(overlayTop, { yPercent: -100, duration: 1, ease: 'power4.inOut' }, '+=0.1')
        .to(overlayBottom, { yPercent: 100, duration: 1, ease: 'power4.inOut' }, '<');

    // Lock scroll during preloader
    document.body.style.overflow = 'hidden';
})();
