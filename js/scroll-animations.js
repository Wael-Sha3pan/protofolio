// ============================================
// SCROLL REVEAL ANIMATIONS - IntersectionObserver
// ============================================
(function () {
    var animatedElements = document.querySelectorAll('[data-animate]');

    if (!animatedElements.length) return;

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(function (el) {
        observer.observe(el);
    });
})();
