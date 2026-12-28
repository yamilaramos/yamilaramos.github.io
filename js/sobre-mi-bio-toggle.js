(() => {
    const composition = document.querySelector("#inspiracion .sobre-mi-inspiracion__composicion");
    const copy = composition?.querySelector("[data-camara-texto]");
    const toggle = composition?.querySelector("[data-sobre-mi-bio-toggle]");
    const portfolioCopy = composition?.querySelector("#sobre-mi-biografia-portafolio");
    const paragraph = copy?.closest(".sobre-mi-bio-copy");
    const toggleLabel = toggle?.querySelector("span");

    if (!copy || !toggle || !portfolioCopy || !paragraph || !toggleLabel) return;

    const originalMarkup = copy.innerHTML.trim();
    const portfolioMarkup = portfolioCopy.innerHTML.trim();
    let showingPortfolio = false;
    let isChanging = false;

    const updateContent = () => {
        showingPortfolio = !showingPortfolio;
        copy.innerHTML = showingPortfolio ? portfolioMarkup : originalMarkup;
        toggleLabel.textContent = showingPortfolio ? "Leer menos" : "Leer más";
        toggle.setAttribute("aria-pressed", String(showingPortfolio));
        toggle.setAttribute(
            "aria-label",
            showingPortfolio ? "Volver al texto inicial" : "Leer más sobre mí"
        );
        paragraph.classList.remove("is-changing");
        isChanging = false;
    };

    toggle.addEventListener("click", () => {
        if (isChanging) return;
        isChanging = true;

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReducedMotion) {
            updateContent();
            return;
        }

        paragraph.classList.add("is-changing");
        window.setTimeout(updateContent, 180);
    });
})();


;
