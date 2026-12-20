(() => {
    const composition = document.querySelector("#inspiracion .sobre-mi-inspiracion__composicion");
    const copy = composition?.querySelector("[data-camara-texto]");
    const toggle = composition?.querySelector("[data-sobre-mi-bio-toggle]");
    const portfolioCopy = composition?.querySelector("#sobre-mi-biografia-portafolio");

    if (!copy || !toggle || !portfolioCopy) return;

    const originalMarkup = copy.innerHTML;
    const portfolioMarkup = portfolioCopy.innerHTML.trim();
    let showingPortfolio = false;

    toggle.addEventListener("click", () => {
        showingPortfolio = !showingPortfolio;
        copy.innerHTML = showingPortfolio ? portfolioMarkup : originalMarkup;
        toggle.setAttribute("aria-pressed", String(showingPortfolio));
        toggle.setAttribute(
            "aria-label",
            showingPortfolio
                ? "Volver a mi presentación profesional"
                : "Mostrar por qué construí mi portafolio desde cero"
        );
    });
})();
