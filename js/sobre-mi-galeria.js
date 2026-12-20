(() => {
    const initializeGallery = (frame) => {
        const track = frame.querySelector(".sobre-mi-galeria__track");
        const previous = frame.querySelector("[data-galeria-anterior]");
        const next = frame.querySelector("[data-galeria-siguiente]");
        if (!track || !previous || !next) return;

        const updateControls = () => {
            const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
            previous.disabled = track.scrollLeft <= 2;
            next.disabled = track.scrollLeft >= maxScroll - 2;
        };
        const move = (direction) => {
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            track.scrollBy({
                left: direction * Math.max(260, track.clientWidth * 0.78),
                behavior: reduceMotion ? "auto" : "smooth"
            });
        };
        previous.addEventListener("click", () => move(-1));
        next.addEventListener("click", () => move(1));
        track.addEventListener("scroll", updateControls, { passive: true });
        window.addEventListener("resize", updateControls);
        track.addEventListener("keydown", (event) => {
            if (event.key === "ArrowLeft" || event.key === "PageUp") {
                event.preventDefault();
                move(-1);
            } else if (event.key === "ArrowRight" || event.key === "PageDown") {
                event.preventDefault();
                move(1);
            } else if (event.key === "Home" || event.key === "End") {
                event.preventDefault();
                const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                track.scrollTo({ left: event.key === "Home" ? 0 : track.scrollWidth, behavior: reduceMotion ? "auto" : "smooth" });
            }
        });
        let pointerStart = null;
        track.addEventListener("pointerdown", (event) => {
            if (event.pointerType !== "mouse" || event.button !== 0) return;
            pointerStart = { x: event.clientX, scrollLeft: track.scrollLeft };
            track.setPointerCapture(event.pointerId);
        });
        track.addEventListener("pointermove", (event) => {
            if (!pointerStart) return;
            const delta = event.clientX - pointerStart.x;
            if (Math.abs(delta) > 4) track.classList.add("is-dragging");
            if (track.classList.contains("is-dragging")) {
                track.scrollLeft = pointerStart.scrollLeft - delta;
                event.preventDefault();
            }
        });
        const endDrag = () => {
            pointerStart = null;
            track.classList.remove("is-dragging");
            updateControls();
        };
        track.addEventListener("pointerup", endDrag);
        track.addEventListener("pointercancel", endDrag);
        track.addEventListener("lostpointercapture", endDrag);
        updateControls();
    };
    document.querySelectorAll("[data-galeria-carrusel]").forEach(initializeGallery);
})();