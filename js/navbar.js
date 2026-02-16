/* ================================================
   NAVBAR — scroll behavior, glassmorphism, mobile
   ================================================ */
(function () {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!navbar) return;

    /* ---- SCROLL — glassmorphism + hide/show ---- */
    let lastScroll = 0;
    let ticking = false;

    function updateNavbar() {
        const scrollY = window.scrollY || window.pageYOffset;

        // Glassmorphism toggle
        if (scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Hide on scroll down, show on scroll up
        if (scrollY > 500) {
            if (scrollY > lastScroll && !navbar.classList.contains('hidden')) {
                navbar.classList.add('hidden');
            } else if (scrollY < lastScroll && navbar.classList.contains('hidden')) {
                navbar.classList.remove('hidden');
            }
        } else {
            navbar.classList.remove('hidden');
        }

        lastScroll = scrollY;
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    }, { passive: true });

    /* ---- ACTIVE LINK from scroll position ---- */
    const sections = document.querySelectorAll('section[id]');
    function highlightNav() {
        const scrollY = window.scrollY + 200;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) {
                if (scrollY >= top && scrollY < top + height) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    }
    window.addEventListener('scroll', highlightNav, { passive: true });

    /* ---- SMOOTH SCROLL nav links ---- */
    document.querySelectorAll('.nav-link, .mobile-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const id = link.getAttribute('href');
            const target = document.querySelector(id);
            if (target) {
                gsap.to(window, {
                    scrollTo: { y: target, offsetY: 80 },
                    duration: 1.2,
                    ease: 'power3.inOut'
                });
            }
            // Close mobile menu
            if (mobileMenu && mobileMenu.classList.contains('active')) {
                closeMobileMenu();
            }
        });
    });

    /* ---- MOBILE MENU ---- */
    function openMobileMenu() {
        hamburger.classList.add('active');
        mobileMenu.classList.add('active');
        gsap.fromTo(mobileLinks, { y: 30, opacity: 0 }, {
            y: 0, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'power3.out', delay: 0.2
        });
    }
    function closeMobileMenu() {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        gsap.set(mobileLinks, { y: 30, opacity: 0 });
    }
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            if (mobileMenu.classList.contains('active')) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });
    }

    /* ---- NAVBAR ENTRY ANIMATION ---- */
    window.addEventListener('preloader-done', () => {
        gsap.from(navbar, { y: -100, opacity: 0, duration: 0.8, ease: 'power3.out' });
        gsap.from('.nav-link', { y: -15, opacity: 0, stagger: 0.08, duration: 0.5, ease: 'back.out(1.7)', delay: 0.3 });
    });
})();
