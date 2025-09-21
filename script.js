document.addEventListener('DOMContentLoaded', () => {
    // Seleciona todos os links de navegação que apontam para uma âncora na página
    const navLinks = document.querySelectorAll('header nav a[href^="#"], .cta-button[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Previne o comportamento padrão do link (salto brusco)
            e.preventDefault();

            // Pega o ID do alvo (ex: '#services')
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            // Rola a página suavemente até o elemento alvo
            targetElement.scrollIntoView({ behavior: 'smooth' });
        });
    });
});