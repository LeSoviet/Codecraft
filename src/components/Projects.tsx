import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink, Code, Smartphone, Globe, Database } from "lucide-react";
import ProjectGuide from './ProjectGuide';
import projectGuides from '@/data/projectGuides';

const projects = [
  {
    id: "portfolio-interactivo",
    title: "E-commerce Moderno",
    description: "Tienda online completa con React, Node.js y MongoDB. Incluye carrito de compras, pagos y panel de administración.",
    image: "/ecommerce-project.svg",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    difficulty: "Avanzado",
    duration: "8-10 semanas",
    icon: <Globe className="w-6 h-6" />,
    category: "Full Stack",
    featured: true
  },
  {
    id: "fitness-app",
    title: "App de Fitness",
    description: "Aplicación móvil para seguimiento de ejercicios y nutrición con React Native y Firebase.",
    image: "/fitness-app.svg",
    technologies: ["React Native", "Firebase", "Redux", "Charts"],
    difficulty: "Intermedio",
    duration: "6-8 semanas",
    icon: <Smartphone className="w-6 h-6" />,
    category: "Mobile",
    featured: false
  },
  {
    id: "dashboard-analytics",
    title: "Dashboard Analytics",
    description: "Panel de control con visualización de datos en tiempo real usando D3.js y WebSockets.",
    image: "/dashboard-analytics.svg",
    technologies: ["Vue.js", "D3.js", "WebSockets", "Express"],
    difficulty: "Avanzado",
    duration: "7-9 semanas",
    icon: <Database className="w-6 h-6" />,
    category: "Data Viz",
    featured: true
  },
  {
    id: "api-rest-completa",
    title: "API REST Completa",
    description: "Backend robusto con autenticación, validaciones y documentación automática con Swagger.",
    image: "/api-rest.svg",
    technologies: ["Node.js", "Express", "PostgreSQL", "JWT"],
    difficulty: "Intermedio",
    duration: "4-6 semanas",
    icon: <Code className="w-6 h-6" />,
    category: "Backend",
    featured: false
  },
  {
    id: "ecommerce-moderno",
    title: "Portfolio Interactivo",
    description: "Sitio web personal con animaciones avanzadas y optimización SEO usando Next.js.",
    image: "/portfolio-interactive.svg",
    technologies: ["Next.js", "Framer Motion", "Tailwind", "MDX"],
    difficulty: "Principiante",
    duration: "3-4 semanas",
    icon: <Globe className="w-6 h-6" />,
    category: "Frontend",
    featured: false
  },
  {
    id: "chat-tiempo-real",
    title: "Chat en Tiempo Real",
    description: "Aplicación de mensajería instantánea con salas, notificaciones y compartir archivos.",
    image: "/chat-realtime.svg",
    technologies: ["Socket.io", "React", "Node.js", "Redis"],
    difficulty: "Avanzado",
    duration: "6-8 semanas",
    icon: <Code className="w-6 h-6" />,
    category: "Real-time",
    featured: true
  }
];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Principiante":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
    case "Intermedio":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
    case "Avanzado":
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
  }
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const handleStartProject = (projectId: string) => {
    setSelectedProject(projectId);
  };

  const handleBackToProjects = () => {
    setSelectedProject(null);
  };

  // Si hay un proyecto seleccionado, mostrar la guía
  if (selectedProject) {
    const projectGuide = projectGuides.find(guide => guide.id === selectedProject);
    if (projectGuide) {
      return <ProjectGuide project={projectGuide} onBack={handleBackToProjects} />;
    }
  }

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Proyectos{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Reales
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Construye aplicaciones del mundo real que puedes agregar a tu portafolio. 
            Cada proyecto incluye código base, guías paso a paso y mejores prácticas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <Card key={index} className={`group hover:shadow-lg transition-all duration-300 border-0 overflow-hidden ${
              project.featured 
                ? 'bg-gradient-to-br from-primary/5 to-accent/5 ring-1 ring-primary/10' 
                : 'bg-card/50 backdrop-blur-sm'
            }`}>
              {project.featured && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge className="bg-gradient-to-r from-primary to-accent border-0">
                    Destacado
                  </Badge>
                </div>
              )}
              
              <div className="relative h-48 bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                <div className="text-primary/60 group-hover:text-primary transition-colors">
                  {project.icon}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="outline" className="text-xs">
                    {project.category}
                  </Badge>
                  <Badge className={`text-xs ${getDifficultyColor(project.difficulty)}`}>
                    {project.difficulty}
                  </Badge>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>⏱️ {project.duration}</span>
                </div>
                
                <div className="flex gap-2 pt-2">
                  <Button 
                    size="sm" 
                    className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90"
                    onClick={() => handleStartProject(project.id)}
                  >
                    <Code className="w-4 h-4 mr-2" />
                    Comenzar
                  </Button>
                  <Button size="sm" variant="outline" className="px-3">
                    <Github className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="px-3">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="bg-background/50 backdrop-blur-sm">
            Ver Todos los Proyectos
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;