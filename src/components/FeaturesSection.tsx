import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Code, Target, Zap, Users, Trophy } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "IA Generativa",
    description: "La IA crea proyectos únicos y realistas adaptados a tu nivel de aprendizaje."
  },
  {
    icon: Code,
    title: "Proyectos Reales",
    description: "Desarrolla aplicaciones completas que podrías encontrar en el mundo laboral."
  },
  {
    icon: Target,
    title: "Retos Diarios",
    description: "Tareas específicas que simulan un entorno de trabajo real con deadlines."
  },
  {
    icon: Zap,
    title: "Aprendizaje Práctico",
    description: "Combina teoría esencial con práctica intensiva para un aprendizaje efectivo."
  },
  {
    icon: Users,
    title: "Comunidad Activa",
    description: "Conecta con otros desarrolladores y comparte tu progreso."
  },
  {
    icon: Trophy,
    title: "Certificaciones",
    description: "Obtén certificados verificables al completar proyectos y cursos."
  }
];

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Por qué elegir{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              CodeCraft?
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Una metodología revolucionaria que combina IA, proyectos reales y mentorización para acelerar tu aprendizaje.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="relative group hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-card to-card/50">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent p-2.5 mb-4">
                  <feature.icon className="w-full h-full text-white" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;