document.querySelector('.menu-btn').addEventListener('click', () => { 
    document.querySelector('.nav-menu').classList.toggle('show');
});

ScrollReveal().reveal('.delivery');
ScrollReveal().reveal('.banner-uno', {delay: 500});
ScrollReveal().reveal('.items', {delay: 500});
ScrollReveal().reveal('.banner-dos', {delay: 500});
ScrollReveal().reveal('.items-2', {delay: 500});