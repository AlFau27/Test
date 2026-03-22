// ===================== NAVIGATION =====================

const nav = document.getElementById('nav');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

// Ajouter classe "scrolled" au scroll
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Menu mobile
navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Fermer le menu en cliquant un lien
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-label', 'Ouvrir le menu');
        document.body.style.overflow = '';
    });
});

// ===================== APPARITION AU SCROLL =====================

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.expo-card, .expo-physical, .livre-grid, .apropos-grid').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Quand visible
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    .expo-card.visible,
    .expo-physical.visible,
    .livre-grid.visible,
    .apropos-grid.visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(styleSheet);

// ===================== ANNÉE DANS LE FOOTER =====================

const copyEl = document.querySelector('.footer-copy');
if (copyEl) {
    copyEl.textContent = copyEl.textContent.replace('2025', new Date().getFullYear());
}
