/* ================================================
   NYXTARA — CINEMATIC PRELOADER
   ================================================ */
(function () {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const counter = preloader.querySelector('.preloader-counter');
    const line = preloader.querySelector('.preloader-line');
    const brand = preloader.querySelector('.preloader-brand');
    const cols = preloader.querySelectorAll('.preloader-col');

    // Lock scroll
    document.body.style.overflow = 'hidden';
    document.body.style.height = '100vh';

    const tl = gsap.timeline({
        onComplete: () => {
            preloader.style.pointerEvents = 'none';
            document.body.style.overflow = '';
            document.body.style.height = '';
            window.dispatchEvent(new Event('preloader-done'));
        }
    });

    // Counter animation 000 → 100
    let count = { val: 0 };
    tl.to(count, {
        val: 100,
        duration: 2.5,
        ease: 'power2.inOut',
        onUpdate: () => {
            counter.textContent = String(Math.round(count.val)).padStart(3, '0');
        }
    })
        // Loading line grows
        .to(line, { width: '100%', duration: 2.5, ease: 'power2.inOut' }, 0)
        // Brand fades in
        .to(brand, { opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.5)
        // Counter & brand flip out
        .to(counter, { rotateX: 90, opacity: 0, duration: 0.5, ease: 'power2.in' }, 2.6)
        .to(brand, { opacity: 0, y: 20, duration: 0.4 }, 2.6)
        .to(line, { opacity: 0, duration: 0.3 }, 2.6);

    // Column wipe — stagger from center outward
    const colOrder = [3, 2, 4, 1, 5, 0, 6]; // center out
    colOrder.forEach((i, idx) => {
        tl.to(cols[i], {
            scaleY: 0,
            transformOrigin: idx % 2 === 0 ? 'top' : 'bottom',
            duration: 0.6,
            ease: 'power3.inOut'
        }, 3.0 + idx * 0.08);
    });

    // Remove preloader from DOM after animation
    tl.set(preloader, { display: 'none' }, '+=0.1');
})();
