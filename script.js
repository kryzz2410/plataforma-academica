// script.js - Plataforma Académica Básica

// Mensaje de bienvenida al cargar la página
window.addEventListener('load', function () {
  console.log('Plataforma Académica Básica cargada correctamente.');
});

// Resaltar la sección activa al hacer scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', function () {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.textDecoration = 'none';
    if (link.getAttribute('href') === '#' + current) {
      link.style.textDecoration = 'underline';
    }
  });
});
