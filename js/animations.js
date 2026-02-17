/* ================================================
   NYXTARA — MASTER ANIMATION CONTROLLER
   ================================================ */
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, TextPlugin);

/* ---- UTILITY: Reveal helper ---- */
function revealFrom(selector, vars = {}) {
    gsap.utils.toArray(selector).forEach(el => {
        gsap.from(el, {
            y: vars.y ?? 60,
            x: vars.x ?? 0,
            opacity: 0,
            duration: vars.duration ?? 1,
            ease: vars.ease ?? 'power3.out',
            delay: vars.delay ?? 0,
            scrollTrigger: {
                trigger: el,
                start: vars.start ?? 'top 85%',
                toggleActions: 'play none none none',
            },
            ...vars
        });
    });
}

/* ================================================
   HERO SECTION
   ================================================ */
function initHero() {
    // Split hero title characters
    Splitting({ target: '[data-splitting]', by: 'chars' });

    const heroTl = gsap.timeline({ delay: 0.2 });

    // Character cascade
    heroTl.from('.hero-title .char', {
        y: 80, rotateX: -90, opacity: 0, transformOrigin: 'top center',
        stagger: 0.03, duration: 0.8, ease: 'back.out(1.5)'
    })
        // Subtitle blur reveal word by word
        .from('.hero-subtitle', {
            opacity: 0, y: 30, filter: 'blur(10px)',
            duration: 1, ease: 'power3.out'
        }, '-=0.4')
        // Badge
        .from('.hero-badge', {
            scale: 0, opacity: 0, duration: 0.6, ease: 'back.out(2)'
        }, '-=0.6')
        // CTA buttons
        .from('.hero-cta .btn', {
            y: 30, opacity: 0, stagger: 0.15, duration: 0.7, ease: 'power3.out'
        }, '-=0.3');

    // Badge floating animation
    gsap.to('.hero-badge', {
        y: -8, duration: 2, ease: 'sine.inOut', yoyo: true, repeat: -1
    });

    // Floating elements parallax
    document.querySelectorAll('.float-el').forEach(el => {
        const depth = parseInt(el.dataset.depth) || 1;
        const speed = depth * 30;
        gsap.to(el, {
            y: -speed, ease: 'none',
            scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: 1 }
        });
        // Gentle float
        gsap.to(el, { y: `+=${10 + depth * 5}`, duration: 3 + depth, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    });

    // Hero scroll-away
    gsap.to('.hero-content', {
        y: -100, opacity: 0, scale: 0.95,
        scrollTrigger: { trigger: '.hero-section', start: 'center center', end: 'bottom top', scrub: 1 }
    });

    // Client logos marquee (GSAP velocity-controlled)
    const track = document.querySelector('.logos-track');
    if (track) {
        const w = track.scrollWidth / 2;
        gsap.to(track, { x: -w, duration: 25, ease: 'none', repeat: -1 });
    }

    // Gradient text animation
    gsap.to('.gradient-text-animated', {
        backgroundPosition: '200% center', duration: 4, ease: 'none', repeat: -1
    });

    // Meteor shower
    initMeteors();

    // Particles
    initParticles();
}

function initMeteors() {
    const container = document.getElementById('meteorContainer');
    if (!container) return;
    function spawnMeteor() {
        const meteor = document.createElement('div');
        meteor.className = 'meteor';
        meteor.style.top = Math.random() * 40 + '%';
        meteor.style.left = Math.random() * 100 + '%';
        meteor.style.animationDuration = (1 + Math.random() * 1.5) + 's';
        meteor.style.opacity = '1';
        container.appendChild(meteor);
        setTimeout(() => meteor.remove(), 3000);
    }
    setInterval(spawnMeteor, 800 + Math.random() * 1200);
}

function initParticles() {
    if (typeof particlesJS === 'undefined') return;
    particlesJS('particles-js', {
        particles: {
            number: { value: 40, density: { enable: true, value_area: 1000 } },
            color: { value: ['#7c3aed', '#06b6d4', '#8b5cf6'] },
            opacity: { value: 0.3, random: true },
            size: { value: 2, random: true },
            line_linked: { enable: true, distance: 120, color: '#7c3aed', opacity: 0.08, width: 1 },
            move: { enable: true, speed: 0.8, direction: 'none', random: true, out_mode: 'out' }
        },
        interactivity: {
            events: { onhover: { enable: true, mode: 'grab' } },
            modes: { grab: { distance: 140, line_linked: { opacity: 0.2 } } }
        }
    });
}

/* ================================================
   ABOUT SECTION
   ================================================ */
function initAbout() {
    // Section title reveal
    revealFrom('.about-section .section-title', { y: 50 });

    // Scroll-driven text color fill
    const fillText = document.querySelector('.scroll-color-fill');
    if (fillText) {
        gsap.to(fillText, {
            backgroundSize: '100% 100%',
            ease: 'none',
            scrollTrigger: { trigger: fillText, start: 'top 80%', end: 'bottom 40%', scrub: 1 }
        });
    }

    // Stat counters
    document.querySelectorAll('.stat-number[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count);
        const obj = { val: 0 };
        ScrollTrigger.create({
            trigger: el, start: 'top 85%',
            onEnter: () => {
                gsap.to(obj, {
                    val: target, duration: 2, ease: 'power2.out',
                    onUpdate: () => { el.textContent = Math.round(obj.val); }
                });
            }, once: true
        });
    });

    // Stats cards stagger
    gsap.from('.stat-card', {
        y: 40, opacity: 0, stagger: 0.15, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.stats-grid', start: 'top 85%' }
    });

    // Gradient divider
    gsap.to('.gradient-divider', {
        scaleX: 1, duration: 1.5, ease: 'power3.inOut',
        scrollTrigger: { trigger: '.gradient-divider', start: 'top 90%' }
    });
}

