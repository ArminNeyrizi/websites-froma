/* ============================================
   FOROMA BOOTCAMP — JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ——————————————————————————————————————
       NAVBAR SCROLL EFFECT
    —————————————————————————————————————— */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10,10,8,0.97)';
        } else {
            navbar.style.background = 'rgba(15,15,13,0.9)';
        }
    });

    /* ——————————————————————————————————————
       HAMBURGER / MOBILE MENU
    —————————————————————————————————————— */
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    hamburger?.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        hamburger.classList.toggle('active', isOpen);
        // Animate hamburger lines
        const spans = hamburger.querySelectorAll('span');
        if (isOpen) {
            spans[0].style.transform = 'translateY(7px) rotate(45deg)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
        } else {
            spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
        }
    });

    // Close mobile menu on link click
    mobileMenu?.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            const spans = hamburger?.querySelectorAll('span');
            spans?.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
        });
    });

    /* ——————————————————————————————————————
       TOAST NOTIFICATION
    —————————————————————————————————————— */
    function showToast(msg) {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = msg;
        toast.style.cssText = `
            position: fixed;
            bottom: 32px;
            left: 50%;
            transform: translateX(-50%) translateY(20px);
            background: #1e1e1a;
            color: #f8f6f0;
            padding: 14px 24px;
            border-radius: 999px;
            font-family: 'Kalameh', Tahoma, sans-serif;
            font-size: 14px;
            font-weight: 600;
            box-shadow: 0 8px 32px rgba(0,0,0,0.25);
            border: 1px solid rgba(201,168,76,0.3);
            z-index: 9999;
            max-width: 90%;
            text-align: center;
            transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
            opacity: 0;
        `;
        document.body.appendChild(toast);
        requestAnimationFrame(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(-50%) translateY(0)';
        });
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(20px)';
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    }

    /* ——————————————————————————————————————
       FAQ ACCORDION
    —————————————————————————————————————— */
    document.querySelectorAll('.faq-item').forEach(item => {
        item.querySelector('.faq-q')?.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            // Close all
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
            // Toggle clicked
            if (!isOpen) item.classList.add('open');
        });
    });

    /* ——————————————————————————————————————
       SMOOTH SCROLL
    —————————————————————————————————————— */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const target = document.querySelector(a.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* ——————————————————————————————————————
       SCROLL REVEAL
    —————————————————————————————————————— */
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const siblings = [...el.parentElement.querySelectorAll('.reveal')];
                const idx = siblings.indexOf(el);
                setTimeout(() => {
                    el.classList.add('visible');
                }, idx * 80);
                revealObserver.unobserve(el);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    /* ——————————————————————————————————————
       STATS COUNTER ANIMATION
    —————————————————————————————————————— */
    const statsObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                statsObserver.disconnect();
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) statsObserver.observe(heroStats);

    function animateStats() {
        document.querySelectorAll('.stat-num[data-target]').forEach(el => {
            const target = +el.getAttribute('data-target');
            const suffix = el.getAttribute('data-target') >= 90 ? '%' : '+';
            let current = 0;
            const step = target / 50;
            const timer = setInterval(() => {
                current = Math.min(current + step, target);
                el.textContent = Math.floor(current) + (current >= target ? suffix : '');
                if (current >= target) clearInterval(timer);
            }, 30);
        });
    }

    /* ——————————————————————————————————————
       TICKER DUPLICATE (ensure seamless)
    —————————————————————————————————————— */
    // Already duplicated in HTML for seamless loop

});

const registerLink = "https://forms.gle/G2KFW7st1EwcUhqZ6";
const webinarLink  = "https://forms.gle/G2KFW7st1EwcUhqZ6";
const consultLink  = "https://forms.gle/G2KFW7st1EwcUhqZ6";

document.querySelectorAll(
    '#registerNavBtn, #registerMobileBtn, #heroRegisterBtn, #pricingRegisterBtn, #finalCtaBtn, #footerRegisterBtn'
).forEach(btn => {
    btn.onclick = () => window.open(registerLink, '_blank');
});

document.querySelectorAll(
    '#webinarNavBtn, #webinarMobileBtn, #webinarHeroBtn, #funnelWebinarBtn, #finalWebinarBtn, #footerWebinarBtn'
).forEach(btn => {
    btn.onclick = () => window.open(webinarLink, '_blank');
});

document.querySelectorAll(
    '#funnelConsultBtn, #footerConsultBtn'
).forEach(btn => {
    btn.onclick = () => window.open(consultLink, '_blank');
});