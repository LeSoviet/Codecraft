export interface ProjectStep {
  id: number;
  title: string;
  description: string;
  code?: string;
  explanation: string;
  tips?: string[];
  resources?: { title: string; url: string }[];
  completed?: boolean;
}

export interface ProjectGuide {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  duration: string;
  technologies: string[];
  prerequisites: string[];
  learningObjectives: string[];
  steps: ProjectStep[];
}

export const projectGuides: ProjectGuide[] = [
  {
    id: "portfolio-interactive",
    title: "Portfolio Interactivo",
    description: "Crea tu sitio web personal con animaciones, modo oscuro y formulario de contacto funcional.",
    difficulty: "Principiante",
    duration: "3-4 semanas",
    technologies: ["HTML", "CSS", "JavaScript", "GSAP"],
    prerequisites: ["Conocimientos básicos de HTML", "CSS fundamentals", "JavaScript básico"],
    learningObjectives: [
      "Estructurar un sitio web profesional",
      "Implementar animaciones con GSAP",
      "Crear un tema oscuro/claro",
      "Optimizar para dispositivos móviles",
      "Integrar formularios funcionales"
    ],
    steps: [
      {
        id: 1,
        title: "Configuración del Proyecto",
        description: "Configuraremos la estructura básica del proyecto y las herramientas necesarias.",
        code: `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mi Portfolio - [Tu Nombre]</title>
    <link rel="stylesheet" href="styles.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
</head>
<body>
    <nav class="navbar">
        <div class="nav-container">
            <div class="nav-logo">
                <a href="#home">Portfolio</a>
            </div>
            <ul class="nav-menu">
                <li class="nav-item">
                    <a href="#home" class="nav-link">Inicio</a>
                </li>
                <li class="nav-item">
                    <a href="#about" class="nav-link">Sobre Mí</a>
                </li>
                <li class="nav-item">
                    <a href="#projects" class="nav-link">Proyectos</a>
                </li>
                <li class="nav-item">
                    <a href="#contact" class="nav-link">Contacto</a>
                </li>
            </ul>
            <div class="theme-toggle">
                <button id="theme-btn">🌙</button>
            </div>
        </div>
    </nav>
    
    <script src="script.js"></script>
</body>
</html>`,
        explanation: "Creamos la estructura HTML básica con navegación, enlaces a las librerías necesarias y un botón para cambiar el tema. La navegación incluye todas las secciones principales del portfolio.",
        tips: [
          "Usa nombres de clases descriptivos para facilitar el CSS",
          "Incluye meta tags para SEO y responsividad",
          "Carga GSAP desde CDN para las animaciones"
        ]
      },
      {
        id: 2,
        title: "Estilos Base y Variables CSS",
        description: "Configuraremos las variables CSS para el sistema de temas y los estilos base.",
        code: `:root {
  /* Colores tema claro */
  --primary-color: #2563eb;
  --secondary-color: #64748b;
  --background-color: #ffffff;
  --text-color: #1e293b;
  --card-background: #f8fafc;
  --border-color: #e2e8f0;
  --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

[data-theme="dark"] {
  /* Colores tema oscuro */
  --primary-color: #3b82f6;
  --secondary-color: #94a3b8;
  --background-color: #0f172a;
  --text-color: #f1f5f9;
  --card-background: #1e293b;
  --border-color: #334155;
  --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  background-color: var(--background-color);
  color: var(--text-color);
  line-height: 1.6;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border-color);
  z-index: 1000;
  transition: all 0.3s ease;
}

[data-theme="dark"] .navbar {
  background: rgba(15, 23, 42, 0.95);
}`,
        explanation: "Establecemos un sistema de variables CSS que nos permite cambiar fácilmente entre tema claro y oscuro. Usamos propiedades personalizadas para mantener consistencia en los colores.",
        tips: [
          "Las variables CSS facilitan el mantenimiento del código",
          "backdrop-filter crea un efecto de vidrio esmerilado",
          "Las transiciones suavizan los cambios de tema"
        ]
      },
      {
        id: 3,
        title: "Sección Hero con Animaciones",
        description: "Crearemos la sección principal con animaciones de entrada usando GSAP.",
        code: `<!-- Agregar después del nav en HTML -->
<section id="home" class="hero">
    <div class="hero-container">
        <div class="hero-content">
            <h1 class="hero-title">
                <span class="greeting">Hola, soy</span>
                <span class="name">[Tu Nombre]</span>
                <span class="role">Desarrollador Frontend</span>
            </h1>
            <p class="hero-description">
                Creo experiencias web modernas y funcionales que conectan 
                con los usuarios y resuelven problemas reales.
            </p>
            <div class="hero-buttons">
                <a href="#projects" class="btn btn-primary">Ver Proyectos</a>
                <a href="#contact" class="btn btn-secondary">Contactar</a>
            </div>
        </div>
        <div class="hero-image">
            <div class="floating-card card-1">HTML</div>
            <div class="floating-card card-2">CSS</div>
            <div class="floating-card card-3">JS</div>
        </div>
    </div>
</section>

/* CSS para la sección hero */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 0 2rem;
  background: linear-gradient(135deg, var(--background-color) 0%, var(--card-background) 100%);
}

.hero-container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.hero-title .greeting {
  display: block;
  font-size: 1.5rem;
  color: var(--secondary-color);
  margin-bottom: 0.5rem;
}

.hero-title .name {
  display: block;
  font-size: 3.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, var(--primary-color), #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.5rem;
}

.floating-card {
  position: absolute;
  padding: 1rem 1.5rem;
  background: var(--card-background);
  border-radius: 12px;
  box-shadow: var(--shadow);
  font-weight: 600;
  color: var(--primary-color);
}`,
        explanation: "La sección hero es lo primero que ven los visitantes. Usamos CSS Grid para el layout y gradientes para efectos visuales atractivos. Las tarjetas flotantes añaden dinamismo.",
        tips: [
          "min-height: 100vh asegura que ocupe toda la pantalla",
          "Los gradientes en el texto crean efectos visuales modernos",
          "position: absolute en las tarjetas permite animaciones libres"
        ]
      },
      {
        id: 4,
        title: "Animaciones con GSAP",
        description: "Implementaremos animaciones fluidas para la entrada de elementos.",
        code: `// script.js
// Animaciones de entrada
gsap.registerPlugin(ScrollTrigger);

// Animación del hero al cargar la página
gsap.timeline()
  .from(".greeting", {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out"
  })
  .from(".name", {
    opacity: 0,
    y: 50,
    duration: 1,
    ease: "power2.out"
  }, "-=0.5")
  .from(".role", {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out"
  }, "-=0.7")
  .from(".hero-description", {
    opacity: 0,
    y: 20,
    duration: 0.8,
    ease: "power2.out"
  }, "-=0.5")
  .from(".hero-buttons", {
    opacity: 0,
    y: 20,
    duration: 0.8,
    ease: "power2.out"
  }, "-=0.5");

// Animación de las tarjetas flotantes
gsap.to(".card-1", {
  y: -20,
  rotation: 5,
  duration: 2,
  repeat: -1,
  yoyo: true,
  ease: "power2.inOut"
});

gsap.to(".card-2", {
  y: -15,
  rotation: -3,
  duration: 2.5,
  repeat: -1,
  yoyo: true,
  ease: "power2.inOut",
  delay: 0.5
});

gsap.to(".card-3", {
  y: -25,
  rotation: 8,
  duration: 1.8,
  repeat: -1,
  yoyo: true,
  ease: "power2.inOut",
  delay: 1
});

// Animaciones al hacer scroll
gsap.utils.toArray('.section').forEach(section => {
  gsap.from(section.children, {
    opacity: 0,
    y: 50,
    duration: 1,
    stagger: 0.2,
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play none none reverse"
    }
  });
});`,
        explanation: "GSAP nos permite crear animaciones profesionales y fluidas. Usamos timeline para secuenciar animaciones y ScrollTrigger para activarlas al hacer scroll.",
        tips: [
          "Los valores negativos en delay crean superposición de animaciones",
          "yoyo: true hace que la animación se reproduzca hacia adelante y atrás",
          "stagger crea un efecto en cascada entre elementos"
        ]
      },
      {
        id: 5,
        title: "Sistema de Tema Oscuro/Claro",
        description: "Implementaremos la funcionalidad para cambiar entre tema claro y oscuro.",
        code: `// Agregar al script.js
class ThemeManager {
  constructor() {
    this.themeBtn = document.getElementById('theme-btn');
    this.currentTheme = localStorage.getItem('theme') || 'light';
    this.init();
  }

  init() {
    this.setTheme(this.currentTheme);
    this.themeBtn.addEventListener('click', () => this.toggleTheme());
  }

  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    this.themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('theme', theme);
    this.currentTheme = theme;
    
    // Animación suave del cambio de tema
    gsap.to('body', {
      duration: 0.3,
      ease: 'power2.inOut'
    });
  }

  toggleTheme() {
    const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
    
    // Efecto visual del cambio
    gsap.fromTo(this.themeBtn, 
      { scale: 1 },
      { 
        scale: 1.2, 
        duration: 0.1, 
        yoyo: true, 
        repeat: 1,
        ease: 'power2.inOut'
      }
    );
  }
}

// Inicializar el gestor de temas
const themeManager = new ThemeManager();

// Navegación suave
class SmoothNavigation {
  constructor() {
    this.navLinks = document.querySelectorAll('.nav-link');
    this.init();
  }

  init() {
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
          gsap.to(window, {
            duration: 1,
            scrollTo: {
              y: targetSection,
              offsetY: 80
            },
            ease: 'power2.inOut'
          });
        }
      });
    });
  }
}

const smoothNav = new SmoothNavigation();`,
        explanation: "Creamos una clase para manejar el sistema de temas que persiste la preferencia del usuario y añade animaciones suaves. También implementamos navegación suave entre secciones.",
        tips: [
          "localStorage guarda la preferencia del usuario",
          "data-theme en el HTML permite cambios globales de CSS",
          "Las clases organizan mejor el código JavaScript"
        ]
      },
      {
        id: 6,
        title: "Sección de Proyectos",
        description: "Crearemos una galería de proyectos con efectos hover y modal de detalles.",
        code: `<!-- Agregar después de la sección hero -->
<section id="projects" class="section projects">
    <div class="container">
        <h2 class="section-title">Mis Proyectos</h2>
        <p class="section-subtitle">
            Una selección de proyectos que demuestran mis habilidades
        </p>
        
        <div class="projects-grid">
            <div class="project-card" data-project="1">
                <div class="project-image">
                    <img src="https://via.placeholder.com/400x250" alt="Proyecto 1">
                    <div class="project-overlay">
                        <button class="btn btn-primary">Ver Detalles</button>
                        <a href="#" class="btn btn-secondary">Ver Código</a>
                    </div>
                </div>
                <div class="project-info">
                    <h3>E-commerce App</h3>
                    <p>Tienda online completa con React y Node.js</p>
                    <div class="project-tech">
                        <span class="tech-tag">React</span>
                        <span class="tech-tag">Node.js</span>
                        <span class="tech-tag">MongoDB</span>
                    </div>
                </div>
            </div>
            
            <div class="project-card" data-project="2">
                <div class="project-image">
                    <img src="https://via.placeholder.com/400x250" alt="Proyecto 2">
                    <div class="project-overlay">
                        <button class="btn btn-primary">Ver Detalles</button>
                        <a href="#" class="btn btn-secondary">Ver Código</a>
                    </div>
                </div>
                <div class="project-info">
                    <h3>Dashboard Analytics</h3>
                    <p>Panel de control con gráficos interactivos</p>
                    <div class="project-tech">
                        <span class="tech-tag">Vue.js</span>
                        <span class="tech-tag">D3.js</span>
                        <span class="tech-tag">Express</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

/* CSS para proyectos */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.project-card {
  background: var(--card-background);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.project-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.project-image {
  position: relative;
  overflow: hidden;
}

.project-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.project-card:hover .project-overlay {
  opacity: 1;
}`,
        explanation: "La sección de proyectos usa CSS Grid para un layout responsivo. Los overlays aparecen al hacer hover y muestran acciones disponibles para cada proyecto.",
        tips: [
          "auto-fit en grid-template-columns crea un layout responsivo automático",
          "transform: translateY crea un efecto de elevación suave",
          "Los overlays mejoran la interactividad sin saturar la interfaz"
        ]
      },
      {
        id: 7,
        title: "Formulario de Contacto Funcional",
        description: "Implementaremos un formulario de contacto con validación y envío.",
        code: `<!-- Sección de contacto -->
<section id="contact" class="section contact">
    <div class="container">
        <h2 class="section-title">Contacto</h2>
        <p class="section-subtitle">
            ¿Tienes un proyecto en mente? ¡Hablemos!
        </p>
        
        <div class="contact-container">
            <div class="contact-info">
                <div class="contact-item">
                    <div class="contact-icon">📧</div>
                    <div>
                        <h4>Email</h4>
                        <p>tu.email@ejemplo.com</p>
                    </div>
                </div>
                <div class="contact-item">
                    <div class="contact-icon">📱</div>
                    <div>
                        <h4>Teléfono</h4>
                        <p>+1 (555) 123-4567</p>
                    </div>
                </div>
                <div class="contact-item">
                    <div class="contact-icon">📍</div>
                    <div>
                        <h4>Ubicación</h4>
                        <p>Tu Ciudad, País</p>
                    </div>
                </div>
            </div>
            
            <form class="contact-form" id="contactForm">
                <div class="form-group">
                    <label for="name">Nombre</label>
                    <input type="text" id="name" name="name" required>
                    <span class="error-message"></span>
                </div>
                
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" required>
                    <span class="error-message"></span>
                </div>
                
                <div class="form-group">
                    <label for="subject">Asunto</label>
                    <input type="text" id="subject" name="subject" required>
                    <span class="error-message"></span>
                </div>
                
                <div class="form-group">
                    <label for="message">Mensaje</label>
                    <textarea id="message" name="message" rows="5" required></textarea>
                    <span class="error-message"></span>
                </div>
                
                <button type="submit" class="btn btn-primary btn-full">
                    <span class="btn-text">Enviar Mensaje</span>
                    <span class="btn-loading">Enviando...</span>
                </button>
            </form>
        </div>
    </div>
</section>

// JavaScript para el formulario
class ContactForm {
  constructor() {
    this.form = document.getElementById('contactForm');
    this.submitBtn = this.form.querySelector('button[type="submit"]');
    this.init();
  }

  init() {
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    
    // Validación en tiempo real
    this.form.querySelectorAll('input, textarea').forEach(field => {
      field.addEventListener('blur', () => this.validateField(field));
      field.addEventListener('input', () => this.clearError(field));
    });
  }

  validateField(field) {
    const value = field.value.trim();
    const errorElement = field.nextElementSibling;
    
    if (!value) {
      this.showError(field, 'Este campo es obligatorio');
      return false;
    }
    
    if (field.type === 'email' && !this.isValidEmail(value)) {
      this.showError(field, 'Ingresa un email válido');
      return false;
    }
    
    this.clearError(field);
    return true;
  }

  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  showError(field, message) {
    field.classList.add('error');
    field.nextElementSibling.textContent = message;
  }

  clearError(field) {
    field.classList.remove('error');
    field.nextElementSibling.textContent = '';
  }

  async handleSubmit(e) {
    e.preventDefault();
    
    // Validar todos los campos
    const fields = this.form.querySelectorAll('input, textarea');
    let isValid = true;
    
    fields.forEach(field => {
      if (!this.validateField(field)) {
        isValid = false;
      }
    });
    
    if (!isValid) return;
    
    // Mostrar estado de carga
    this.setLoadingState(true);
    
    try {
      // Simular envío (aquí integrarías con tu backend)
      await this.simulateSubmit();
      this.showSuccess();
      this.form.reset();
    } catch (error) {
      this.showError(this.form, 'Error al enviar el mensaje. Inténtalo de nuevo.');
    } finally {
      this.setLoadingState(false);
    }
  }

  setLoadingState(loading) {
    this.submitBtn.classList.toggle('loading', loading);
    this.submitBtn.disabled = loading;
  }

  async simulateSubmit() {
    return new Promise(resolve => setTimeout(resolve, 2000));
  }

  showSuccess() {
    // Crear notificación de éxito
    const notification = document.createElement('div');
    notification.className = 'notification success';
    notification.textContent = '¡Mensaje enviado correctamente!';
    document.body.appendChild(notification);
    
    gsap.fromTo(notification, 
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 0.5 }
    );
    
    setTimeout(() => {
      gsap.to(notification, {
        opacity: 0,
        y: -50,
        duration: 0.5,
        onComplete: () => notification.remove()
      });
    }, 3000);
  }
}

const contactForm = new ContactForm();`,
        explanation: "El formulario incluye validación en tiempo real, estados de carga y notificaciones. La validación mejora la experiencia del usuario al dar feedback inmediato.",
        tips: [
          "La validación en tiempo real mejora la UX",
          "Los estados de carga indican que la acción está en progreso",
          "Las notificaciones confirman acciones exitosas"
        ]
      },
      {
        id: 8,
        title: "Optimización y Responsividad",
        description: "Haremos el sitio completamente responsivo y optimizaremos el rendimiento.",
        code: `/* Media queries para responsividad */
@media (max-width: 768px) {
  .hero-container {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }
  
  .hero-title .name {
    font-size: 2.5rem;
  }
  
  .nav-menu {
    position: fixed;
    left: -100%;
    top: 70px;
    flex-direction: column;
    background-color: var(--background-color);
    width: 100%;
    text-align: center;
    transition: 0.3s;
    box-shadow: var(--shadow);
  }
  
  .nav-menu.active {
    left: 0;
  }
  
  .hamburger {
    display: block;
    cursor: pointer;
  }
  
  .projects-grid {
    grid-template-columns: 1fr;
  }
  
  .contact-container {
    grid-template-columns: 1fr;
  }
}

/* Optimizaciones de rendimiento */
.hero-image {
  will-change: transform;
}

.floating-card {
  will-change: transform;
}

.project-card {
  will-change: transform;
}

/* Lazy loading para imágenes */
img {
  loading: lazy;
}

/* Preload de fuentes críticas */
@font-face {
  font-family: 'Inter';
  font-display: swap;
  src: url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
}

// JavaScript para menú móvil
class MobileMenu {
  constructor() {
    this.hamburger = document.querySelector('.hamburger');
    this.navMenu = document.querySelector('.nav-menu');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.init();
  }

  init() {
    this.hamburger?.addEventListener('click', () => this.toggleMenu());
    
    this.navLinks.forEach(link => {
      link.addEventListener('click', () => this.closeMenu());
    });
  }

  toggleMenu() {
    this.navMenu.classList.toggle('active');
    this.hamburger.classList.toggle('active');
  }

  closeMenu() {
    this.navMenu.classList.remove('active');
    this.hamburger.classList.remove('active');
  }
}

const mobileMenu = new MobileMenu();

// Optimización de scroll
let ticking = false;

function updateScrollPosition() {
  const scrolled = window.pageYOffset;
  const navbar = document.querySelector('.navbar');
  
  if (scrolled > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  
  ticking = false;
}

function requestTick() {
  if (!ticking) {
    requestAnimationFrame(updateScrollPosition);
    ticking = true;
  }
}

window.addEventListener('scroll', requestTick);

// Intersection Observer para animaciones
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
    }
  });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
  observer.observe(section);
});`,
        explanation: "Implementamos media queries para responsividad, optimizaciones de rendimiento con will-change, y técnicas como Intersection Observer para mejorar la experiencia en dispositivos móviles.",
        tips: [
          "will-change optimiza las animaciones en GPU",
          "requestAnimationFrame mejora el rendimiento del scroll",
          "Intersection Observer es más eficiente que eventos de scroll"
        ]
      }
    ]
  },
  {
    id: "ecommerce-moderno",
    title: "E-commerce Moderno",
    description: "Desarrolla una tienda online completa con React, Node.js y MongoDB.",
    difficulty: "Avanzado",
    duration: "8-12 semanas",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    prerequisites: ["React intermedio", "Node.js básico", "Bases de datos", "APIs REST"],
    learningObjectives: [
      "Arquitectura de aplicaciones full-stack",
      "Gestión de estado con Redux",
      "Autenticación y autorización",
      "Integración de pagos",
      "Optimización de rendimiento"
    ],
    steps: [
      {
        id: 1,
        title: "Configuración del Proyecto",
        description: "Configuraremos el entorno de desarrollo y la estructura del proyecto.",
        code: `// Estructura del proyecto
ecommerce-app/
├── client/                 # Frontend React
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/         # Redux store
│   │   ├── services/      # API calls
│   │   └── utils/
│   └── package.json
├── server/                # Backend Node.js
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── package.json
└── README.md

// package.json del cliente
{
  "name": "ecommerce-client",
  "version": "1.0.0",
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.8.0",
    "@reduxjs/toolkit": "^1.9.0",
    "react-redux": "^8.0.0",
    "axios": "^1.3.0",
    "@stripe/stripe-js": "^1.46.0",
    "react-hot-toast": "^2.4.0",
    "tailwindcss": "^3.2.0"
  }
}

// package.json del servidor
{
  "name": "ecommerce-server",
  "version": "1.0.0",
  "dependencies": {
    "express": "^4.18.0",
    "mongoose": "^6.8.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.0",
    "stripe": "^11.1.0",
    "cors": "^2.8.5",
    "dotenv": "^16.0.0",
    "multer": "^1.4.5",
    "cloudinary": "^1.33.0"
  }
}`,
        explanation: "Establecemos una arquitectura clara separando frontend y backend. Usamos las mejores herramientas para cada parte: React con Redux para el frontend y Express con MongoDB para el backend.",
        tips: [
          "Separa claramente frontend y backend desde el inicio",
          "Usa herramientas modernas como Redux Toolkit",
          "Configura variables de entorno para datos sensibles"
        ]
      },
      {
        id: 2,
        title: "Configuración del Backend",
        description: "Configuraremos el servidor Express y la conexión a MongoDB.",
        code: `// server/index.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Conectado a MongoDB'))
.catch(err => console.error('❌ Error conectando a MongoDB:', err));

// Rutas
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/users', require('./routes/users'));

app.listen(PORT, () => {
  console.log(\`🚀 Servidor corriendo en puerto \${PORT}\`);
});

// server/models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'El email es obligatorio'],
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: [true, 'La contraseña es obligatoria'],
    minlength: 6
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  avatar: String,
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  }
}, {
  timestamps: true
});

// Hash password antes de guardar
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Método para comparar contraseñas
userSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);`,
        explanation: "Configuramos el servidor Express con middleware esencial y creamos el modelo de usuario con validaciones y encriptación de contraseñas.",
        tips: [
          "Usa variables de entorno para datos sensibles",
          "Siempre encripta las contraseñas antes de guardarlas",
          "Implementa validaciones tanto en frontend como backend"
        ]
      }
    ]
  },
  {
    id: "fitness-app",
    title: "App de Fitness",
    description: "Desarrolla una aplicación móvil para seguimiento de ejercicios con React Native.",
    difficulty: "Intermedio",
    duration: "6-8 semanas",
    technologies: ["React Native", "Firebase", "Redux", "Charts"],
    prerequisites: ["React básico", "JavaScript ES6+", "Conceptos de móvil"],
    learningObjectives: [
      "Desarrollo móvil con React Native",
      "Integración con Firebase",
      "Gestión de estado móvil",
      "Gráficos y visualización de datos",
      "Notificaciones push"
    ],
    steps: [
      {
        id: 1,
        title: "Configuración del Proyecto React Native",
        description: "Configuraremos el entorno de desarrollo y la estructura del proyecto móvil.",
        code: `// Instalación y configuración inicial
npx react-native init FitnessApp
cd FitnessApp

// Instalar dependencias principales
npm install @react-navigation/native @react-navigation/bottom-tabs
npm install react-native-screens react-native-safe-area-context
npm install @reduxjs/toolkit react-redux
npm install @react-native-firebase/app @react-native-firebase/auth
npm install react-native-chart-kit react-native-svg
npm install react-native-vector-icons

// App.js - Configuración principal
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { store } from './src/store/store';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import WorkoutScreen from './src/screens/WorkoutScreen';
import ProgressScreen from './src/screens/ProgressScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const App = () => {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              
              switch (route.name) {
                case 'Home':
                  iconName = 'home';
                  break;
                case 'Workout':
                  iconName = 'fitness-center';
                  break;
                case 'Progress':
                  iconName = 'trending-up';
                  break;
                case 'Profile':
                  iconName = 'person';
                  break;
              }
              
              return <Icon name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#FF6B6B',
            tabBarInactiveTintColor: 'gray',
            headerShown: false,
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Workout" component={WorkoutScreen} />
          <Tab.Screen name="Progress" component={ProgressScreen} />
          <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </Provider>
  );
};

export default App;`,
        explanation: "Configuramos React Native con navegación por pestañas, Redux para el estado global y la estructura básica de la aplicación de fitness.",
        tips: [
          "React Navigation es esencial para apps móviles",
          "Usa iconos vectoriales para mejor rendimiento",
          "Configura Redux desde el inicio para manejar el estado"
        ]
      }
    ]
  }
];

export default projectGuides;