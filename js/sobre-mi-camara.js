(() => {
    const composition = document.querySelector("#inspiracion .sobre-mi-inspiracion__composicion");
    const camera = composition?.querySelector("[data-sobre-mi-camara]");
    const screenImage = camera?.querySelector("[data-camara-imagen]");
    const description = composition?.querySelector("[data-camara-texto]");
    const previousButton = camera?.querySelector("[data-camara-anterior]");
    const nextButton = camera?.querySelector("[data-camara-siguiente]");

    if (!composition || !screenImage || !description || !previousButton || !nextButton) return;

    const slides = [
        {
            image: "/img/fondo-1.png",
            alt: "Fotografía que acompaña mi proceso creativo.",
            text: "Busco que cada interfaz tenga una intención detrás de su diseño y funcione tan bien como se ve. Disfruto investigar, probar distintas soluciones y encontrar maneras de mejorar cada detalle."
        },
        {
            image: "/img/fondo-3.png",
            alt: "Luz y flores junto a una ventana.",
            text: "Desarrollar mi portafolio desde 0 para involucrarme en cada etapa del proceso, fue una oportunidad para fortalecer mis habilidades técnicas y resolver problemas de forma autónoma, incorporando la IA para optimizar los tiempos de desarrollo y facilitar la implementación de nuevas funcionalidades."
        }
    ];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let activeSlide = 0;
    let transitionTimer = 0;

    slides.slice(1).forEach(({ image }) => {
        const preload = new Image();
        preload.src = image;
    });

    const renderSlide = () => {
        const slide = slides[activeSlide];
        screenImage.src = slide.image;
        screenImage.alt = slide.alt;
        description.textContent = slide.text;
    };

    const moveSlide = (direction) => {
        activeSlide = (activeSlide + direction + slides.length) % slides.length;

        if (reducedMotion.matches) {
            renderSlide();
            return;
        }

        composition.classList.add("is-changing");
        window.clearTimeout(transitionTimer);
        transitionTimer = window.setTimeout(() => {
            renderSlide();
            window.requestAnimationFrame(() => composition.classList.remove("is-changing"));
        }, 120);
    };

    previousButton.addEventListener("click", () => moveSlide(-1));
    nextButton.addEventListener("click", () => moveSlide(1));
})();
