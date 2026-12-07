// Kopplar HTML-knappens ACTION till funktionen.
const detailsButton = document.querySelector(
    '[data-js-action="toggle-details"]'
);

if (detailsButton) {
    detailsButton.addEventListener("click", () => {
        toggleDetails(detailsButton);
    });
}

// Visar eller döljer detaljrutan.
function toggleDetails(button) {
    const targetName = button.dataset.target;
    const target = document.querySelector(
        `[data-js-target="${targetName}"]`
    );

    if (!target) {
        return;
    }

    target.hidden = !target.hidden;

    button.setAttribute("aria-expanded", String(!target.hidden));

    button.textContent = target.hidden
        ? "Visa detaljer"
        : "Dölj detaljer";
}
// Kopplar filterknappens ACTION till funktionen.
const filterButton = document.querySelector(
    '[data-js-action="filter-testimonials"]'
);

if (filterButton) {
    filterButton.addEventListener("click", () => {
        filterTestimonials(filterButton);
    });
}

// Visar omdömen som matchar knappens kategori.
function filterTestimonials(button) {
    const category = button.dataset.category;
    const container = document.querySelector(
        '[data-js-target="testimonials.container"]'
    );

    if (!container) {
        return;
    }

    container.querySelectorAll("[data-category]").forEach((item) => {
        item.hidden = item.dataset.category !== category;
    });
}