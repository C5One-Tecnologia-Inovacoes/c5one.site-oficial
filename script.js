
// MENU MOBILE

const menu = document.getElementById('menu');
const links = document.getElementById('links');
const whatsappBtn = document.getElementById('whatsappFlutuante');

if (menu && links) {
    menu.addEventListener('click', () => {
        links.classList.toggle('open');
    });

    links.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => links.classList.remove('open'));
    });
}


// BOTÃO FLUTUANTE DO WHATSAPP AO ROLAR A PÁGINA

if (whatsappBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            whatsappBtn.classList.add('visible');
        } else {
            whatsappBtn.classList.remove('visible');
        }
    }, { passive: true });
}


// FUNDO DINÂMICO DO HERO (TRANSIÇÃO SUAVE)

const heroSlides = document.querySelectorAll('.hero-bg-slide');

if (heroSlides.length > 1) {
    let heroIndex = 0;

    setInterval(() => {
        heroSlides[heroIndex].classList.remove('active');
        heroIndex = (heroIndex + 1) % heroSlides.length;
        heroSlides[heroIndex].classList.add('active');
    }, 5000);
}