/* ================================================
   SERVICES SECTION
   ================================================ */
function initServices() {
    revealFrom('.services-section .section-title', { y: 50 });

    // Bento grid batch reveal
    ScrollTrigger.batch('.bento-card', {
        onEnter: batch => {
            gsap.from(batch, { y: 60, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out' });
        },
        start: 'top 85%'
    });

    // Spotlight cards — mouse tracking radial gradient
    document.querySelectorAll('.spotlight-card').forEach(card => {
        const spotlight = card.querySelector('.card-spotlight');
        if (!spotlight) return;
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            spotlight.style.background = `radial-gradient(300px circle at ${x}px ${y}px, rgba(124,58,237,0.08), transparent 60%)`;
        });
    });
}

/* ================================================
   SOLUTIONS SECTION (Horizontal Scroll)
   ================================================ */
function initSolutions() {
    revealFrom('.solutions-section .section-title', { y: 50 });

    const wrap = document.querySelector('.solutions-scroll-wrap');
    const track = document.querySelector('.solutions-track');
    if (!wrap || !track) return;

    const scrollDistance = track.scrollWidth - wrap.offsetWidth;

    gsap.to(track, {
        x: -scrollDistance,
        ease: 'none',
        scrollTrigger: {
            trigger: wrap,
            start: 'top top',
            end: () => `+=${scrollDistance}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true
        }
    });
}

/* ================================================
   TECH STACK (Orbital)
   ================================================ */
function initTech() {
    revealFrom('.tech-section .section-title', { y: 50 });

    // Position tech nodes around rings
    document.querySelectorAll('.orbit-ring').forEach(ring => {
        const nodes = ring.querySelectorAll('.tech-node');
        const count = nodes.length;
        nodes.forEach((node, i) => {
            const angle = (360 / count) * i;
            const radius = ring.offsetWidth / 2;
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;
            gsap.set(node, {
                x: x - 22, y: y - 22,
                position: 'absolute', top: '50%', left: '50%'
            });
        });
    });

    // Orbit rotation
    gsap.to('.ring-1', { rotation: 360, duration: 30, ease: 'none', repeat: -1 });
    gsap.to('.ring-2', { rotation: -360, duration: 45, ease: 'none', repeat: -1 });
    gsap.to('.ring-3', { rotation: 360, duration: 60, ease: 'none', repeat: -1 });

    // Counter-rotate nodes to keep them upright
    document.querySelectorAll('.ring-1 .tech-node').forEach(n => gsap.to(n, { rotation: -360, duration: 30, ease: 'none', repeat: -1 }));
    document.querySelectorAll('.ring-2 .tech-node').forEach(n => gsap.to(n, { rotation: 360, duration: 45, ease: 'none', repeat: -1 }));
    document.querySelectorAll('.ring-3 .tech-node').forEach(n => gsap.to(n, { rotation: -360, duration: 60, ease: 'none', repeat: -1 }));

    // Entry animation
    gsap.from('.orbit-container', {
        scale: 0.5, opacity: 0, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: '.orbit-container', start: 'top 80%' }
    });
}

/* ================================================
   FEATURES SECTION
   ================================================ */
function initFeatures() {
    revealFrom('.features-section .section-title', { y: 50 });
    revealFrom('.features-section .section-desc', { y: 30, delay: 0.2 });

    // Feature items stagger
    gsap.from('.feature-item', {
        x: -40, opacity: 0, stagger: 0.15, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.features-right', start: 'top 80%' }
    });

    // Progress line fill
    gsap.to('.progress-fill', {
        height: '100%', ease: 'none',
        scrollTrigger: { trigger: '.features-right', start: 'top 80%', end: 'bottom 20%', scrub: 1 }
    });
}

/* ================================================
   CASE STUDIES
   ================================================ */
function initWork() {
    revealFrom('.work-section .section-title', { y: 50 });

    // Block reveal animation for project images
    document.querySelectorAll('.project-card').forEach((card, i) => {
        const reveal = card.querySelector('.block-reveal');
        const info = card.querySelector('.project-info');

        if (reveal) {
            const tl = gsap.timeline({
                scrollTrigger: { trigger: card, start: 'top 75%' }
            });
            tl.fromTo(reveal,
                { scaleX: 0, transformOrigin: 'left' },
                { scaleX: 1, duration: 0.6, ease: 'power3.inOut' }
            )
                .to(reveal, { scaleX: 0, transformOrigin: 'right', duration: 0.6, ease: 'power3.inOut' })
                .from(card.querySelector('.project-img-inner'), { scale: 1.2, duration: 0.8, ease: 'power3.out' }, '-=0.4');
        }

        // Info reveal
        if (info) {
            gsap.from(info.children, {
                y: 30, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out',
                scrollTrigger: { trigger: card, start: 'top 70%' }
            });
        }
    });
}

/* ================================================
   PROCESS TIMELINE
   ================================================ */
function initProcess() {
    revealFrom('.process-section .section-title', { y: 50 });

    // SVG line draw on scroll
    const lineFill = document.querySelector('.timeline-svg-line-fill');
    const dot = document.querySelector('.timeline-dot');
    if (lineFill) {
        gsap.to(lineFill, {
            strokeDashoffset: 0, ease: 'none',
            scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 30%', scrub: 1 }
        });
    }
    // Traveling dot
    if (dot) {
        gsap.to(dot, {
            attr: { cy: '100%' }, ease: 'none',
            scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 30%', scrub: 1 }
        });
    }

    // Timeline steps
    document.querySelectorAll('.timeline-step').forEach((step, i) => {
        const node = step.querySelector('.step-node');
        const body = step.querySelector('.step-body');

        gsap.from(node, {
            scale: 0, opacity: 0, duration: 0.5, ease: 'back.out(2)',
            scrollTrigger: { trigger: step, start: 'top 80%' }
        });

        gsap.from(body, {
            x: i % 2 === 0 ? 50 : -50, opacity: 0, duration: 0.7, ease: 'power3.out',
            scrollTrigger: { trigger: step, start: 'top 80%' }
        });

        // Step node glow on scroll past
        ScrollTrigger.create({
            trigger: step, start: 'top 60%',
            onEnter: () => {
                gsap.to(node, {
                    boxShadow: '0 0 30px rgba(124,58,237,0.5), 0 0 60px rgba(124,58,237,0.2)',
                    duration: 0.5
                });
            }
        });
    });
}

/* ================================================
   TESTIMONIALS
   ================================================ */
function initTestimonials() {
    revealFrom('.testimonials-section .section-title', { y: 50 });

    const track = document.querySelector('.testimonial-track');
    if (!track) return;

    const cards = track.querySelectorAll('.testimonial-card');
    gsap.from(cards, {
        y: 50, opacity: 0, stagger: 0.2, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.testimonials-wrapper', start: 'top 80%' }
    });

    // Auto-scroll
    const w = track.scrollWidth - track.parentElement.offsetWidth;
    if (w > 0) {
        gsap.to(track, { x: -w, duration: 20, ease: 'none', repeat: -1, yoyo: true, delay: 2 });
    }
}

/* ================================================
   TEAM
   ================================================ */
function initTeam() {
    revealFrom('.team-section .section-title', { y: 50 });
    gsap.from('.team-member', {
        y: 50, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.team-grid', start: 'top 80%' }
    });
}

/* ================================================
   BLOG
   ================================================ */
function initBlog() {
    revealFrom('.blog-section .section-title', { y: 50 });
    gsap.from('.blog-card', {
        y: 50, opacity: 0, stagger: 0.15, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.blog-grid', start: 'top 85%' }
    });
}

/* ================================================
   CONTACT
   ================================================ */
function initContact() {
    revealFrom('.contact-section .section-title', { y: 50 });
    revealFrom('.contact-form-wrap', { y: 40, delay: 0.2 });

    gsap.from('.contact-item', {
        x: -30, opacity: 0, stagger: 0.15, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: '.contact-items', start: 'top 85%' }
    });
}

/* ================================================
   CTA SECTION
   ================================================ */
function initCTA() {
    revealFrom('.cta-title', { y: 60 });
    revealFrom('.cta-subtitle', { y: 30, delay: 0.2 });
    gsap.from('.cta-buttons .btn', {
        y: 30, opacity: 0, stagger: 0.15, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-buttons', start: 'top 85%' }
    });

    // Sparkles
    const sparkleContainer = document.getElementById('sparkleContainer');
    if (sparkleContainer) {
        for (let i = 0; i < 15; i++) {
            const s = document.createElement('div');
            s.className = 'sparkle';
            s.style.top = Math.random() * 100 + '%';
            s.style.left = Math.random() * 100 + '%';
            s.style.animationDelay = Math.random() * 3 + 's';
            s.style.animationDuration = (1.5 + Math.random() * 2) + 's';
            sparkleContainer.appendChild(s);
        }
    }
}

/* ================================================
   FOOTER
   ================================================ */
function initFooter() {
    // Giant text wave on scroll
    const chars = document.querySelectorAll('.giant-char');
    chars.forEach((char, i) => {
        gsap.from(char, {
            y: 80, opacity: 0, duration: 0.8, delay: i * 0.06, ease: 'power3.out',
            scrollTrigger: { trigger: '.footer-giant-text', start: 'top 90%' }
        });
        // Continuous wave
        gsap.to(char, {
            y: -5, duration: 1.5, ease: 'sine.inOut', yoyo: true, repeat: -1,
            delay: i * 0.15
        });
    });

    // Gradient fill on hover/scroll
    ScrollTrigger.create({
        trigger: '.footer-giant-text', start: 'top 80%',
        onEnter: () => {
            chars.forEach((c, i) => {
                gsap.to(c, {
                    '-webkit-text-stroke': '1.5px rgba(124,58,237,0.3)',
                    delay: i * 0.05, duration: 0.5
                });
            });
        }
    });

    // Footer links reveal
    gsap.from('.footer-col', {
        y: 30, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: '.footer-top', start: 'top 85%' }
    });

    // Back to top progress ring
    const progressCircle = document.querySelector('.btt-progress-circle');
    if (progressCircle) {
        const circumference = 2 * Math.PI * 20; // r=20
        window.addEventListener('scroll', () => {
            const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
            const offset = circumference * (1 - scrollPercent);
            progressCircle.style.strokeDashoffset = offset;
        });
    }

    // Back to top click
    const btt = document.getElementById('backToTop');
    if (btt) {
        btt.addEventListener('click', () => {
            gsap.to(window, { scrollTo: 0, duration: 1.5, ease: 'power3.inOut' });
        });
    }
}

/* ================================================
   GLOBAL EFFECTS
   ================================================ */
function initGlobalEffects() {
    // Section separators glow
    gsap.utils.toArray('.section-separator').forEach(sep => {
        gsap.from(sep, {
            scaleX: 0, duration: 1.2, ease: 'power3.inOut',
            scrollTrigger: { trigger: sep, start: 'top 90%' }
        });
    });

    // Gradient mesh parallax
    gsap.utils.toArray('.gradient-mesh').forEach(mesh => {
        gsap.to(mesh, {
            y: -60, ease: 'none',
            scrollTrigger: { trigger: mesh.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 }
        });
    });

    // Text scramble for section labels
    document.querySelectorAll('[data-scramble]').forEach(el => {
        const originalText = el.textContent;
        ScrollTrigger.create({
            trigger: el, start: 'top 90%', once: true,
            onEnter: () => {
                const chars = 'ABCDEFGHIJKLM01234';
                let iterations = 0;
                const interval = setInterval(() => {
                    el.textContent = originalText.split('').map((c, i) => {
                        if (c === ' ' || c === '—') return c;
                        return i < iterations ? originalText[i] : chars[Math.floor(Math.random() * chars.length)];
                    }).join('');
                    iterations += 0.5;
                    if (iterations >= originalText.length) {
                        el.textContent = originalText;
                        clearInterval(interval);
                    }
                }, 30);
            }
        });
    });

    // Section labels line grow
    gsap.utils.toArray('.label-line').forEach(line => {
        gsap.from(line, {
            width: 0, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: line, start: 'top 90%' }
        });
    });

    // Scroll velocity skew
    let skewSetter = gsap.quickSetter('.hero-content, .section-title', 'skewY', 'deg');
    let proxy = { skew: 0 };
    ScrollTrigger.create({
        onUpdate: (self) => {
            const skew = Math.min(Math.max(self.getVelocity() / -800, -3), 3);
            if (Math.abs(skew) > Math.abs(proxy.skew)) {
                proxy.skew = skew;
                gsap.to(proxy, {
                    skew: 0, duration: 0.8, ease: 'power3.out',
                    overwrite: true,
                    onUpdate: () => skewSetter(proxy.skew)
                });
            }
        }
    });
}

/* ================================================
   MARQUEE VELOCITY CONTROL
   ================================================ */
function initMarquees() {
    document.querySelectorAll('.marquee-track').forEach(track => {
        ScrollTrigger.create({
            onUpdate: (self) => {
                const velocity = Math.abs(self.getVelocity());
                const speedMultiplier = Math.min(1 + velocity / 2000, 4);
                gsap.to(track, { timeScale: speedMultiplier, duration: 0.3, overwrite: true });
            }
        });
    });
}

/* ================================================
   VANILLA TILT INIT
   ================================================ */
function initTilt() {
    if (typeof VanillaTilt === 'undefined') return;
    VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
        max: 8, speed: 400, glare: true, 'max-glare': 0.1, perspective: 1000
    });
}

/* ================================================
   INIT ALL
   ================================================ */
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
    initMarquees();
    initTilt();
    ScrollTrigger.refresh();
}

// Wait for preloader
window.addEventListener('preloader-done', () => {
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            init();
        });
    });
});
