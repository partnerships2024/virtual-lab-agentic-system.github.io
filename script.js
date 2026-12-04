//!
//! A Human-Governed Multi-Agent AI Virtual Laboratory
//! for Computational Systems Oncology of Brain Tumours
//! -------------------------------------------------
//! Client-side interactivity
//! -------------------------------------------------

/* ==========================================================================
   Init on DOMContentLoaded
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function() {
    initSmoothScroll();
    initScrollReveal();
    initNavHighlight();
    initCounterAnimation();
});

/* ==========================================================================
   Smooth scrolling for anchor links
   ========================================================================== */

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

/* ==========================================================================
   Scroll reveal / section fade-in
   ========================================================================== */

function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.about-section, .architecture-section, .research-section, '
        + '.team-section, .download-section'
    );

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });
}

/* ==========================================================================
   Navbar highlight on scroll
   ========================================================================== */

function initNavHighlight() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                const id = entry.target.getAttribute('id');
                if (!id) return;

                const isIntersecting = entry.isIntersecting;

                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}` && isIntersecting);
                });
            });
        },
        { rootMargin: '-/-/-%100' }
    );

    sections.forEach(section => observer.observe(section));
}

/* ==========================================================================
   Counter animation for badges / stats
   ========================================================================== */

function initCounterAnimation() {
    const badges = document.querySelectorAll('.badge');

    const badgeObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add pulse animation to badges when they enter viewport
                entry.target.style.animation = 'pulseIn 0.5s ease';
                badgeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    badges.forEach(badge => badgeObserver.observe(badge));
}