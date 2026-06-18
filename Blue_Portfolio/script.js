document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       CURSOR GLOW EFFECT
       ========================================= */
    const cursorGlow = document.getElementById('cursor-glow');
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    // Track mouse
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Quick update for better responsiveness
        cursorGlow.style.left = mouseX + 'px';
        cursorGlow.style.top = mouseY + 'px';
    });

    // Expand cursor glow when hovering over clickable elements
    const clickables = document.querySelectorAll('a, button, .bento-card, .exp-card, .project-row, .cert-row, .skill-chip');
    clickables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorGlow.style.width = '500px';
            cursorGlow.style.height = '500px';
            cursorGlow.style.opacity = '0.8';
        });
        el.addEventListener('mouseleave', () => {
            cursorGlow.style.width = '400px';
            cursorGlow.style.height = '400px';
            cursorGlow.style.opacity = '1';
        });
    });


    /* =========================================
       NAVBAR SCROLL & ACTIVE STATES
       ========================================= */
    const navbar = document.getElementById('navbar');
    const toTopBtn = document.getElementById('to-top');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Navbar bg
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // To top button
        if (scrollY > 600) {
            toTopBtn.classList.add('active');
        } else {
            toTopBtn.classList.remove('active');
        }

        // Active link
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === current) {
                link.classList.add('active');
            }
        });
    });

    // To Top click
    toTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    /* =========================================
       MOBILE MENU
       ========================================= */
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileBackdrop = document.getElementById('mobile-nav-backdrop');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function toggleMenu() {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        menuToggle.classList.toggle('active');
        mobileNav.classList.toggle('active');
        mobileBackdrop.classList.toggle('active');
        
        // Prevent body scroll
        document.body.style.overflow = !isExpanded ? 'hidden' : '';
    }

    menuToggle.addEventListener('click', toggleMenu);
    mobileBackdrop.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNav.classList.contains('active')) {
                toggleMenu();
            }
        });
    });


    /* =========================================
       SCROLL ANIMATIONS (Intersection Observer)
       ========================================= */
    const animElements = document.querySelectorAll('.anim-scroll');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add class immediately, CSS handles transition-delay
                entry.target.classList.add('visible');
                
                // Only animate once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animElements.forEach(el => {
        scrollObserver.observe(el);
    });


    /* =========================================
       NUMBER COUNTER ANIMATION
       ========================================= */
    const metrics = document.querySelectorAll('.metric-num');
    let hasCounted = false;

    function countUp(el) {
        if (!el.hasAttribute('data-count')) return;
        const target = parseFloat(el.getAttribute('data-count'));
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 2000; // ms
        const steps = 60;
        const stepTime = Math.abs(Math.floor(duration / steps));
        let current = 0;
        
        const timer = setInterval(() => {
            current += target / steps;
            if (current >= target) {
                el.innerText = target + suffix;
                clearInterval(timer);
            } else {
                // If it has a suffix (like .2), we keep decimal, else integer
                if (suffix) {
                    el.innerText = Math.floor(current) + suffix;
                } else {
                    el.innerText = Math.floor(current);
                }
            }
        }, stepTime);
    }

    // Observe hero metrics to start counting
    const metricsContainer = document.querySelector('.hero-metrics');
    if (metricsContainer) {
        const metricsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasCounted) {
                metrics.forEach(metric => countUp(metric));
                hasCounted = true;
                metricsObserver.disconnect();
            }
        });
        metricsObserver.observe(metricsContainer);
    }




    /* =========================================
       PREMIUM CARDS SPOTLIGHT HOVER
       ========================================= */
    const premiumCards = document.querySelectorAll('.glass-panel, .bento-card, .exp-card-body, .project-card-premium, .contact-card, .cert-card');
    premiumCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

});
