import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import ExtendedCourseViewer from "@/components/ExtendedCourseViewer";
import { extendedCourses, ExtendedCourse } from "@/data/extendedCourses";
import { Book, Clock, Target, Users, ArrowRight } from "lucide-react";

const Learn = () => {
  const [selectedCourse, setSelectedCourse] = useState<ExtendedCourse | null>(null);

  const handleSelectCourse = (course: ExtendedCourse) => {
    setSelectedCourse(course);
  };

  const handleBackToCourses = () => {
    setSelectedCourse(null);
  };

  if (selectedCourse) {
    return (
      <ExtendedCourseViewer 
        course={selectedCourse} 
        onBack={handleBackToCourses} 
      />
    );
  }

  // Group courses by phase
  const coursesByPhase = extendedCourses.reduce((acc, course) => {
    const phase = course.phase;
    if (!acc[phase]) {
      acc[phase] = [];
    }
    acc[phase].push(course);
    return acc;
  }, {} as Record<string, ExtendedCourse[]>);

  const getPhaseDescription = (phase: string) => {
    switch (phase) {
      case "FASE 1: LOS FUNDAMENTOS":
        return "Construye una base sólida en desarrollo web. Estos cursos te darán las habilidades esenciales que todo desarrollador necesita.";
      case "RUTA A: FRONTEND DEVELOPER":
        return "Especialízate en crear interfaces de usuario increíbles. Conviértete en el arquitecto de la experiencia del usuario.";
      case "RUTA B: BACKEND DEVELOPER":
        return "Domina el lado del servidor. Aprende a crear APIs robustas y manejar datos de forma eficiente.";
      default:
        return "Cursos especializados para llevar tus habilidades al siguiente nivel.";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Ruta de Aprendizaje Completa
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Desde cero hasta convertirte en un desarrollador profesional. Cursos estructurados, 
            proyectos reales y una comunidad que te apoya en cada paso.
          </p>
        </div>

        {/* Course Phases */}
        {Object.entries(coursesByPhase).map(([phase, courses]) => (
          <div key={phase} className="mb-12">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">{phase}</h2>
              <p className="text-muted-foreground">{getPhaseDescription(phase)}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <Card key={course.id} className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/50"
                      onClick={() => handleSelectCourse(course)}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2 group-hover:text-primary transition-colors">
                          {course.title}
                        </CardTitle>
                        <CardDescription className="text-sm">
                          {course.description}
                        </CardDescription>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="space-y-4">
                      {/* Course Stats */}
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Book className="h-4 w-4" />
                          <span>{course.modules.length} módulos</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Target className="h-4 w-4" />
                          <span>{course.level}</span>
                        </div>
                      </div>
                      
                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {course.technologies.slice(0, 4).map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                        {course.technologies.length > 4 && (
                          <Badge variant="outline" className="text-xs">
                            +{course.technologies.length - 4} más
                          </Badge>
                        )}
                      </div>
                      
                      {/* Prerequisites */}
                      {course.prerequisites.length > 0 && (
                        <div className="text-xs text-muted-foreground">
                          <span className="font-medium">Requisitos:</span> {course.prerequisites.join(", ")}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
        
        {/* Call to Action */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-primary/10 to-blue-600/10 rounded-lg border">
          <h3 className="text-2xl font-bold mb-4">¿Listo para comenzar tu viaje?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Cada curso está diseñado para llevarte paso a paso desde los conceptos básicos 
            hasta proyectos profesionales. ¡Elige tu primer curso y comienza hoy!
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>+1,000 estudiantes</span>
            </div>
            <div className="flex items-center gap-1">
              <Target className="h-4 w-4" />
              <span>Proyectos reales</span>
            </div>
            <div className="flex items-center gap-1">
              <Book className="h-4 w-4" />
              <span>Contenido actualizado</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Learn;