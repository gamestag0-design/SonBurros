// Navegación entre las tres vistas del menú digital.
const navButtons = document.querySelectorAll(".nav button");
const views = document.querySelectorAll(".view");

navButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const targetId = button.dataset.target;

        // Mostrar la sección seleccionada.
        views.forEach((view) => {
            view.classList.toggle("active", view.id === targetId);
        });

        // Actualizar el botón activo de la navegación.
        navButtons.forEach((navButton) => {
            navButton.classList.toggle("active", navButton === button);
        });

        // Volver al inicio al cambiar de sección.
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    });
});
