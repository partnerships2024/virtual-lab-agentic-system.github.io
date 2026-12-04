//!
//! Human-Governed Virtual Lab — Computational Systems Oncology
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
    initWorkflowCounters();
    initAgentCardHover();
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
        '.about-section, .architecture-section, .workflow-section, '
        + '.agents-section'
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
                entry.target.style.animation = 'pulseIn 0.5s ease';
                badgeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    badges.forEach(badge => badgeObserver.observe(badge));
}

/* ==========================================================================
   Workflow section counter animations
   ========================================================================== */

function initWorkflowCounters() {
    const workflowCards = document.querySelectorAll('.workflow-card');

    const cardObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const number = entry.target.querySelector('.wf-number');
                if (number) {
                    number.style.animation = 'countIn 0.5s ease';
                }
                cardObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    workflowCards.forEach(card => cardObserver.observe(card));
}

/* ==========================================================================
   Agent card hover enhancements
   ========================================================================== */

function initAgentCardHover() {
    const agentCards = document.querySelectorAll('.agent-card');

    const cardObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease';
                cardObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    agentCards.forEach(card => cardObserver.observe(card));
}