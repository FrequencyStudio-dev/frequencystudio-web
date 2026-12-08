/** @type {import("@/types").Service[]} */
export const services = [
  {
    kind: "web",
    title: "Portfolio de proyectos visuales",
    description:
      "Un espacio visual para presentar tus mejores trabajos, destacar tu estilo y mostrar tus proyectos de forma cuidada y profesional",
    image: "/demos/mockup-portfolio-visual.png",
    url: "https://art-visual-portfolio-demo.vercel.app/",
    tags: ["Fotografía", "Editorial", "Artistas visuales"],
    includes: [
      "Presentación personal o de proyecto",
      "Selección de trabajos destacados",
      "información sobre tu práctica y servicios",
      "Contacto y redes sociales",
      "Diseño personalizado y adaptado a la identidad del proyecto",
    ],
    price: "Desde USD 320",
  },
  {
    kind: "web",
    title: "Landing para artistas musicales y bandas",
    description:
      "Una landing pensada para músicos y bandas que necesitan presentar su proyecto, destacar un lanzamiento y centralizar su información en un solo lugar.",
    image: "/demos/artist-demo-landing-2.png",
    url: "https://musicianartistdemo.vercel.app/",
    tags: ["Bandas", "Lanzamientos"],
    includes: [
      "Presentación del artista o banda",
      "Lanzamiento destacado",
      "Música y enlaces de escucha",
      "Fechas y presentaciones",
      "Contacto y redes sociales",
      "Diseño personalizado y adaptado a la identidad del proyecto",
    ],
    price: "Desde USD 500",
  },
  {
    kind: "web",
    title: "Sitio web completo para artistas",
    description:
      "Una web multipágina para artistas y bandas con actividad regular, lanzamientos y fechas, que necesitan una presencia más completa y profesional.",
    image: "/projects/el-asilo-de-la-bestia.png",
    url: "https://elasilodelabestia.com/",
    tags: ["Artistas", "Bandas", "Multipágina"],
    includes: [
      "Inicio, biografía y discografía",
      "Fechas y shows",
      "Contacto y redes sociales",
      "Integración con plataformas de música",
      "Diseño personalizado y adaptado a la identidad del proyecto",
    ],
    price: "Desde USD 600",
  },
  {
    kind: "content",
    title: "Planificación de contenido",
    description:
      "Un plan claro para saber qué publicar, cuándo y con qué objetivo, pensado para sostener la actividad de tu proyecto y acompañar tus lanzamientos.",
    image: "/demos/content-planification.jpg",
    tags: ["Redes sociales", "Estrategia", "Lanzamientos"],
    includes: [
      "Diagnóstico de tus redes y contenido actual",
      "Objetivos, público y pilares de contenido",
      "Calendario editorial mensual",
      "Plan de contenido para lanzamientos",
      "Seguimiento mensual de métricas y ajustes",
    ],
    price: "A consultar",
  },
  {
    kind: "content",
    title: "Postproducción de contenido audiovisual",
    description:
      "Editamos tu material en reels y shorts listos para publicar, con buen sonido y en el formato que pide cada plataforma.",
    image: "/demos/post-production.jpg",
    tags: ["Reels", "Shorts", "Edición"],
    includes: [
      "Edición de reels y shorts",
      "Sincronización con la pista y limpieza de sonido",
      "Versiones para cada plataforma",
      "Rondas de revisión",
    ],
    price: "A consultar",
  },
];

/** @type {import("@/types").ExtraService[]} */
export const moreServices = [
  {
    title: "Estudios, salas y docentes",
    description:
      "Webs para estudios de grabación, salas de ensayo y docentes de música, con tarifas, equipamiento, portfolio y reservas o agenda.",
  },
  {
    title: "Sellos, colectivos y productoras",
    description:
      "Una estructura para varios artistas o proyectos, con roster, lanzamientos y novedades.",
    price: "Desde USD 1.800",
  },
  {
    title: "Festivales y ciclos",
    description:
      "Sitios para festivales y ciclos de eventos, con lineup, horarios, entradas y galería.",
  },
  {
    title: "Tienda de merch y discos",
    description:
      "Venta online de merch, vinilos y ediciones físicas, integrada a la web de tu proyecto.",
  },
];
