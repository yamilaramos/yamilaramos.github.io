(() => {
  const root = document.getElementById("servicios");
  if (!root) return;

  const services = [
    { title: "Diseño UX/UI", description: "Diseño flujos, interfaces y prototipos que hacen cada interacción más clara y fácil de usar." },
    { title: "Desarrollo web", description: "Desarrollo sitios responsive que combinan claridad visual, accesibilidad y atención al detalle." },
    { title: "Dirección creativa", description: "Defino el lenguaje visual de cada proyecto y cuido que el concepto se sostenga en cada pieza." },
    { title: "Contenido visual", description: "Creo piezas gráficas para redes y comunicación digital, alineadas con la identidad de cada marca." }
  ];

  const description = root.querySelector("#servicios-descripcion");
  const caption = root.querySelector("#servicios-caption");
  const slides = [...root.querySelectorAll("[data-servicio-slide]")];
  const selectors = [...root.querySelectorAll("[data-servicio-select]")];
  const previous = root.querySelector("#servicioPrev");
  const next = root.querySelector("#servicioNext");
  if (!description || !caption || slides.length !== services.length) return;

  let active = 0;

  function render(index) {
    active = (index + services.length) % services.length;
    slides.forEach((slide, i) => {
      let difference = i - active;
      if (difference > services.length / 2) difference -= services.length;
      if (difference < -services.length / 2) difference += services.length;
      slide.classList.remove("activo", "prev-1", "next-1", "oculto", "izquierda", "derecha");
      if (difference === 0) slide.classList.add("activo");
      else if (difference === -1) slide.classList.add("prev-1");
      else if (difference === 1) slide.classList.add("next-1");
      else slide.classList.add("oculto", difference < 0 ? "izquierda" : "derecha");
      slide.setAttribute("aria-hidden", String(difference !== 0));
    });

    description.textContent = services[active].description;
    caption.textContent = `${services[active].title} — ${String(active + 1).padStart(2, "0")} / ${String(services.length).padStart(2, "0")}`;
    selectors.forEach((button, i) => {
      const selected = i === active;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  previous?.addEventListener("click", () => render(active - 1));
  next?.addEventListener("click", () => render(active + 1));
  selectors.forEach((button, i) => button.addEventListener("click", () => render(i)));
  render(0);
})();
