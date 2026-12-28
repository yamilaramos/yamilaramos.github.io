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


(() => {
    document.querySelectorAll("[data-sobre-mi-focus-switch]").forEach((switcher) => {
        const tabs = Array.from(switcher.querySelectorAll('[role="tab"]'));
        const panels = tabs.map((tab) => {
            const panelId = tab.getAttribute("aria-controls");
            return switcher.querySelector(`[id="${panelId}"]`);
        });

        if (tabs.length !== 2 || panels.some((panel) => !panel)) return;

        let transitionTimer = null;

        const activateTab = (activeIndex, moveFocus = false) => {
            if (moveFocus) tabs[activeIndex].focus();

            if (transitionTimer !== null) {
                window.clearTimeout(transitionTimer);
                transitionTimer = null;
            }

            const visibleIndex = panels.findIndex((panel) => !panel.hidden);
            panels.forEach((panel) => panel.classList.remove("is-changing", "is-arriving"));
            tabs.forEach((tab, index) => {
                const isActive = index === activeIndex;
                tab.setAttribute("aria-selected", String(isActive));
                tab.tabIndex = isActive ? 0 : -1;
            });

            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (visibleIndex < 0 || visibleIndex === activeIndex || reduceMotion) {
                panels.forEach((panel, index) => {
                    panel.hidden = index !== activeIndex;
                });
                return;
            }

            const outgoingPanel = panels[visibleIndex];
            outgoingPanel.classList.add("is-changing");

            transitionTimer = window.setTimeout(() => {
                outgoingPanel.hidden = true;
                outgoingPanel.classList.remove("is-changing");

                const incomingPanel = panels[activeIndex];
                incomingPanel.hidden = false;
                void incomingPanel.offsetWidth;
                incomingPanel.classList.add("is-arriving");

                transitionTimer = window.setTimeout(() => {
                    incomingPanel.classList.remove("is-arriving");
                    transitionTimer = null;
                }, 600);
            }, 240);
        };

        tabs.forEach((tab, index) => {
            tab.addEventListener("click", () => activateTab(index));

            tab.addEventListener("keydown", (event) => {
                let nextIndex;

                if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                    nextIndex = (index + 1) % tabs.length;
                } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                    nextIndex = (index - 1 + tabs.length) % tabs.length;
                } else if (event.key === "Home") {
                    nextIndex = 0;
                } else if (event.key === "End") {
                    nextIndex = tabs.length - 1;
                } else {
                    return;
                }

                event.preventDefault();
                activateTab(nextIndex, true);
            });
        });
    });
})();;
