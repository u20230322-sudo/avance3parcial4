document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const videoCards = document.querySelectorAll('.video-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 1. Quitar estado activo al botón anterior y ponérselo al actual
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // 2. Capturar el filtro seleccionado
            const selectedFilter = button.getAttribute('data-filter');

            // 3. Evaluar cada tarjeta de video
            videoCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (selectedFilter === 'all' || cardCategory === selectedFilter) {
                    // Si coincide o es "Mostrar Todo", reestablecemos el display y aplicamos animación
                    card.style.display = 'block';
                    card.style.animation = 'none'; 
                    card.offsetHeight; /* Truco técnico para resetear animación */
                    card.style.animation = 'cardFadeIn 0.4s ease forwards';
                } else {
                    // Si no pertenece a la categoría, se oculta por completo
                    card.style.display = 'none';
                }
            });
        });
    });
});