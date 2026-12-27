
const items = [
  {
    src: "/img/certificado.png",
    titulo: "Desarrollo de Sitios Web",
    institucion: "Escuela Da Vinci",
    alt: "Certificado de Desarrollo de Sitios Web de Escuela Da Vinci",
    descripcion: 'Aprendí a incorporar plugins a sitios en <strong class="subrayado">WordPress</strong>, maquetar páginas con <strong class="subrayado">Elementor</strong> y configurar tiendas online mediante <strong class="subrayado">WooCommerce</strong>. Además, administré contenidos desde el panel de gestión, adquiriendo una base práctica para el mantenimiento de sitios web.',
    logos: [
      { src: "/img/wordpress.png", alt: "Logo de WordPress", class: "b-logos b-radius" },
      { src: "/img/elementor.png", alt: "Logo de Elementor", class: "b-logos b-radius" },
      { src: "/img/woocommerce.png", alt: "Logo de WooCommerce", class: "b-radius" }
    ]
  },

  {
    src: "/img/certificado-pescar.png",
    titulo: "Desarrollo Web Full-stack",
    institucion: "Educación IT",
    alt: "Certificado de Desarrollo Web Full-stack de Educación IT",
    descripcion: 'Puse en práctica conocimientos de <strong class="subrayado">HTML</strong>, <strong class="subrayado">CSS</strong>, <strong class="subrayado">JavaScript</strong> y <strong class="subrayado">React</strong> en proyectos trabajando en su estructura, diseño, interactividad, adaptación a distintos dispositivos y el proceso de publicación mediante <strong>GitHub</strong> para llevarlo a una web online.',
    logos: [
      { src: "/img/html.png", alt: "Logo de HTML" },
      { src: "/img/css.png", alt: "Logo de CSS" },
      { src: "/img/js.png", alt: "Logo de JavaScript", class: "b-radius" },
      { src: "/img/react.png", alt: "Logo de React", class: "b-logos b-radius p-react" }
    ]
  },

  {
    src: "/img/certificado-adobe.jpeg",
    titulo: "Diseño Gráfico",
    institucion: "Adobe",
    alt: "Certificado de Diseño Gráfico de Adobe",
    descripcion: 'Profundicé en herramientas de <strong>Adobe</strong> para el diseño y la comunicación visual. Desarrollé mockups y recursos gráficos con <strong class="subrayado">Photoshop</strong> e <strong class="subrayado">Illustrator</strong>, gestioné documentación con <strong class="subrayado">Acrobat</strong> y utilicé <strong class="subrayado">Adobe Express</strong> para crear contenido adaptable a distintos formatos.',
    logos: [
      { src: "/img/photoshop.png", alt: "Logo de Adobe Photoshop", class: "b-radius" },
      { src: "/img/illustrator.png", alt: "Logo de Adobe Illustrator", class: "b-radius b-logos" },
      { src: "/img/acrobat.png", alt: "Logo de Adobe Acrobat", class: "b-radius b-logos p-logos" },
      { src: "/img/adobe-express.png", alt: "Logo de Adobe Express", class: "b-radius b-logos" }
    ]
  },

  {
    src: "/img/certificado-ai.jpeg",
    titulo: "Esenciales de IA",
    institucion: "Google",
    alt: "Certificado de Esenciales de IA de Google",
    descripcion: 'Adquirí conocimientos en <strong>IA generativa</strong> y <strong>prompting</strong> para formular instrucciones precisas. Experimenté con <strong class="subrayado">Claude</strong>, <strong class="subrayado">Codex</strong> y <strong class="subrayado">Adobe Firefly</strong> para generar código e imágenes, incorporando estas herramientas en la resolución de problemas y en mi proceso creativo.',
    logos: [
      { src: "/img/claude.png", alt: "Logo de Claude", class: "logos-ai b-radius" },
      { src: "/img/chat-gpt.png", alt: "Logo de ChatGPT", class: "logos-ai b-radius" },
      { src: "/img/adobe-firefly.png", alt: "Logo de Adobe Firefly", class: "logos-ai b-radius" }
    ]
  },

  {
    src: "/img/certificado-ibm.jpeg",
    titulo: "Análisis de Datos",
    institucion: "IBM",
    alt: "Certificado de Análisis de Datos de IBM",
    descripcion: 'Desarrollé conocimientos en <strong class="subrayado">Python</strong> y <strong class="subrayado">SQL</strong> aplicándolos a proyectos de universidad. Fortalecí la lógica de programación y mi capacidad para resolver problemas de forma estructurada. Además, aprendí a trabajar con funciones y formato condicional en <strong class="subrayado">Excel</strong>.',
    logos: [
      { src: "/img/python.png", alt: "Logo de Python", class: "logos-ai b-radius" },
      { src: "/img/sql.png", alt: "Logo de SQL", class: "b-radius" },
      { src: "/img/excel.png", alt: "Logo de Microsoft Excel", class: "logos-ai b-radius" }
    ]
  },
];

