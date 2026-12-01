(() => {
    const clocks = document.querySelectorAll("[data-hero-clock]");
    if (!clocks.length) return;

    const formatter = new Intl.DateTimeFormat("es-AR", {
        timeZone: "America/Argentina/Buenos_Aires",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
    });

    const updateClocks = () => {
        const value = formatter.format(new Date());
        clocks.forEach((clock) => {
            clock.textContent = value;
            clock.setAttribute("datetime", value);
        });
    };

    updateClocks();
    window.setTimeout(() => {
        updateClocks();
        window.setInterval(updateClocks, 1000);
    }, 1000 - new Date().getMilliseconds());
})();
