(() => {
    const composition = document.querySelector("#inspiracion .sobre-mi-inspiracion__composicion");
    const copy = composition?.querySelector("[data-camara-texto]");
    const toggle = composition?.querySelector("[data-sobre-mi-bio-toggle]");
    const portfolioCopy = composition?.querySelector("#sobre-mi-biografia-portafolio");
    const paragraph = copy?.closest(".sobre-mi-bio-copy");

    if (!copy || !toggle || !portfolioCopy || !paragraph) return;

    const portfolioMarkup = portfolioCopy.innerHTML.trim();
    let isChanging = false;

    toggle.addEventListener("click", () => {
        if (isChanging) return;
        isChanging = true;

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const revealPortfolioCopy = () => {
            copy.innerHTML = portfolioMarkup;
            toggle.setAttribute("aria-pressed", "true");
            toggle.setAttribute("aria-label", "Texto sobre la creación del portafolio mostrado");
            toggle.setAttribute("aria-hidden", "true");
            toggle.tabIndex = -1;
            paragraph.classList.add("is-updated");
            paragraph.classList.remove("is-changing");

            if (prefersReducedMotion) {
                toggle.hidden = true;
            } else {
                window.setTimeout(() => {
                    toggle.hidden = true;
                }, 240);
            }
        };

        if (prefersReducedMotion) {
            revealPortfolioCopy();
            return;
        }

        paragraph.classList.add("is-changing");
        window.setTimeout(revealPortfolioCopy, 180);
    });
})();
