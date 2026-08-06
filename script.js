document.addEventListener('DOMContentLoaded', function() {
    const reveals = document.querySelectorAll('.reveal');

    function checkReveal() {
        const windowHeight = window.innerHeight;
        // Distancia desde abajo antes de que el elemento aparezca
        const elementVisible = 50; 

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            
            // Si la parte superior del elemento entra en la vista de la pantalla
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    }

    // 1. Ejecutar inmediatamente al cargar la página
    checkReveal();

    // 2. Ejecutar la misma función cada vez que el usuario hace scroll hacia abajo
    window.addEventListener('scroll', checkReveal);
});