// Precarga los iconos para que el cambio de certificación no espere la descarga.
const logosCertificacionPrecargados = new Map();
items.flatMap(item => item.logos.map(logo => logo.src))
  .filter((src, index, sources) => sources.indexOf(src) === index)
  .forEach(src => {
    const imagen = new Image();
    imagen.decoding = "async";
    imagen.src = src;
    logosCertificacionPrecargados.set(src, imagen);
  });

let activo = 0;
let contentRenderTimer = null;
let contentRenderGeneration = 0;

const pista = document.getElementById("pista");
const caption = document.getElementById("caption");
const certDescripcion = document.getElementById("certDescripcion");
const certLogos = document.getElementById("certLogos");

items.forEach((item, i) => {

  const div = document.createElement("div");

  div.className = "slide";
  div.dataset.index = i;

  div.innerHTML = `
    <img src="${item.src}" alt="${item.alt}">
  `;

  div.addEventListener("click", () => {
    activo = i;
    render();
  });

  pista.appendChild(div);

});

function render(animateContent = true) {

  const total = items.length;
  const slides = pista.querySelectorAll(".slide");

  slides.forEach((slide, i) => {

    let diff = i - activo;

    /* Carrusel infinito */

    if (diff > total / 2) {
      diff -= total;
    }

    if (diff < -total / 2) {
      diff += total;
    }

    slide.className = "slide";

    if (diff === 0) {

      slide.classList.add("activo");

    }

    else if (diff === -1) {

      slide.classList.add("prev-1");

    }

    else if (diff === 1) {

      slide.classList.add("next-1");

    }

    /* LOS OTROS QUEDAN OCULTOS */

    else {

      slide.classList.add("oculto");

      if (diff < 0) {
        slide.classList.add("izquierda");
      } else {
        slide.classList.add("derecha");
      }

    }

  });


  const actual = items[activo];
  const generation = ++contentRenderGeneration;

  if (contentRenderTimer !== null) {
    window.clearTimeout(contentRenderTimer);
    contentRenderTimer = null;
  }

  const updateDetails = () => {
    if (generation !== contentRenderGeneration) return;

    caption.replaceChildren(document.createTextNode(`${actual.titulo} — `));
    const institucion = document.createElement("span");
    institucion.className = "institucion-cert";
    institucion.textContent = actual.institucion;
    caption.appendChild(institucion);

    certDescripcion.innerHTML = actual.descripcion;
    certLogos.innerHTML = actual.logos
      .map(logo => `
        <img
          src="${logo.src}"
          class="${logo.class || ""}"
          alt="${logo.alt}"
        >
      `)
      .join("");

    certDescripcion.classList.remove("cert-fade");
    certLogos.classList.remove("cert-fade");
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (animateContent && !reduceMotion) {
    pista.querySelectorAll(".cert-slide-arrive").forEach(image => {
      image.classList.remove("cert-slide-arrive");
    });

    const activeImage = pista.querySelector(".slide.activo img");
    if (activeImage) {
      void activeImage.offsetWidth;
      activeImage.classList.add("cert-slide-arrive");
      activeImage.addEventListener("animationend", () => {
        activeImage.classList.remove("cert-slide-arrive");
      }, { once: true });
    }
  }
  if (!animateContent || reduceMotion) {
    certDescripcion.classList.remove("cert-fade");
    certLogos.classList.remove("cert-fade");
    updateDetails();
    return;
  }

  certDescripcion.classList.add("cert-fade");
  certLogos.classList.add("cert-fade");

  contentRenderTimer = window.setTimeout(() => {
    updateDetails();
    contentRenderTimer = null;
  }, 240);
}

document.getElementById("btnPrev").addEventListener("click", () => {

  activo = (activo - 1 + items.length) % items.length;

  render();

});

document.getElementById("btnNext").addEventListener("click", () => {

  activo = (activo + 1) % items.length;

  render();

});

render(false);

const seccionCertificaciones = document.getElementById("cursos");
const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function revelarCarruselCertificaciones() {
  seccionCertificaciones.classList.add("cert-revealed");

  if (prefiereMenosMovimiento) return;

  seccionCertificaciones.classList.add("cert-entering");
  window.setTimeout(() => {
    seccionCertificaciones.classList.remove("cert-entering");
  }, 950);
}

if (prefiereMenosMovimiento || !("IntersectionObserver" in window)) {
  revelarCarruselCertificaciones();
} else {
  const observadorCertificaciones = new IntersectionObserver((entries, observer) => {
    if (entries.some(entry => entry.isIntersecting)) {
      revelarCarruselCertificaciones();
      observer.disconnect();
    }
  }, { threshold: 0.2 });

  observadorCertificaciones.observe(seccionCertificaciones);
}


