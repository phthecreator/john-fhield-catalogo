/* ========================================
   John Fhield — Catalogo Digital B2B
   Minimal JS: WhatsApp, scroll, form
   ======================================== */

(function () {
    'use strict';

    // ── CONFIG ──
    // Trocar pelo numero real quando definido
    const WHATSAPP_NUMBER = '5562999999999'; // placeholder — atualizar com o numero real
    const WHATSAPP_MESSAGE = 'Oi, vi o catalogo da John Fhield e tenho interesse em fazer um pedido atacado.';

    function whatsappURL(message) {
        return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message || WHATSAPP_MESSAGE);
    }

    // ── WHATSAPP LINKS ──
    function setupWhatsAppLinks() {
        var floatBtn = document.getElementById('whatsappFloat');
        var ctaBtn = document.getElementById('ctaWhatsapp');
        var navBtn = document.querySelector('.navbar-links .btn-primary');
        var mobileBtn = document.querySelector('.mobile-menu .btn-primary');

        var url = whatsappURL();
        if (floatBtn) floatBtn.href = url;
        if (ctaBtn) ctaBtn.href = url;

        // Hero WhatsApp button
        var heroWa = document.querySelector('.btn-whatsapp-hero');
        if (heroWa) heroWa.href = url;

        // Nav and mobile buttons go to #contato section (scroll), not WhatsApp directly
        // They already have href="#contato" in HTML
    }

    // ── NAVBAR SCROLL ──
    function setupNavbar() {
        var navbar = document.getElementById('navbar');
        if (!navbar) return;

        var scrolled = false;
        window.addEventListener('scroll', function () {
            var shouldBeScrolled = window.scrollY > 60;
            if (shouldBeScrolled !== scrolled) {
                scrolled = shouldBeScrolled;
                navbar.classList.toggle('scrolled', scrolled);
            }
        }, { passive: true });
    }

    // ── MOBILE MENU ──
    function setupMobileMenu() {
        var toggle = document.getElementById('menuToggle');
        var menu = document.getElementById('mobileMenu');
        if (!toggle || !menu) return;

        toggle.addEventListener('click', function () {
            menu.classList.toggle('active');
            document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
        });

        // Close on link click
        var links = menu.querySelectorAll('a');
        for (var i = 0; i < links.length; i++) {
            links[i].addEventListener('click', function () {
                menu.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
    }

    // ── SMOOTH SCROLL ──
    function setupSmoothScroll() {
        var anchors = document.querySelectorAll('a[href^="#"]');
        for (var i = 0; i < anchors.length; i++) {
            anchors[i].addEventListener('click', function (e) {
                var href = this.getAttribute('href');
                if (href === '#') return;
                var target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    var offset = 80; // navbar height
                    var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                    window.scrollTo({ top: top, behavior: 'smooth' });
                }
            });
        }
    }

    // ── SCROLL ANIMATIONS ──
    function setupAnimations() {
        var elements = document.querySelectorAll(
            '.trust-card, .product-card, .step-card, .testimonial-card, .hero-stats, .catalogo-cta, .lead-form, .pricing-table-wrapper'
        );

        for (var i = 0; i < elements.length; i++) {
            elements[i].classList.add('fade-up');
        }

        if ('IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries) {
                for (var j = 0; j < entries.length; j++) {
                    if (entries[j].isIntersecting) {
                        entries[j].target.classList.add('visible');
                        observer.unobserve(entries[j].target);
                    }
                }
            }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

            for (var k = 0; k < elements.length; k++) {
                observer.observe(elements[k]);
            }
        } else {
            // Fallback: show all
            for (var m = 0; m < elements.length; m++) {
                elements[m].classList.add('visible');
            }
        }
    }

    // ── LEAD FORM ──
    function setupForm() {
        var form = document.getElementById('leadForm');
        if (!form) return;

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            var nome = form.querySelector('[name="nome"]').value.trim();
            var cidade = form.querySelector('[name="cidade"]').value.trim();
            var whatsapp = form.querySelector('[name="whatsapp"]').value.trim();
            var quantidade = form.querySelector('[name="quantidade"]').value;

            if (!nome || !whatsapp) return;

            // Build WhatsApp message with form data
            var msg = 'Oi, vi o catalogo da John Fhield e quero fazer um pedido.\n\n';
            msg += 'Nome: ' + nome + '\n';
            if (cidade) msg += 'Cidade: ' + cidade + '\n';
            msg += 'WhatsApp: ' + whatsapp + '\n';
            if (quantidade) msg += 'Interesse: ' + quantidade + ' pecas\n';

            // Open WhatsApp with pre-filled message
            window.open(whatsappURL(msg), '_blank');

            // Show success state
            var successDiv = document.createElement('div');
            successDiv.className = 'form-success';
            successDiv.style.display = 'block';
            successDiv.innerHTML = 'Redirecionando pro WhatsApp...<br><small>Caso nao abra automaticamente, clique no botao verde.</small>';
            form.style.display = 'none';
            form.parentNode.appendChild(successDiv);
        });
    }

    // ── INIT ──
    function init() {
        setupWhatsAppLinks();
        setupNavbar();
        setupMobileMenu();
        setupSmoothScroll();
        setupAnimations();
        setupForm();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
