'use strict';

const header = document.querySelector('.header');
const menuButton = header.querySelector('.menu-toggle');
const navigation = header.querySelector('.site-nav');
const mobileNavigation = window.matchMedia('(max-width: 860px)');

function setMenuOpen(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    header.classList.toggle('header--menu-open', open);
}

menuButton.hidden = false;
header.classList.add('header--interactive');
menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') === 'false');
});
mobileNavigation.addEventListener('change', () => {
    if (mobileNavigation.matches && navigation.contains(document.activeElement)) {
        menuButton.focus();
    }
    setMenuOpen(false);
});
document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) setMenuOpen(false);
});
header.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        menuButton.focus();
        setMenuOpen(false);
    }
});
navigation.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenuOpen(false);
});
const page = window.location.pathname.split('/').pop() || 'index.html';
for (const link of header.querySelectorAll('a[href]')) {
    if (link.getAttribute('href') === page) link.setAttribute('aria-current', 'page');
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const sections = document.querySelectorAll('[data-reveal]');
    const reveal = (section) => {
        section.classList.remove('reveal-pending');
        section.classList.add('revealed');
        observer.unobserve(section);
    };
    const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (entry.isIntersecting) reveal(entry.target);
        }
    }, { rootMargin: '0px 0px -24px 0px' });
    for (const section of sections) {
        if (section.getBoundingClientRect().top < window.innerHeight - 24) continue;
        section.classList.add('reveal-pending');
        section.addEventListener('focusin', () => reveal(section), { once: true });
        observer.observe(section);
    }
}

for (const form of document.querySelectorAll('[data-demo-form]')) {
    const confirmation = form.querySelector('[data-password-confirmation]');
    const password = form.querySelector('input[type="password"]:not([data-password-confirmation])');
    function updateConfirmation() {
        const mismatch = confirmation.value && confirmation.value !== password.value;
        confirmation.setCustomValidity(mismatch ? 'Пароли должны совпадать.' : '');
    }

    if (confirmation) {
        confirmation.addEventListener('input', updateConfirmation);
        password.addEventListener('input', updateConfirmation);
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (confirmation) updateConfirmation();
        if (!form.reportValidity()) return;
        form.querySelector('[role="status"]').textContent = form.dataset.demoForm;
        if (password) password.value = '';
        if (confirmation) confirmation.value = '';
    });
    form.querySelector('button[type="submit"]').disabled = false;
}
