// ============================================
// NAVBAR - Hide on scroll down, show on scroll up
// ============================================
(function () {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    let ticking = false;

    function updateNavbar() {
        const currentScroll = window.scrollY;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (currentScroll > lastScroll && currentScroll > 200) {
            navbar.classList.add('hidden');
        } else {
            navbar.classList.remove('hidden');
        }

        lastScroll = currentScroll;
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    }, { passive: true });
})();

// ============================================
// ACTIVE NAV LINK - Highlight based on scroll
// ============================================
(function () {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                navLinks.forEach(function (link) {
                    link.classList.remove('active');
                });
                var activeLink = document.querySelector(
                    '.nav-link[href="#' + entry.target.id + '"]'
                );
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, {
        root: null,
        rootMargin: '-50% 0px',
        threshold: 0
    });

    sections.forEach(function (section) {
        observer.observe(section);
    });
})();

// ============================================
// MOBILE MENU TOGGLE
// ============================================
(function () {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    function setOpen(isOpen) {
        navMenu.classList.toggle('open', isOpen);
        navToggle.classList.toggle('open', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    navToggle.addEventListener('click', function () {
        setOpen(!navMenu.classList.contains('open'));
    });

    navMenu.addEventListener('click', function (e) {
        if (e.target.classList.contains('nav-link')) {
            setOpen(false);
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && navMenu.classList.contains('open')) {
            setOpen(false);
            navToggle.focus();
        }
    });

    // Leaving the mobile breakpoint with the menu open must not leave the page scroll-locked
    window.matchMedia('(min-width: 769px)').addEventListener('change', function (e) {
        if (e.matches) setOpen(false);
    });
})();
