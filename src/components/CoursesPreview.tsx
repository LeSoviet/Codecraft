import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Star, Users, ArrowRight } from "lucide-react";

const courses = [
  {
    title: "Frontend React - E-commerce Completo",
    description: "Construye una tienda online completa con React, desde componentes básicos hasta pagos integrados.",
    level: "Intermedio",
    duration: "8 semanas",
    students: 234,
    rating: 4.8,
    tasks: 45,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop&auto=format"
  },
  {
    title: "Backend Node.js - API REST",
    description: "Desarrolla APIs robustas con Node.js, Express, MongoDB y autenticación JWT.",
    level: "Intermedio",
    duration: "6 semanas", 
    students: 189,
    rating: 4.9,
    tasks: 38,
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop&auto=format"
  },
  {
    title: "Fullstack MERN - Red Social",
    description: "Crea una red social completa combinando React, Node.js, MongoDB y funciones en tiempo real.",
    level: "Avanzado",
    duration: "12 semanas",
    students: 156,
    rating: 4.7,
    tasks: 72,
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop&auto=format"
  }
];

const CoursesPreview = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Cursos{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Destacados
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Proyectos reales generados por IA donde aprenderás construyendo aplicaciones que funcionan.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {courses.map((course, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden border-0 bg-gradient-to-br from-card to-card/50">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-background/90">
                    {course.level}
                  </Badge>
                </div>
              </div>
              
              <CardHeader className="space-y-3">
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {course.title}
                </CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {course.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{course.students}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{course.rating}</span>
                    <span className="text-sm text-muted-foreground">({course.tasks} tareas)</span>
                  </div>
                </div>

                <Button className="w-full group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all">
                  Ver Curso
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg" className="px-8">
            Ver Todos los Cursos
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CoursesPreview;