/* ================================================
   NYXTARA — NAVBAR SYSTEM
   ================================================ */
(function () {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    if (!navbar) return;

    let lastScroll = 0;
    const SCROLL_THRESHOLD = 80;

    /* ---- Scroll-based capsule morph + hide/show ---- */
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        // Glass capsule morph
        if (currentScroll > SCROLL_THRESHOLD) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Hide on scroll down, show on scroll up
        if (currentScroll > lastScroll && currentScroll > 300) {
            navbar.classList.add('hidden');
        } else {
            navbar.classList.remove('hidden');
        }
        lastScroll = currentScroll;
    });

    /* ---- Active link highlight ---- */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        const scrollY = window.scrollY + 200;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', updateActiveLink);

    /* ---- Smooth scroll on nav click ---- */
    document.querySelectorAll('.nav-link, .mobile-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (!target) return;

            // Close mobile menu if open
            if (mobileMenu && mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                hamburger.classList.remove('active');
                document.body.style.overflow = '';
            }

            gsap.to(window, {
                scrollTo: { y: target, offsetY: 80 },
                duration: 1.2,
                ease: 'power3.inOut'
            });
        });
    });

    /* ---- Mobile Menu ---- */
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = isOpen ? 'hidden' : '';

            if (isOpen) {
                // Animate mobile links in
                gsap.fromTo('.mobile-link',
                    { y: 40, opacity: 0 },
                    { y: 0, opacity: 1, stagger: 0.08, duration: 0.5, ease: 'power3.out', delay: 0.2 }
                );
            }
        });
    }

    /* ---- Navbar entry animation ---- */
    window.addEventListener('preloader-done', () => {
        gsap.fromTo(navbar,
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.3 }
        );
    });
})();
