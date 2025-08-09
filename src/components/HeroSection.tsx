import { Button } from "@/components/ui/button";
import { Play, Star, Users, Trophy } from "lucide-react";
import heroImage from "@/assets/hero-learning.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
      
      {/* Hero content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 py-2 text-sm font-medium">
                <Star className="h-4 w-4 text-primary" />
                <span>Plataforma de Cursos IA</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Aprende a programar con{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  proyectos reales
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-lg">
                Cursos prácticos donde la IA te genera proyectos reales y tú completas tareas como en un trabajo real. 
                Teoría + Práctica + Retos diarios.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-lg px-8"
                onClick={() => window.location.href = '/learn'}
              >
                <Play className="mr-2 h-5 w-5" />
                Comenzar Ahora
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8">
                Ver Demo
              </Button>
            </div>

            <div className="flex items-center space-x-8 pt-8">
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">+1,000 estudiantes</span>
              </div>
              <div className="flex items-center space-x-2">
                <Trophy className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium">50+ proyectos</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <img
                src={heroImage}
                alt="Plataforma de aprendizaje"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-accent to-primary rounded-full opacity-20 blur-xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-full opacity-20 blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;