/* ═══════════════════════════════════════════════════════════
   LOC8 — Interactive JavaScript
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initParticles();
    initScrollReveal();
    initStatCounter();
    initSmoothScroll();
    initMobileMenu();
});

/* ── NAVBAR SCROLL ─────────────────────────────────────── */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    }, { passive: true });
}

/* ── FLOATING PARTICLES ────────────────────────────────── */
function initParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;

    const count = 30;
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (6 + Math.random() * 10) + 's';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.width = (1.5 + Math.random() * 2.5) + 'px';
        particle.style.height = particle.style.width;
        particle.style.bottom = '-10px';
        container.appendChild(particle);
    }
}

/* ── SCROLL REVEAL ─────────────────────────────────────── */
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.section-header, .product-card, .step-card, .feature-card, ' +
        '.testimonial-card, .support-card, .app-preview-content, ' +
        '.app-preview-mockup, .cta-content, .hero-content, .hero-visual'
    );

    revealElements.forEach((el, i) => {
        el.classList.add('reveal');
        // Add stagger delay within same section
        const parent = el.closest('.section') || el.closest('.hero');
        if (parent) {
            const siblings = parent.querySelectorAll('.reveal');
            const index = Array.from(siblings).indexOf(el);
            if (index > 0 && index <= 5) {
                el.classList.add('reveal-delay-' + index);
            }
        }
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

/* ── STAT COUNTER ──────────────────────────────────────── */
function initStatCounter() {
    const stats = document.querySelectorAll('.stat-number[data-target]');
    if (!stats.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
}

function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);

        el.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

/* ── SMOOTH SCROLL ─────────────────────────────────────── */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const navLinks = document.getElementById('navLinks');
                const mobileToggle = document.getElementById('mobileToggle');
                if (navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    mobileToggle.classList.remove('active');
                }
            }
        });
    });
}

/* ── MOBILE MENU ───────────────────────────────────────── */
function initMobileMenu() {
    const toggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
}
