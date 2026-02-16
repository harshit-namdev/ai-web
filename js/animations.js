/* ================================================
   ANIMATIONS.JS — All section GSAP animations
   FIXED: using gsap.fromTo with proper defaults 
   ================================================ */
(function () {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, TextPlugin);

    /* Helper: standard scroll-triggered "from" animation 
       Key fix: we set initial states manually THEN animate, 
       so elements aren't invisible before ScrollTrigger fires */
    function revealFrom(targets, fromVars, triggerEl, extraConfig) {
        const trigger = triggerEl || targets;
        const cfg = Object.assign({
            start: 'top 85%',
            toggleActions: 'play none none none'
        }, extraConfig || {});

        return gsap.fromTo(targets,
            Object.assign({ opacity: 0 }, fromVars),
            Object.assign({
                opacity: 1, x: 0, y: 0, scale: 1,
                filter: 'none', clipPath: 'none',
                duration: 0.8, ease: 'power3.out',
                scrollTrigger: {
                    trigger: trigger,
                    start: cfg.start,
                    toggleActions: cfg.toggleActions
                }
            }, fromVars.__to || {})
        );
    }

    function init() {
        initHero();
        initAbout();
        initServices();
        initSolutions();
        initTech();
        initFeatures();
        initWork();
        initProcess();
        initTestimonials();
        initTeam();
        initBlog();
        initContact();
        initCTA();
        initFooter();
        initGlobalEffects();
        initSectionSeparators();
        initGradientMeshParallax();

        // Refresh ScrollTrigger after all animations are set
        ScrollTrigger.refresh();
    }

    // Start after preloader
    window.addEventListener('preloader-done', () => {
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                init();
            });
        });
    });

    // Fallback: if preloader takes too long or doesn't fire
    let initDone = false;
    window.addEventListener('preloader-done', () => { initDone = true; });
    setTimeout(() => {
        if (!initDone) {
            const pre = document.querySelector('.preloader');
            if (pre) { pre.style.display = 'none'; }
            document.body.style.overflow = '';
            init();
            initDone = true;
        }
    }, 6000);

    /* ============================================
       HERO SECTION
       ============================================ */
    function initHero() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;

        // Split text if available
        if (typeof Splitting !== 'undefined') {
            Splitting();
        }

        const tl = gsap.timeline({ delay: 0.1 });

        // Badge
        gsap.set('.hero-badge', { opacity: 0, y: 30 });
        tl.to('.hero-badge', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' });

        // Hero lines — premium char-by-char
        const heroChars = heroSection.querySelectorAll('.hero-line .char');
        if (heroChars.length) {
            gsap.set(heroChars, { opacity: 0, y: 80, rotateX: -60, filter: 'blur(8px)' });
            tl.to(heroChars, {
                opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)',
                stagger: 0.02, duration: 0.7, ease: 'power4.out'
            }, '-=0.3');
        } else {
            gsap.set('.hero-line', { opacity: 0, y: 60, filter: 'blur(6px)' });
            tl.to('.hero-line', {
                opacity: 1, y: 0, filter: 'blur(0px)',
                stagger: 0.15, duration: 0.8, ease: 'power3.out'
            }, '-=0.3');
        }

        // Subtitle
        gsap.set('.hero-subtitle', { opacity: 0, y: 20 });
        tl.to('.hero-subtitle', {
            opacity: 1, y: 0, duration: 0.8, ease: 'power2.out'
        }, '-=0.4');

        // CTA buttons
        gsap.set('.hero-cta .btn', { opacity: 0, y: 30 });
        tl.to('.hero-cta .btn', {
            opacity: 1, y: 0, stagger: 0.15,
            duration: 0.7, ease: 'back.out(1.7)'
        }, '-=0.4');

        // Floating elements - continuous
        document.querySelectorAll('.float-el').forEach(el => {
            gsap.to(el, {
                y: 'random(-25, 25)', x: 'random(-15, 15)',
                rotation: 'random(-10, 10)',
                duration: 'random(3, 6)',
                yoyo: true, repeat: -1, ease: 'sine.inOut',
                delay: Math.random() * 2
            });
        });

        // Gradient orbs
        gsap.to('.orb-1', { scale: 1.15, opacity: 0.7, duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
        gsap.to('.orb-2', { scale: 1.2, opacity: 0.5, duration: 5, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1 });

        // Hero scroll fade-out
        gsap.to('.hero-content', {
            y: -80, opacity: 0, scale: 0.97,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero-section',
                start: '30% top',
                end: '80% top',
                scrub: 1
            }
        });

        // Orb parallax
        gsap.to('.orb-1', { y: -120, scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: 1 } });
        gsap.to('.orb-2', { y: 80, scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: 1 } });

        // Mouse parallax
        heroSection.addEventListener('mousemove', e => {
            const xR = (e.clientX / window.innerWidth - 0.5) * 2;
            const yR = (e.clientY / window.innerHeight - 0.5) * 2;
            gsap.to('.orb-1', { x: xR * 30, y: yR * 20, duration: 0.8 });
            gsap.to('.orb-2', { x: xR * -20, y: yR * -15, duration: 1 });
        });

        // Logo marquee
        const logoTrack = document.querySelector('.logos-track');
        if (logoTrack) {
            logoTrack.innerHTML += logoTrack.innerHTML;
            gsap.to(logoTrack, { xPercent: -50, duration: 25, ease: 'none', repeat: -1 });
        }

        // Particles.js
        if (typeof particlesJS !== 'undefined') {
            particlesJS('particles-js', {
                particles: {
                    number: { value: 60, density: { enable: true, value_area: 1000 } },
                    color: { value: ['#7c3aed', '#06b6d4', '#8b5cf6'] },
                    shape: { type: 'circle' },
                    opacity: { value: 0.3, random: true },
                    size: { value: 2, random: true },
                    line_linked: { enable: true, distance: 150, color: '#7c3aed', opacity: 0.08, width: 1 },
                    move: { enable: true, speed: 0.8, direction: 'none', random: true, out_mode: 'out' }
                },
                interactivity: {
                    events: { onhover: { enable: true, mode: 'grab' }, resize: true },
                    modes: { grab: { distance: 150, line_linked: { opacity: 0.2 } } }
                }
            });
        }
    }

    /* ============================================
       ABOUT
       ============================================ */
    function initAbout() {
        const section = document.querySelector('.about-section');
        if (!section) return;

        gsap.fromTo(section.querySelector('.section-label'),
            { x: -50, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: section, start: 'top 80%' } }
        );
        gsap.fromTo(section.querySelector('.section-title'),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 75%' } }
        );
        gsap.fromTo(section.querySelectorAll('.about-text'),
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.15, duration: 0.7, scrollTrigger: { trigger: section, start: 'top 70%' } }
        );

        // Stat cards with shine sweep
        gsap.fromTo('.stat-card',
            { scale: 0.85, opacity: 0 },
            { scale: 1, opacity: 1, stagger: 0.12, duration: 0.6, ease: 'back.out(1.5)', scrollTrigger: { trigger: '.stats-grid', start: 'top 85%' } }
        );

        // Shine sweep on stat cards
        document.querySelectorAll('.stat-card').forEach(card => {
            const shine = document.createElement('div');
            shine.style.cssText = `
                position:absolute;top:0;left:-100%;width:60%;height:100%;
                background:linear-gradient(90deg,transparent,rgba(255,255,255,0.04),transparent);
                pointer-events:none;z-index:1;transform:skewX(-15deg);
            `;
            card.style.position = 'relative';
            card.style.overflow = 'hidden';
            card.appendChild(shine);
            card.addEventListener('mouseenter', () => {
                gsap.fromTo(shine, { left: '-100%' }, { left: '200%', duration: 0.8, ease: 'power2.inOut' });
            });
        });

        // Count up
        document.querySelectorAll('.stat-number[data-count]').forEach(num => {
            const target = parseInt(num.dataset.count);
            const proxy = { val: 0 };
            gsap.to(proxy, {
                val: target, duration: 2, ease: 'power2.out',
                onUpdate() { num.textContent = Math.round(proxy.val); },
                scrollTrigger: { trigger: num, start: 'top 85%' }
            });
        });

        // Divider
        gsap.to('.gradient-divider', {
            scaleX: 1, duration: 1.2, ease: 'power2.inOut',
            scrollTrigger: { trigger: '.gradient-divider', start: 'top 92%' }
        });
    }

    /* ============================================
       SERVICES — Bento Grid
       ============================================ */
    function initServices() {
        const section = document.querySelector('.services-section');
        if (!section) return;

        gsap.fromTo(section.querySelector('.section-label'),
            { x: -40, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: section, start: 'top 80%' } }
        );
        gsap.fromTo(section.querySelector('.section-title'),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, scrollTrigger: { trigger: section, start: 'top 75%' } }
        );

        // Batch bento cards with stagger cascade
        const bentoCards = gsap.utils.toArray('.bento-card');
        bentoCards.forEach((card, i) => {
            gsap.fromTo(card,
                { y: 60, opacity: 0, scale: 0.95, filter: 'blur(4px)' },
                {
                    y: 0, opacity: 1, scale: 1, filter: 'blur(0px)',
                    duration: 0.7, ease: 'power3.out',
                    delay: i * 0.08,
                    scrollTrigger: { trigger: card, start: 'top 90%' }
                }
            );
        });

        // Spotlight effect
        document.querySelectorAll('.spotlight-card').forEach(card => {
            const spotlight = card.querySelector('.card-spotlight');
            if (!spotlight) return;
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                spotlight.style.background = `radial-gradient(500px circle at ${x}px ${y}px, rgba(124,58,237,0.08), transparent 40%)`;
            });
        });

        // Neural net canvas
        initNeuralNet();

        // Tilt
        if (typeof VanillaTilt !== 'undefined') {
            VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
                max: 8, speed: 400, glare: true, 'max-glare': 0.08
            });
        }
    }

    function initNeuralNet() {
        const canvas = document.getElementById('neuralCanvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let w, h, nodes = [];

        function resize() {
            const rect = canvas.parentElement.getBoundingClientRect();
            w = canvas.width = rect.width;
            h = canvas.height = rect.height;
        }
        resize();
        window.addEventListener('resize', resize);

        for (let i = 0; i < 20; i++) {
            nodes.push({
                x: Math.random() * (w || 300), y: Math.random() * (h || 200),
                vx: (Math.random() - 0.5) * 0.6, vy: (Math.random() - 0.5) * 0.6,
                r: 3 + Math.random() * 3
            });
        }

        function draw() {
            ctx.clearRect(0, 0, w, h);
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[i].x - nodes[j].x;
                    const dy = nodes[i].y - nodes[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(nodes[i].x, nodes[i].y);
                        ctx.lineTo(nodes[j].x, nodes[j].y);
                        ctx.strokeStyle = `rgba(124,58,237,${0.15 * (1 - dist / 120)})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }
            nodes.forEach(n => {
                n.x += n.vx; n.y += n.vy;
                if (n.x < 0 || n.x > w) n.vx *= -1;
                if (n.y < 0 || n.y > h) n.vy *= -1;
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(124,58,237,0.5)';
                ctx.fill();
            });
            requestAnimationFrame(draw);
        }
        draw();
    }

    /* ============================================
       SOLUTIONS — Horizontal Scroll
       ============================================ */
    function initSolutions() {
        const section = document.querySelector('.solutions-section');
        const track = document.querySelector('.solutions-track');
        if (!section || !track) return;

        gsap.fromTo(section.querySelector('.section-label'),
            { x: -40, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: section, start: 'top 80%' } }
        );
        gsap.fromTo(section.querySelector('.section-title'),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, scrollTrigger: { trigger: section, start: 'top 75%' } }
        );

        const cards = gsap.utils.toArray('.solution-card');
        if (cards.length < 2) return;

        const getScrollAmount = () => track.scrollWidth - window.innerWidth;

        gsap.to(track, {
            x: () => -getScrollAmount(),
            ease: 'none',
            scrollTrigger: {
                trigger: '.solutions-scroll-wrap',
                pin: true,
                scrub: 1,
                end: () => '+=' + getScrollAmount(),
                invalidateOnRefresh: true
            }
        });
    }

    /* ============================================
       TECH STACK — Orbital
       ============================================ */
    function initTech() {
        const section = document.querySelector('.tech-section');
        if (!section) return;

        gsap.fromTo(section.querySelector('.section-label'),
            { x: -40, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: section, start: 'top 80%' } }
        );
        gsap.fromTo(section.querySelector('.section-title'),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, scrollTrigger: { trigger: section, start: 'top 75%' } }
        );

        gsap.fromTo('.orbit-container',
            { scale: 0.6, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.orbit-container', start: 'top 85%' } }
        );

        // Rotate rings
        gsap.to('.ring-1', { rotation: 360, duration: 30, repeat: -1, ease: 'none' });
        gsap.to('.ring-2', { rotation: -360, duration: 45, repeat: -1, ease: 'none' });
        gsap.to('.ring-3', { rotation: 360, duration: 60, repeat: -1, ease: 'none' });

        // Position nodes
        positionNodes('.ring-1');
        positionNodes('.ring-2');
        positionNodes('.ring-3');

        // Counter-rotate nodes
        document.querySelectorAll('.ring-1 .tech-node').forEach(n => {
            gsap.to(n, { rotation: -360, duration: 30, repeat: -1, ease: 'none' });
        });
        document.querySelectorAll('.ring-2 .tech-node').forEach(n => {
            gsap.to(n, { rotation: 360, duration: 45, repeat: -1, ease: 'none' });
        });
        document.querySelectorAll('.ring-3 .tech-node').forEach(n => {
            gsap.to(n, { rotation: -360, duration: 60, repeat: -1, ease: 'none' });
        });
    }

    function positionNodes(ringSelector) {
        const ring = document.querySelector(ringSelector);
        if (!ring) return;
        const nodes = ring.querySelectorAll('.tech-node');
        const radius = ring.offsetWidth / 2;
        nodes.forEach((node, i) => {
            const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
            const x = Math.cos(angle) * radius + radius - 22;
            const y = Math.sin(angle) * radius + radius - 22;
            node.style.left = x + 'px';
            node.style.top = y + 'px';
        });
    }

    /* ============================================
       FEATURES
       ============================================ */
    function initFeatures() {
        const section = document.querySelector('.features-section');
        if (!section) return;

        gsap.fromTo(section.querySelector('.section-label'),
            { x: -40, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: section, start: 'top 80%' } }
        );
        gsap.fromTo(section.querySelector('.section-title'),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, scrollTrigger: { trigger: section, start: 'top 75%' } }
        );
        gsap.fromTo(section.querySelector('.section-desc'),
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, scrollTrigger: { trigger: section, start: 'top 70%' } }
        );

        // Feature items
        const items = gsap.utils.toArray('.feature-item');
        items.forEach((item, i) => {
            gsap.fromTo(item,
                { x: 60, opacity: 0 },
                {
                    x: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
                    delay: i * 0.1,
                    scrollTrigger: { trigger: item, start: 'top 88%' }
                }
            );
        });

        // Progress fill
        gsap.to('.progress-fill', {
            height: '100%',
            scrollTrigger: { trigger: '.features-section', start: 'top center', end: 'bottom center', scrub: true }
        });
    }

    /* ============================================
       CASE STUDIES
       ============================================ */
    function initWork() {
        const section = document.querySelector('.work-section');
        if (!section) return;

        gsap.fromTo(section.querySelector('.section-label'),
            { x: -40, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: section, start: 'top 80%' } }
        );
        gsap.fromTo(section.querySelector('.section-title'),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, scrollTrigger: { trigger: section, start: 'top 75%' } }
        );

        document.querySelectorAll('.project-card').forEach(card => {
            const img = card.querySelector('.project-image');
            const info = card.querySelector('.project-info');
            const isReverse = card.classList.contains('reverse');

            gsap.fromTo(img,
                { clipPath: isReverse ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' },
                {
                    clipPath: 'inset(0 0% 0 0%)', duration: 1, ease: 'power4.inOut',
                    scrollTrigger: { trigger: card, start: 'top 75%' }
                }
            );
            gsap.fromTo(info,
                { x: isReverse ? -60 : 60, opacity: 0 },
                {
                    x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
                    scrollTrigger: { trigger: card, start: 'top 70%' }
                }
            );
            gsap.fromTo(card.querySelectorAll('.project-tags span'),
                { scale: 0, opacity: 0 },
                {
                    scale: 1, opacity: 1, stagger: 0.08, duration: 0.4, ease: 'back.out(2)',
                    scrollTrigger: { trigger: card, start: 'top 65%' }
                }
            );

            // Parallax on image
            gsap.to(img.querySelector('.project-img-inner'), {
                y: -40,
                scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 1 }
            });
        });
    }

    /* ============================================
       PROCESS
       ============================================ */
    function initProcess() {
        const section = document.querySelector('.process-section');
        if (!section) return;

        gsap.fromTo(section.querySelector('.section-label'),
            { x: -40, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: section, start: 'top 80%' } }
        );
        gsap.fromTo(section.querySelector('.section-title'),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, scrollTrigger: { trigger: section, start: 'top 75%' } }
        );

        // Timeline fill
        gsap.to('.timeline-line-fill', {
            height: '100%',
            scrollTrigger: { trigger: '.timeline', start: 'top center', end: 'bottom center', scrub: true }
        });

        document.querySelectorAll('.timeline-step').forEach((step, i) => {
            const isOdd = i % 2 === 0;
            gsap.fromTo(step.querySelector('.step-body'),
                { x: isOdd ? -50 : 50, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: step, start: 'top 80%' } }
            );
            gsap.fromTo(step.querySelector('.step-node'),
                { scale: 0 },
                { scale: 1, duration: 0.4, ease: 'back.out(2)', scrollTrigger: { trigger: step, start: 'top 85%' } }
            );
        });
    }

    /* ============================================
       TESTIMONIALS
       ============================================ */
    function initTestimonials() {
        const section = document.querySelector('.testimonials-section');
        if (!section) return;

        gsap.fromTo(section.querySelector('.section-label'),
            { x: -40, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: section, start: 'top 80%' } }
        );
        gsap.fromTo(section.querySelector('.section-title'),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, scrollTrigger: { trigger: section, start: 'top 75%' } }
        );

        const cards = gsap.utils.toArray('.testimonial-card');
        cards.forEach((card, i) => {
            gsap.fromTo(card,
                { y: 40, opacity: 0, scale: 0.95 },
                {
                    y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out', delay: i * 0.12,
                    scrollTrigger: { trigger: '.testimonials-wrapper', start: 'top 85%' }
                }
            );
        });

        gsap.fromTo('.quote-mark',
            { scale: 0, rotation: -20 },
            {
                scale: 1, rotation: 0, stagger: 0.1, duration: 0.5, ease: 'back.out(2)',
                scrollTrigger: { trigger: '.testimonials-wrapper', start: 'top 80%' }
            }
        );
    }

    /* ============================================
       TEAM
       ============================================ */
    function initTeam() {
        const section = document.querySelector('.team-section');
        if (!section) return;

        gsap.fromTo(section.querySelector('.section-label'),
            { x: -40, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: section, start: 'top 80%' } }
        );
        gsap.fromTo(section.querySelector('.section-title'),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, scrollTrigger: { trigger: section, start: 'top 75%' } }
        );

        const members = gsap.utils.toArray('.team-member');
        members.forEach((m, i) => {
            gsap.fromTo(m,
                { y: 40, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: i * 0.1,
                    scrollTrigger: { trigger: '.team-grid', start: 'top 85%' }
                }
            );
        });

        gsap.fromTo('.member-avatar',
            { clipPath: 'circle(0% at 50% 50%)' },
            {
                clipPath: 'circle(50% at 50% 50%)', duration: 0.8, stagger: 0.15, ease: 'power3.out',
                scrollTrigger: { trigger: '.team-grid', start: 'top 80%' }
            }
        );
    }

    /* ============================================
       BLOG
       ============================================ */
    function initBlog() {
        const section = document.querySelector('.blog-section');
        if (!section) return;

        gsap.fromTo(section.querySelector('.section-label'),
            { x: -40, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: section, start: 'top 80%' } }
        );
        gsap.fromTo(section.querySelector('.section-title'),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, scrollTrigger: { trigger: section, start: 'top 75%' } }
        );

        const cards = gsap.utils.toArray('.blog-card');
        cards.forEach((card, i) => {
            gsap.fromTo(card,
                { y: 50, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: i * 0.12,
                    scrollTrigger: { trigger: '.blog-grid', start: 'top 85%' }
                }
            );
        });
    }

    /* ============================================
       CONTACT
       ============================================ */
    function initContact() {
        const section = document.querySelector('.contact-section');
        if (!section) return;

        gsap.fromTo(section.querySelector('.section-label'),
            { x: -40, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: section, start: 'top 80%' } }
        );
        gsap.fromTo(section.querySelector('.section-title'),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, scrollTrigger: { trigger: section, start: 'top 75%' } }
        );
        gsap.fromTo(section.querySelector('.section-desc'),
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, scrollTrigger: { trigger: section, start: 'top 70%' } }
        );

        const items = gsap.utils.toArray('.contact-item');
        items.forEach((item, i) => {
            gsap.fromTo(item,
                { x: -30, opacity: 0 },
                {
                    x: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: i * 0.1,
                    scrollTrigger: { trigger: '.contact-items', start: 'top 88%' }
                }
            );
        });

        gsap.fromTo('.contact-form-wrap',
            { x: 50, opacity: 0 },
            {
                x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
                scrollTrigger: { trigger: '.contact-form-wrap', start: 'top 85%' }
            }
        );

        const fields = gsap.utils.toArray('.form-field');
        fields.forEach((field, i) => {
            gsap.fromTo(field,
                { y: 20, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.5, delay: i * 0.08,
                    scrollTrigger: { trigger: '.contact-form', start: 'top 88%' }
                }
            );
        });
    }

    /* ============================================
       CTA
       ============================================ */
    function initCTA() {
        const section = document.querySelector('.cta-section');
        if (!section) return;

        gsap.to('.cta-aurora', {
            x: 'random(-80, 80)', y: 'random(-40, 40)', scale: 'random(0.9, 1.2)',
            duration: 8, yoyo: true, repeat: -1, ease: 'sine.inOut'
        });
        gsap.to('.cta-aurora-2', {
            x: 'random(-60, 60)', y: 'random(-30, 30)', scale: 'random(0.85, 1.15)',
            duration: 10, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2
        });

        gsap.fromTo('.cta-title',
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 75%' } }
        );
        gsap.fromTo('.cta-subtitle',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, scrollTrigger: { trigger: section, start: 'top 70%' } }
        );

        const btns = gsap.utils.toArray('.cta-buttons .btn');
        btns.forEach((btn, i) => {
            gsap.fromTo(btn,
                { y: 30, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.7, ease: 'back.out(1.7)', delay: i * 0.15,
                    scrollTrigger: { trigger: section, start: 'top 65%' }
                }
            );
        });
    }

    /* ============================================
       FOOTER
       ============================================ */
    function initFooter() {
        const footer = document.querySelector('.footer');
        if (!footer) return;

        gsap.fromTo('.footer-logo-text',
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, scrollTrigger: { trigger: footer, start: 'top 92%' } }
        );

        const cols = gsap.utils.toArray('.footer-col');
        cols.forEach((col, i) => {
            gsap.fromTo(col,
                { y: 20, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.5, delay: i * 0.06,
                    scrollTrigger: { trigger: footer, start: 'top 90%' }
                }
            );
        });

        gsap.fromTo('.social-links a',
            { scale: 0, rotation: -90 },
            {
                scale: 1, rotation: 0, stagger: 0.08, duration: 0.4, ease: 'back.out(1.7)',
                scrollTrigger: { trigger: '.social-links', start: 'top 95%' }
            }
        );

        // Back to top
        const btn = document.getElementById('backToTop');
        if (btn) {
            btn.addEventListener('click', () => {
                gsap.to(window, { scrollTo: 0, duration: 1.5, ease: 'power3.inOut' });
            });
        }
    }

    /* ============================================
       GLOBAL EFFECTS
       ============================================ */
    function initGlobalEffects() {
        // Scroll progress bar
        gsap.to('.scroll-progress-bar', {
            width: '100%', ease: 'none',
            scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.3 }
        });

        // Beam sweep
        setInterval(() => {
            const sections = document.querySelectorAll('.section');
            const target = sections[Math.floor(Math.random() * sections.length)];
            if (!target) return;
            const beam = document.createElement('div');
            beam.style.cssText = `
                position:absolute;top:0;left:-100%;width:200px;height:100%;
                background:linear-gradient(90deg,transparent,rgba(124,58,237,0.04),transparent);
                pointer-events:none;z-index:0;transform:rotate(15deg);
            `;
            target.appendChild(beam);
            gsap.to(beam, {
                left: '120%', duration: 2.5, ease: 'power2.inOut',
                onComplete: () => beam.remove()
            });
        }, 8000);

        // Hover parallax on glass-cards
        document.querySelectorAll('.glass-card').forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                gsap.to(card, {
                    rotateY: x * 5, rotateX: -y * 5,
                    duration: 0.4, ease: 'power2.out',
                    transformPerspective: 1000
                });
            });
            card.addEventListener('mouseleave', () => {
                gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
            });
        });

        // Magnetic effect on nav links
        document.querySelectorAll('.arrow-link').forEach(link => {
            link.addEventListener('mouseenter', () => {
                gsap.to(link.querySelector('i'), { x: 5, duration: 0.3, ease: 'power2.out' });
            });
            link.addEventListener('mouseleave', () => {
                gsap.to(link.querySelector('i'), { x: 0, duration: 0.3, ease: 'power2.out' });
            });
        });
    }

    /* ============================================
       SECTION SEPARATORS
       ============================================ */
    function initSectionSeparators() {
        document.querySelectorAll('.section-separator').forEach(sep => {
            gsap.fromTo(sep,
                { scaleX: 0, opacity: 0 },
                {
                    scaleX: 1, opacity: 1, duration: 1.2, ease: 'power2.inOut',
                    scrollTrigger: { trigger: sep, start: 'top 90%' }
                }
            );
        });
    }

    /* ============================================
       GRADIENT MESH PARALLAX
       ============================================ */
    function initGradientMeshParallax() {
        document.querySelectorAll('.gradient-mesh').forEach(mesh => {
            gsap.to(mesh, {
                y: -50,
                scrollTrigger: {
                    trigger: mesh.parentElement,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                }
            });
        });
    }

})();
