(() => {
    const clocks = document.querySelectorAll("[data-hero-clock]");
    const copyButtons = document.querySelectorAll("[data-copy-email]");

    if (clocks.length) {
        const displayFormatter = new Intl.DateTimeFormat("es-AR", {
            timeZone: "America/Argentina/Buenos_Aires",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hourCycle: "h23"
        });
        const machineFormatter = new Intl.DateTimeFormat("en-GB", {
            timeZone: "America/Argentina/Buenos_Aires",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hourCycle: "h23"
        });

        const updateClocks = () => {
            const now = new Date();
            const displayValue = displayFormatter.format(now);
            const machineValue = machineFormatter.format(now);
            clocks.forEach((clock) => {
                clock.textContent = displayValue;
                clock.setAttribute("datetime", machineValue);
            });
        };

        updateClocks();
        window.setTimeout(() => {
            updateClocks();
            window.setInterval(updateClocks, 1000);
        }, 1000 - new Date().getMilliseconds());
    }

    const writeWithFallback = async (value) => {
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(value);
                return;
            } catch {
                // Try the fallback for browsers that reject clipboard access.
            }
        }

        const field = document.createElement("textarea");
        field.value = value;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("No se pudo copiar el correo.");
    };

    copyButtons.forEach((button) => {
        let resetTimer;

        button.addEventListener("click", async () => {
            const status = button.parentElement.querySelector("[data-copy-status]");
            try {
                await writeWithFallback(button.dataset.copyEmail);
                button.classList.add("is-copied");
                button.setAttribute("aria-label", "Correo copiado al portapapeles");
                button.title = "Correo copiado";
                if (status) status.textContent = "Correo copiado al portapapeles";

                window.clearTimeout(resetTimer);
                resetTimer = window.setTimeout(() => {
                    button.classList.remove("is-copied");
                    button.setAttribute("aria-label", "Copiar correo electrónico");
                    button.title = "Copiar correo electrónico";
                }, 1800);
            } catch {
                if (status) status.textContent = "No se pudo copiar el correo";
            }
        });
    });
})();
