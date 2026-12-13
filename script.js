const header = document.querySelector('header');
const menu = document.querySelector('#menu');
const nav = document.querySelector('#site-nav');
const navigationLinks = [...nav.querySelectorAll('a')];
const navSections = navigationLinks.map(link => document.querySelector(link.hash));
const mobileLayout = window.matchMedia('(max-width: 1000px)');

document.documentElement.classList.add('has-navigation');

function setMenuOpen(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('nav-toggle', open);
    const icon = menu.querySelector('i');
    icon.classList.toggle('fa-bars', !open);
    icon.classList.toggle('fa-times', open);
}

menu.addEventListener('click', () => {
    setMenuOpen(menu.getAttribute('aria-expanded') === 'false');
});

nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || !mobileLayout.matches) return;

    setMenuOpen(false);
    const target = document.querySelector(link.hash);
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menu.focus();
    }
});

mobileLayout.addEventListener('change', () => setMenuOpen(false));

function updateActiveSection() {
    const headerBottom = header.getBoundingClientRect().bottom;
    let current = navSections[0];
    for (const section of navSections) {
        if (section.getBoundingClientRect().top > headerBottom + 25) break;
        current = section;
    }
    const atPageEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
    if (atPageEnd) current = navSections[navSections.length - 1];

    navigationLinks.forEach(link => {
        const active = link.hash === '#' + current.id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
}

window.addEventListener('scroll', updateActiveSection, { passive: true });
window.addEventListener('resize', updateActiveSection);
updateActiveSection();

document.querySelectorAll('img[data-image-fallback]').forEach(img => {
    function showLabel() {
        img.hidden = true;
        img.nextElementSibling.hidden = false;
    }

    img.addEventListener('error', showLabel);
    if (img.complete && !img.naturalWidth) showLabel();
});
