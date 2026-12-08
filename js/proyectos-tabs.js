(() => {
    const tabList = document.querySelector(".proyectos-index__tabs");
    if (!tabList) return;

    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

    const activateTab = (tab, moveFocus = false) => {
        const panel = document.getElementById(tab.getAttribute("aria-controls"));
        if (!panel) return;

        tabs.forEach((item) => {
            const active = item === tab;
            item.setAttribute("aria-selected", String(active));
            item.tabIndex = active ? 0 : -1;
        });

        panels.forEach((item) => {
            if (!item) return;
            item.hidden = item !== panel;
            item.classList.remove("is-entering");
        });

        panel.hidden = false;
        void panel.offsetWidth;
        panel.classList.add("is-entering");
        panel.addEventListener("animationend", () => panel.classList.remove("is-entering"), { once: true });

        if (moveFocus) tab.focus();
    };

    tabs.forEach((tab) => tab.addEventListener("click", () => activateTab(tab)));

    tabList.addEventListener("keydown", (event) => {
        const current = tabs.indexOf(event.target.closest('[role="tab"]'));
        if (current < 0) return;

        let next = null;
        if (event.key === "ArrowRight") next = (current + 1) % tabs.length;
        if (event.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = tabs.length - 1;
        if (next === null) return;

        event.preventDefault();
        activateTab(tabs[next], true);
    });
})();
