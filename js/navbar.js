/* ================================================
   NYXTARA — NAVBAR SYSTEM (Multi-Page Ready)
   ================================================ */
(function () {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    if (!navbar) return;

    let lastScroll = 0;
    const SCROLL_THRESHOLD = 80;

    /* ---- Scroll-based capsule morph + hide/show ---- */
    /* ---- Scroll-based capsule morph + hide/show ---- */
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        // Stage 1: Glass Capsule
        if (currentScroll > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Stage 2: Compact + Color Shift
        if (currentScroll > 300) {
            navbar.classList.add('scroll-deep');
        } else {
            navbar.classList.remove('scroll-deep');
        }

        // Stage 3: Ultra-compact Mini Pill
        if (currentScroll > 600) {
            navbar.classList.add('scroll-ultra');
        } else {
            navbar.classList.remove('scroll-ultra');
        }

        // Hide on scroll down (only after Stage 3 starts)
        if (currentScroll > lastScroll && currentScroll > 700) {
            navbar.classList.add('hidden');
        } else {
            navbar.classList.remove('hidden');
        }
        lastScroll = currentScroll;
    });

    /* ---- Active link indicator (sliding pill) ---- */
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-link');
    const indicator = document.createElement('div');
    indicator.classList.add('nav-indicator');
    if (navLinksContainer) navLinksContainer.appendChild(indicator);

    function moveIndicator(link) {
        if (!link || !navLinksContainer) return;
        const rect = link.getBoundingClientRect();
        const parentRect = navLinksContainer.getBoundingClientRect();
        indicator.style.width = rect.width + 'px';
        indicator.style.left = (rect.left - parentRect.left) + 'px';
        indicator.style.opacity = '1';
    }

    // Position indicator on current active link
    const activeLink = document.querySelector('.nav-link.active');
    if (activeLink) {
        // Wait for fonts to load
        requestAnimationFrame(() => {
            setTimeout(() => moveIndicator(activeLink), 100);
        });
    }

    // Hover effect — move indicator to hovered link
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', () => moveIndicator(link));
    });

    // Reset to active link on mouseleave
    if (navLinksContainer) {
        navLinksContainer.addEventListener('mouseleave', () => {
            const current = document.querySelector('.nav-link.active');
            if (current) {
                moveIndicator(current);
            } else {
                indicator.style.opacity = '0';
            }
        });
    }

    /* ---- Navigation click handler (multi-page aware) ---- */
    document.querySelectorAll('.nav-link, .mobile-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // If it's a page link (not a hash), let the browser handle it normally
            if (!href || !href.startsWith('#')) {
                // Close mobile menu if open
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                    document.body.style.overflow = '';
                }
                return; // Allow default browser navigation
            }

            // Hash link — smooth scroll within the same page
            e.preventDefault();
            const target = document.querySelector(href);
            if (!target) return;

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
                gsap.fromTo('.mobile-link',
                    { y: 40, opacity: 0 },
                    { y: 0, opacity: 1, stagger: 0.08, duration: 0.5, ease: 'power3.out', delay: 0.2 }
                );
            }
        });
    }

    /* ---- Navbar entry animation ---- */
    const animateIn = () => {
        gsap.fromTo(navbar,
            { y: -100, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: 'power3.out',
                delay: 0.3,
                onComplete: () => {
                    // Clear inline styles so CSS classes can take over
                    gsap.set(navbar, { clearProps: "all" });
                }
            }
        );
    };

    // Support both preloader and direct load
    window.addEventListener('preloader-done', animateIn);
    if (!document.getElementById('preloader')) {
        animateIn();
    }

    /* ---- Window resize — reposition indicator ---- */
    window.addEventListener('resize', () => {
        const current = document.querySelector('.nav-link.active');
        if (current) moveIndicator(current);
    });
})();
