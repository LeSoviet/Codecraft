export interface CourseModule {
  id: string;
  title: string;
  description: string;
  macro: string;
  theory: {
    concepts: string[];
    explanation: string;
  };
  guidedPractice: {
    introduction: string;
    codeExamples: {
      title: string;
      code: string;
      explanation: string;
    }[];
  };
  conclusion: {
    summary: string;
    finalCode: string;
    keyTakeaways: string[];
  };
  duration: string;
}

export interface ExtendedCourse {
  id: string;
  title: string;
  description: string;
  level: string;
  phase: string;
  route?: string;
  modules: CourseModule[];
  finalProject: string;
  prerequisites?: string[];
  duration: string;
  icon: string;
}

export const extendedCourses: ExtendedCourse[] = [
  {
    id: "html-css-fundamentals",
    title: "HTML y CSS: Los Cimientos del Web",
    description: "Aprende a crear páginas web desde cero. Domina la estructura con HTML y dale vida con CSS. Este curso te enseñará todo lo necesario para crear sitios web modernos y responsivos.",
    level: "Principiante",
    phase: "FASE 1: LOS FUNDAMENTOS",
    duration: "4-6 semanas",
    icon: "🏗️",
    technologies: ["HTML5", "CSS3", "Flexbox", "Responsive Design"],
    modules: [
      {
        id: "html-structure",
        title: "Estructura y Semántica HTML",
        description: "Aprende la base de toda página web: HTML. Desde etiquetas básicas hasta elementos semánticos modernos.",
        macro: "HTML es el lenguaje de marcado que estructura todo el contenido web. Es como el esqueleto de una casa: define dónde va cada elemento, desde títulos hasta formularios. Sin HTML, no existiría la web tal como la conocemos. Cada página que visitas, cada botón que presionas, cada formulario que completas, todo está construido sobre HTML. Dominar HTML es el primer paso fundamental para convertirte en desarrollador web.",
        theory: {
          concepts: [
            "Estructura básica de un documento HTML",
            "Etiquetas semánticas: header, nav, main, section, article, aside, footer",
            "Formularios y elementos de entrada",
            "Tablas y listas",
            "Enlaces y navegación",
            "Metadatos y SEO básico"
          ],
          explanation: "HTML (HyperText Markup Language) utiliza etiquetas para estructurar contenido. Cada etiqueta tiene un propósito específico: <h1> para títulos principales, <p> para párrafos, <div> para contenedores genéricos. Las etiquetas semánticas como <header>, <nav>, <main> no solo organizan el contenido visualmente, sino que también comunican significado a los navegadores y motores de búsqueda, mejorando la accesibilidad y SEO."
        },
        guidedPractice: {
          introduction: "Ahora vamos a construir una página web paso a paso, explicando cada elemento y su función. Observa cómo cada etiqueta tiene un propósito específico y cómo se combinan para crear una estructura coherente.",
          codeExamples: [
            {
              title: "1. Estructura básica del documento",
              code: "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Mi Página Personal</title>\n</head>\n<body>\n    <!-- Aquí irá todo el contenido visible -->\n</body>\n</html>",
              explanation: "Esta es la estructura mínima de cualquier página HTML. <!DOCTYPE html> le dice al navegador que use HTML5. <html lang='es'> define el idioma. En <head> van los metadatos (información sobre la página) y en <body> va todo el contenido visible."
            },
            {
              title: "2. Agregando el header semántico",
              code: "<body>\n    <header>\n        <h1>Juan Pérez</h1>\n        <p>Desarrollador Web en formación</p>\n        <nav>\n            <ul>\n                <li><a href=\"#sobre-mi\">Sobre mí</a></li>\n                <li><a href=\"#proyectos\">Proyectos</a></li>\n                <li><a href=\"#contacto\">Contacto</a></li>\n            </ul>\n        </nav>\n    </header>\n</body>",
              explanation: "<header> define la cabecera de la página. <h1> es el título principal (solo debe haber uno por página). <nav> contiene la navegación principal. <ul> y <li> crean una lista no ordenada para los enlaces de navegación. Nota cómo cada enlace apunta a una sección específica usando #."
            },
            {
              title: "3. Contenido principal con secciones semánticas",
              code: "    <main>\n        <section id=\"sobre-mi\">\n            <h2>Sobre mí</h2>\n            <article>\n                <p>Soy un apasionado de la tecnología que está aprendiendo desarrollo web. Me encanta resolver problemas y crear soluciones digitales.</p>\n                <p>Actualmente estoy estudiando HTML, CSS y JavaScript para convertirme en desarrollador frontend.</p>\n            </article>\n        </section>\n        \n        <section id=\"proyectos\">\n            <h2>Mis Proyectos</h2>\n            <article>\n                <h3>Calculadora Web</h3>\n                <p>Una calculadora funcional creada con HTML, CSS y JavaScript.</p>\n            </article>\n        </section>\n    </main>",
              explanation: "<main> contiene el contenido principal de la página. <section> agrupa contenido relacionado temáticamente. <article> representa contenido independiente que podría existir por sí solo. <h2>, <h3> crean jerarquía de títulos. Esta estructura semántica ayuda a los lectores de pantalla y motores de búsqueda a entender la organización del contenido."
            },
            {
              title: "4. Formulario de contacto funcional",
              code: "        <section id=\"contacto\">\n            <h2>Contacto</h2>\n            <form action=\"#\" method=\"POST\">\n                <div>\n                    <label for=\"nombre\">Nombre:</label>\n                    <input type=\"text\" id=\"nombre\" name=\"nombre\" required>\n                </div>\n                <div>\n                    <label for=\"email\">Email:</label>\n                    <input type=\"email\" id=\"email\" name=\"email\" required>\n                </div>\n                <div>\n                    <label for=\"mensaje\">Mensaje:</label>\n                    <textarea id=\"mensaje\" name=\"mensaje\" rows=\"4\" required></textarea>\n                </div>\n                <button type=\"submit\">Enviar mensaje</button>\n            </form>\n        </section>",
              explanation: "<form> crea un formulario interactivo. <label> asocia texto descriptivo con cada campo (importante para accesibilidad). <input> crea campos de entrada con diferentes tipos (text, email). El atributo 'required' hace que el campo sea obligatorio. <textarea> permite texto multilínea. El atributo 'for' en label debe coincidir con el 'id' del input correspondiente."
            },
            {
              title: "5. Footer y estructura completa",
              code: "    <footer>\n        <p>&copy; 2024 Juan Pérez. Todos los derechos reservados.</p>\n        <p>Sígueme en: \n            <a href=\"https://github.com/juanperez\" target=\"_blank\">GitHub</a> | \n            <a href=\"https://linkedin.com/in/juanperez\" target=\"_blank\">LinkedIn</a>\n        </p>\n    </footer>",
              explanation: "<footer> define el pie de página con información secundaria como copyright y enlaces a redes sociales. El atributo target='_blank' hace que los enlaces se abran en una nueva pestaña. El símbolo &copy; es una entidad HTML que muestra el símbolo de copyright ©."
            }
          ]
        },
        conclusion: {
          summary: "Has creado tu primera página web completa usando HTML semántico. La estructura que construiste no solo es visualmente organizada, sino que también es accesible para lectores de pantalla y está optimizada para motores de búsqueda.",
          finalCode: "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Mi Página Personal</title>\n</head>\n<body>\n    <header>\n        <h1>Juan Pérez</h1>\n        <p>Desarrollador Web en formación</p>\n        <nav>\n            <ul>\n                <li><a href=\"#sobre-mi\">Sobre mí</a></li>\n                <li><a href=\"#proyectos\">Proyectos</a></li>\n                <li><a href=\"#contacto\">Contacto</a></li>\n            </ul>\n        </nav>\n    </header>\n    \n    <main>\n        <section id=\"sobre-mi\">\n            <h2>Sobre mí</h2>\n            <article>\n                <p>Soy un apasionado de la tecnología que está aprendiendo desarrollo web.</p>\n                <p>Actualmente estoy estudiando HTML, CSS y JavaScript.</p>\n            </article>\n        </section>\n        \n        <section id=\"proyectos\">\n            <h2>Mis Proyectos</h2>\n            <article>\n                <h3>Calculadora Web</h3>\n                <p>Una calculadora funcional creada con HTML, CSS y JavaScript.</p>\n            </article>\n        </section>\n        \n        <section id=\"contacto\">\n            <h2>Contacto</h2>\n            <form action=\"#\" method=\"POST\">\n                <div>\n                    <label for=\"nombre\">Nombre:</label>\n                    <input type=\"text\" id=\"nombre\" name=\"nombre\" required>\n                </div>\n                <div>\n                    <label for=\"email\">Email:</label>\n                    <input type=\"email\" id=\"email\" name=\"email\" required>\n                </div>\n                <div>\n                    <label for=\"mensaje\">Mensaje:</label>\n                    <textarea id=\"mensaje\" name=\"mensaje\" rows=\"4\" required></textarea>\n                </div>\n                <button type=\"submit\">Enviar mensaje</button>\n            </form>\n        </section>\n    </main>\n    \n    <footer>\n        <p>&copy; 2024 Juan Pérez. Todos los derechos reservados.</p>\n        <p>Sígueme en: \n            <a href=\"https://github.com/juanperez\" target=\"_blank\">GitHub</a> | \n            <a href=\"https://linkedin.com/in/juanperez\" target=\"_blank\">LinkedIn</a>\n        </p>\n    </footer>\n</body>\n</html>",
          keyTakeaways: [
            "HTML semántico mejora la accesibilidad y SEO de tu sitio web",
            "Cada etiqueta tiene un propósito específico: úsalas correctamente",
            "La estructura header > main > footer es un patrón estándar en la web",
            "Los formularios requieren labels asociados para ser accesibles",
            "Los IDs permiten navegación interna y deben ser únicos en la página"
          ]
        },
        duration: "1 semana"
      },
      {
        id: "css-styling",
        title: "Estilización con CSS",
        description: "Dale vida a tus páginas web con CSS. Aprende a crear diseños atractivos y profesionales.",
        macro: "CSS (Cascading Style Sheets) es el lenguaje que transforma HTML básico en experiencias visuales atractivas. Si HTML es el esqueleto de una página web, CSS es la piel, la ropa y el maquillaje. Con CSS puedes controlar colores, tipografías, espaciado, animaciones y la disposición de elementos. Es la diferencia entre una página web funcional y una página web profesional que cautiva a los usuarios.",
        theory: {
          concepts: [
            "Selectores CSS: elementos, clases, IDs, pseudo-clases",
            "Modelo de caja (box model): margin, padding, border",
            "Tipografía: fuentes, tamaños, espaciado",
            "Colores y fondos",
            "Posicionamiento: static, relative, absolute, fixed",
            "Display: block, inline, inline-block"
          ],
          explanation: "CSS funciona mediante selectores que apuntan a elementos HTML específicos. El modelo de caja define cómo se calculan las dimensiones de cada elemento: contenido + padding + border + margin. Los selectores permiten aplicar estilos de manera precisa: elementos (h1), clases (.mi-clase), IDs (#mi-id) y pseudo-clases (:hover). El posicionamiento controla cómo se ubican los elementos en la página."
        },
        guidedPractice: {
          introduction: "Vamos a transformar nuestra página HTML básica en un sitio web visualmente atractivo. Aplicaremos estilos paso a paso, viendo cómo cada regla CSS mejora la apariencia.",
          codeExamples: [
            {
              title: "1. Configuración básica y reset",
              code: "/* Reset básico y configuración global */\n* {\n    margin: 0;\n    padding: 0;\n    box-sizing: border-box;\n}\n\nbody {\n    font-family: 'Arial', sans-serif;\n    line-height: 1.6;\n    color: #333;\n    background-color: #f4f4f4;\n}",
              explanation: "El reset elimina márgenes y paddings por defecto del navegador. box-sizing: border-box hace que el ancho incluya padding y border, facilitando los cálculos. Definimos una tipografía base y colores que se aplicarán a toda la página."
            },
            {
              title: "2. Estilizando el header",
              code: "header {\n    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n    color: white;\n    padding: 2rem 0;\n    text-align: center;\n    box-shadow: 0 2px 5px rgba(0,0,0,0.1);\n}\n\nheader h1 {\n    font-size: 2.5rem;\n    margin-bottom: 0.5rem;\n    font-weight: 300;\n}\n\nheader p {\n    font-size: 1.2rem;\n    opacity: 0.9;\n}",
              explanation: "Aplicamos un gradiente de fondo atractivo, padding para espaciado interno, y una sombra sutil. Los tamaños de fuente crean jerarquía visual. La opacidad en el párrafo lo hace menos prominente que el título principal."
            },
            {
              title: "3. Navegación moderna",
              code: "nav ul {\n    list-style: none;\n    display: flex;\n    justify-content: center;\n    gap: 2rem;\n    margin-top: 1rem;\n}\n\nnav a {\n    color: white;\n    text-decoration: none;\n    padding: 0.5rem 1rem;\n    border-radius: 25px;\n    transition: background-color 0.3s ease;\n}\n\nnav a:hover {\n    background-color: rgba(255,255,255,0.2);\n    transform: translateY(-2px);\n}",
              explanation: "Flexbox centra y distribuye los enlaces horizontalmente. gap crea espaciado uniforme. La transición suaviza el efecto hover. transform: translateY crea un efecto de elevación sutil al pasar el mouse."
            },
            {
              title: "4. Contenido principal con tarjetas",
              code: "main {\n    max-width: 1200px;\n    margin: 2rem auto;\n    padding: 0 1rem;\n}\n\nsection {\n    background: white;\n    margin-bottom: 2rem;\n    padding: 2rem;\n    border-radius: 10px;\n    box-shadow: 0 4px 6px rgba(0,0,0,0.1);\n}\n\nh2 {\n    color: #667eea;\n    border-bottom: 3px solid #667eea;\n    padding-bottom: 0.5rem;\n    margin-bottom: 1rem;\n}",
              explanation: "max-width limita el ancho del contenido para mejor legibilidad. margin: auto centra el contenido. Las secciones se convierten en tarjetas con fondo blanco, bordes redondeados y sombras que crean profundidad visual."
            }
          ]
        },
        conclusion: {
          summary: "Has transformado una página HTML básica en un sitio web moderno y atractivo. Aprendiste a usar selectores, el modelo de caja, y técnicas de diseño que hacen que tu contenido sea visualmente appealing y profesional.",
          finalCode: "/* Estilos completos para la página personal */\n* {\n    margin: 0;\n    padding: 0;\n    box-sizing: border-box;\n}\n\nbody {\n    font-family: 'Arial', sans-serif;\n    line-height: 1.6;\n    color: #333;\n    background-color: #f4f4f4;\n}\n\nheader {\n    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n    color: white;\n    padding: 2rem 0;\n    text-align: center;\n    box-shadow: 0 2px 5px rgba(0,0,0,0.1);\n}\n\nheader h1 {\n    font-size: 2.5rem;\n    margin-bottom: 0.5rem;\n    font-weight: 300;\n}\n\nnav ul {\n    list-style: none;\n    display: flex;\n    justify-content: center;\n    gap: 2rem;\n    margin-top: 1rem;\n}\n\nnav a {\n    color: white;\n    text-decoration: none;\n    padding: 0.5rem 1rem;\n    border-radius: 25px;\n    transition: all 0.3s ease;\n}\n\nnav a:hover {\n    background-color: rgba(255,255,255,0.2);\n    transform: translateY(-2px);\n}\n\nmain {\n    max-width: 1200px;\n    margin: 2rem auto;\n    padding: 0 1rem;\n}\n\nsection {\n    background: white;\n    margin-bottom: 2rem;\n    padding: 2rem;\n    border-radius: 10px;\n    box-shadow: 0 4px 6px rgba(0,0,0,0.1);\n}\n\nh2 {\n    color: #667eea;\n    border-bottom: 3px solid #667eea;\n    padding-bottom: 0.5rem;\n    margin-bottom: 1rem;\n}\n\nfooter {\n    background: #333;\n    color: white;\n    text-align: center;\n    padding: 2rem 0;\n    margin-top: 2rem;\n}",
          keyTakeaways: [
            "El modelo de caja (margin, padding, border, content) es fundamental para el espaciado",
            "Flexbox simplifica la alineación y distribución de elementos",
            "Las transiciones CSS crean interacciones suaves y profesionales",
            "Los gradientes y sombras añaden profundidad visual moderna",
            "La jerarquía tipográfica guía la atención del usuario"
          ]
        },
        duration: "1.5 semanas"
      },
      {
        id: "responsive-design",
        title: "Diseño Responsivo y Flexbox",
        description: "Crea sitios web que se vean perfectos en cualquier dispositivo usando técnicas modernas de CSS.",
        macro: "En un mundo donde más del 60% del tráfico web proviene de dispositivos móviles, el diseño responsivo no es opcional, es esencial. Flexbox y CSS Grid son las herramientas modernas que permiten crear layouts que se adaptan fluidamente a cualquier pantalla. Dominar estas técnicas te permitirá crear experiencias de usuario consistentes y profesionales en todos los dispositivos.",
        theory: {
          concepts: [
            "Media queries para diferentes tamaños de pantalla",
            "Flexbox: flex-direction, justify-content, align-items",
            "Diseño mobile-first",
            "Unidades responsivas: %, vw, vh, em, rem",
            "Imágenes responsivas",
            "Breakpoints comunes"
          ],
          explanation: "El diseño responsivo se basa en tres pilares: layouts flexibles (Flexbox/Grid), media queries para diferentes tamaños de pantalla, y unidades relativas que se adaptan al contexto. Mobile-first significa diseñar primero para móviles y luego expandir para pantallas más grandes, lo que resulta en mejor rendimiento y experiencia de usuario."
        },
        guidedPractice: {
          introduction: "Transformaremos nuestro sitio web en una experiencia completamente responsiva. Aprenderemos a usar Flexbox para layouts flexibles y media queries para adaptarnos a diferentes dispositivos.",
          codeExamples: [
            {
              title: "1. Layout responsivo con Flexbox",
              code: "/* Container principal flexible */\n.container {\n    display: flex;\n    flex-direction: column;\n    min-height: 100vh;\n}\n\n/* Header flexible */\nheader {\n    flex-shrink: 0;\n}\n\n/* Main content que crece */\nmain {\n    flex: 1;\n    display: flex;\n    flex-wrap: wrap;\n    gap: 2rem;\n    padding: 2rem;\n}\n\n/* Tarjetas flexibles */\n.card {\n    flex: 1 1 300px; /* grow, shrink, basis */\n    min-width: 300px;\n}",
              explanation: "flex: 1 1 300px significa que las tarjetas pueden crecer y encogerse, pero tienen un ancho base de 300px. flex-wrap permite que los elementos se envuelvan a nuevas líneas cuando no hay espacio suficiente."
            },
            {
              title: "2. Media queries para diferentes dispositivos",
              code: "/* Mobile first - estilos base para móviles */\n.navigation {\n    flex-direction: column;\n    gap: 0.5rem;\n}\n\n.hero-title {\n    font-size: 1.8rem;\n}\n\n/* Tablet - 768px y más */\n@media (min-width: 768px) {\n    .navigation {\n        flex-direction: row;\n        gap: 2rem;\n    }\n    \n    .hero-title {\n        font-size: 2.5rem;\n    }\n    \n    .card-grid {\n        grid-template-columns: repeat(2, 1fr);\n    }\n}\n\n/* Desktop - 1024px y más */\n@media (min-width: 1024px) {\n    .hero-title {\n        font-size: 3rem;\n    }\n    \n    .card-grid {\n        grid-template-columns: repeat(3, 1fr);\n    }\n}",
              explanation: "Empezamos con estilos para móviles y vamos añadiendo complejidad para pantallas más grandes. Los breakpoints 768px y 1024px son estándares de la industria para tablet y desktop respectivamente."
            },
            {
              title: "3. Grid CSS para layouts complejos",
              code: "/* Layout de página con CSS Grid */\n.page-layout {\n    display: grid;\n    grid-template-areas: \n        'header header'\n        'sidebar main'\n        'footer footer';\n    grid-template-rows: auto 1fr auto;\n    grid-template-columns: 250px 1fr;\n    min-height: 100vh;\n    gap: 1rem;\n}\n\n.header { grid-area: header; }\n.sidebar { grid-area: sidebar; }\n.main { grid-area: main; }\n.footer { grid-area: footer; }\n\n/* Responsive grid */\n@media (max-width: 768px) {\n    .page-layout {\n        grid-template-areas: \n            'header'\n            'main'\n            'sidebar'\n            'footer';\n        grid-template-columns: 1fr;\n    }\n}",
              explanation: "CSS Grid permite crear layouts complejos de manera intuitiva usando áreas nombradas. En móviles, reorganizamos las áreas para una mejor experiencia vertical."
            }
          ]
        },
        conclusion: {
          summary: "Has dominado las técnicas fundamentales del diseño responsivo. Tu sitio web ahora se adapta perfectamente a cualquier dispositivo, proporcionando una experiencia de usuario óptima en móviles, tablets y desktop.",
          finalCode: "/* Layout responsivo completo */\n.container {\n    display: flex;\n    flex-direction: column;\n    min-height: 100vh;\n}\n\nheader {\n    flex-shrink: 0;\n}\n\n.navigation {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n}\n\nmain {\n    flex: 1;\n    padding: 1rem;\n}\n\n.card-grid {\n    display: grid;\n    grid-template-columns: 1fr;\n    gap: 1rem;\n}\n\n.card {\n    background: white;\n    padding: 1.5rem;\n    border-radius: 8px;\n    box-shadow: 0 2px 4px rgba(0,0,0,0.1);\n}\n\n/* Tablet */\n@media (min-width: 768px) {\n    .navigation {\n        flex-direction: row;\n        gap: 2rem;\n        justify-content: center;\n    }\n    \n    main {\n        padding: 2rem;\n    }\n    \n    .card-grid {\n        grid-template-columns: repeat(2, 1fr);\n    }\n}\n\n/* Desktop */\n@media (min-width: 1024px) {\n    .card-grid {\n        grid-template-columns: repeat(3, 1fr);\n    }\n    \n    .container {\n        max-width: 1200px;\n        margin: 0 auto;\n    }\n}",
          keyTakeaways: [
            "Mobile-first es la mejor práctica para diseño responsivo",
            "Flexbox es ideal para layouts unidimensionales (filas o columnas)",
            "CSS Grid es perfecto para layouts bidimensionales complejos",
            "Las unidades relativas (rem, %, vw, vh) crean diseños más flexibles",
            "Los breakpoints estándar (768px, 1024px) cubren la mayoría de dispositivos"
          ]
        },
        duration: "1.5 semanas"
      }
    ],
    finalProject: "Una página web completa y responsiva para un negocio local (restaurante, tienda, etc.) con múltiples páginas, formulario de contacto y diseño profesional.",
    prerequisites: ["Ninguno - curso para principiantes"]
  },
  {
    id: "javascript-fundamentals",
    title: "JavaScript: Dando Vida a la Web",
    description: "Domina el lenguaje de programación más popular del mundo. Aprende desde variables hasta manipulación del DOM y programación asíncrona.",
    level: "Principiante-Intermedio",
    phase: "FASE 1: LOS FUNDAMENTOS",
    duration: "6-8 semanas",
    icon: "⚡",
    technologies: ["JavaScript ES6+", "DOM", "Fetch API", "Async/Await"],
    modules: [
      {
        id: "js-basics",
        title: "Fundamentos de JavaScript",
        description: "Aprende la sintaxis básica y los conceptos fundamentales de JavaScript.",
        concepts: [
          "Variables: var, let, const",
          "Tipos de datos: string, number, boolean, array, object",
          "Operadores aritméticos y lógicos",
          "Estructuras de control: if/else, switch",
          "Bucles: for, while, do-while",
          "Funciones: declaración, expresión, arrow functions"
        ],
        practice: "Crear una calculadora básica que realice operaciones matemáticas y valide las entradas del usuario.",
        duration: "2 semanas"
      },
      {
        id: "dom-manipulation",
        title: "Manipulación del DOM",
        description: "Aprende a interactuar con elementos HTML usando JavaScript para crear páginas dinámicas.",
        concepts: [
          "Selección de elementos: getElementById, querySelector",
          "Modificación de contenido: innerHTML, textContent",
          "Manipulación de atributos y clases",
          "Eventos: click, submit, load, resize",
          "Event listeners y event objects",
          "Creación y eliminación de elementos"
        ],
        practice: "Crear una lista de tareas interactiva donde se puedan agregar, marcar como completadas y eliminar tareas.",
        duration: "2 semanas"
      },
      {
        id: "async-programming",
        title: "Programación Asíncrona y APIs",
        description: "Domina las técnicas asíncronas para crear aplicaciones que consuman datos externos.",
        concepts: [
          "Callbacks y callback hell",
          "Promises: then, catch, finally",
          "Async/await para código más limpio",
          "Fetch API para peticiones HTTP",
          "JSON: parse y stringify",
          "Manejo de errores en operaciones asíncronas"
        ],
        practice: "Crear una aplicación del clima que consuma una API externa y muestre información meteorológica de diferentes ciudades.",
        duration: "2 semanas"
      }
    ],
    finalProject: "Una aplicación web completa que combine todos los conceptos: una app de gestión de gastos personales con almacenamiento local, gráficos básicos y consumo de API de tipos de cambio.",
    prerequisites: ["HTML y CSS básicos"]
  },
  {
    id: "git-github",
    title: "Git y GitHub: Control de Versiones Profesional",
    description: "Aprende a gestionar tu código como un profesional. Domina Git para el control de versiones y GitHub para colaboración en equipo.",
    level: "Principiante-Intermedio",
    phase: "FASE 1: LOS FUNDAMENTOS",
    duration: "3-4 semanas",
    icon: "🔧",
    technologies: ["Git", "GitHub", "Terminal", "Markdown"],
    modules: [
      {
        id: "git-basics",
        title: "Fundamentos de Git",
        description: "Aprende los conceptos básicos del control de versiones con Git.",
        concepts: [
          "¿Qué es el control de versiones y por qué es importante?",
          "Instalación y configuración de Git",
          "Repositorios: init, clone",
          "Estados de archivos: working directory, staging area, repository",
          "Comandos básicos: add, commit, status, log",
          "Gitignore para excluir archivos"
        ],
        practice: "Inicializar un repositorio Git para uno de tus proyectos anteriores y realizar varios commits documentando los cambios.",
        duration: "1 semana"
      },
      {
        id: "github-collaboration",
        title: "GitHub y Colaboración",
        description: "Aprende a usar GitHub para alojar tu código y colaborar con otros desarrolladores.",
        concepts: [
          "Crear cuenta en GitHub y configurar SSH",
          "Push y pull: sincronizar con repositorios remotos",
          "Branches: crear, cambiar, mergear",
          "Pull requests para revisión de código",
          "Issues para gestión de tareas",
          "GitHub Pages para hospedar sitios web"
        ],
        practice: "Subir todos tus proyectos a GitHub, crear un README profesional y desplegar tu página personal usando GitHub Pages.",
        duration: "1-2 semanas"
      }
    ],
    finalProject: "Crear un portafolio completo en GitHub con todos tus proyectos, documentación profesional y desplegado en GitHub Pages.",
    prerequisites: ["Conocimientos básicos de programación"]
  },
  {
    id: "react-typescript",
    title: "React y TypeScript: Creando Interfaces Nivel DIOS",
    description: "Domina la librería más popular del mundo para crear interfaces de usuario, combinada con TypeScript para escribir código robusto, escalable y libre de errores.",
    level: "Intermedio",
    phase: "RUTA A: FRONTEND DEVELOPER",
    route: "Frontend",
    duration: "8-10 semanas",
    icon: "⚛️",
    technologies: ["React", "TypeScript", "Hooks", "React Router", "Vite"],
    modules: [
      {
        id: "typescript-intro",
        title: "Introducción a TypeScript",
        description: "Aprende TypeScript para escribir JavaScript más seguro y mantenible.",
        concepts: [
          "Tipado estático vs dinámico",
          "Configuración de tsconfig.json",
          "Tipos básicos: string, number, boolean, array",
          "Interfaces y types personalizados",
          "Uniones y intersecciones de tipos",
          "Generics para código reutilizable"
        ],
        practice: "Convertir el proyecto de la App del Clima a TypeScript, definiendo interfaces para los datos meteorológicos.",
        duration: "2 semanas"
      },
      {
        id: "react-fundamentals",
        title: "Pensando en React",
        description: "Aprende los conceptos fundamentales de React para crear interfaces de usuario dinámicas.",
        concepts: [
          "JSX: sintaxis y reglas",
          "Componentes funcionales vs de clase",
          "Props: pasando datos entre componentes",
          "State con useState hook",
          "Renderizado condicional",
          "Listas y keys en React"
        ],
        practice: "Reconstruir la Lista de Tareas como una aplicación de React con componentes reutilizables.",
        duration: "2 semanas"
      },
      {
        id: "react-lifecycle",
        title: "El Ciclo de Vida y los Efectos Secundarios",
        description: "Domina useEffect para manejar efectos secundarios y el ciclo de vida de componentes.",
        concepts: [
          "Hook useEffect para efectos secundarios",
          "Fetching de datos en componentes",
          "Cleanup de efectos y memory leaks",
          "Dependencias en useEffect",
          "Patrones comunes de useEffect",
          "Optimización de renders"
        ],
        practice: "Conectar la app de React a la API del clima, implementando loading states y manejo de errores.",
        duration: "2 semanas"
      },
      {
        id: "react-advanced",
        title: "Hooks Avanzados y Manejo de Estado Global",
        description: "Aprende hooks avanzados y técnicas para manejar estado complejo en aplicaciones React.",
        concepts: [
          "useContext para estado global",
          "useReducer para estado complejo",
          "useMemo y useCallback para optimización",
          "Custom hooks para lógica reutilizable",
          "Patrones de composición",
          "Context API vs librerías de estado"
        ],
        practice: "Crear un custom hook useFetch y manejar el tema (oscuro/claro) de la app con Context API.",
        duration: "1.5 semanas"
      },
      {
        id: "react-router",
        title: "Navegación y Rutas",
        description: "Crea aplicaciones de múltiples páginas con React Router.",
        concepts: [
          "React Router: BrowserRouter, Routes, Route",
          "Navegación programática con useNavigate",
          "Parámetros de ruta y query strings",
          "Rutas protegidas y autenticación",
          "Lazy loading de componentes",
          "Nested routes y layouts"
        ],
        practice: "Crear una tienda online con página de inicio, lista de productos y página de detalle de producto.",
        duration: "0.5 semanas"
      }
    ],
    finalProject: "Un clon funcional de Spotify o Netflix (solo la interfaz), con rutas, fetching de datos de una API y manejo de estado global.",
    prerequisites: ["JavaScript intermedio", "HTML y CSS"]
  },
  {
    id: "nodejs-express",
    title: "Node.js y Express: Backend con JavaScript",
    description: "Lleva tus habilidades de JavaScript al servidor. Aprende a crear servidores web rápidos, eficientes y escalables con Node.js y Express.",
    level: "Intermedio",
    phase: "RUTA B: BACKEND DEVELOPER",
    route: "Backend",
    duration: "6-8 semanas",
    icon: "🚀",
    technologies: ["Node.js", "Express", "NPM", "REST APIs", "Middleware"],
    modules: [
      {
        id: "nodejs-fundamentals",
        title: "Fundamentos de Node.js",
        description: "Aprende los conceptos básicos de Node.js y el desarrollo del lado del servidor.",
        concepts: [
          "Event Loop y arquitectura de Node.js",
          "Módulos: CommonJS vs ES Modules",
          "NPM y gestión de dependencias",
          "Módulo fs para manejo de archivos",
          "Path y URL modules",
          "Process y environment variables"
        ],
        practice: "Crear un script que lea archivos CSV, los procese y genere reportes en formato JSON.",
        duration: "2 semanas"
      },
      {
        id: "express-servers",
        title: "Servidores con Express",
        description: "Aprende a crear servidores web robustos con Express.js.",
        concepts: [
          "Configuración básica de Express",
          "Request y Response objects",
          "Middleware: concepto y implementación",
          "Routing y route parameters",
          "Servir archivos estáticos",
          "Template engines (opcional)"
        ],
        practice: "Crear un servidor que sirva tu portafolio HTML/CSS y responda a diferentes rutas.",
        duration: "2 semanas"
      },
      {
        id: "rest-apis",
        title: "APIs RESTful: Diseño y Construcción",
        description: "Domina los principios REST para crear APIs profesionales.",
        concepts: [
          "Principios y arquitectura REST",
          "Verbos HTTP: GET, POST, PUT, DELETE",
          "Códigos de estado HTTP",
          "JSON como formato de intercambio",
          "Patrón MVC en Express",
          "Validación de datos de entrada"
        ],
        practice: "Diseñar y construir una API REST completa para gestión de usuarios con operaciones CRUD.",
        duration: "2 semanas"
      }
    ],
    finalProject: "Una API REST completa para una aplicación de blog con endpoints para usuarios, posts y comentarios, probada con Postman.",
    prerequisites: ["JavaScript intermedio"]
  }
];