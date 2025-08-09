import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Code2, CheckCircle, Rocket } from "lucide-react";

const steps = [
  {
    icon: Lightbulb,
    title: "1. IA Genera el Proyecto",
    description: "Nuestra IA crea un proyecto real y completo adaptado a tu nivel, con todas las especificaciones técnicas necesarias.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Code2,
    title: "2. Recibe Tareas Específicas",
    description: "Obtienes retos diarios y semanales como en un trabajo real: desarrollar componentes, APIs, funcionalidades específicas.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: CheckCircle,
    title: "3. Tutorial Paso a Paso",
    description: "Cada tarea incluye teoría macro, explicaciones detalladas y guías paso a paso para completar exitosamente.",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Rocket,
    title: "4. Proyecto Completado",
    description: "Al final tienes un proyecto real funcionando que puedes agregar a tu portafolio y usar como referencia profesional.",
    color: "from-orange-500 to-red-500"
  }
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Cómo{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              funciona?
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Una metodología única que simula la experiencia de desarrollo en un entorno laboral real.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="h-full border-0 bg-gradient-to-br from-card to-card/50 hover:shadow-lg transition-all duration-300">
                <CardHeader className="text-center">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${step.color} p-3 mx-auto mb-4`}>
                    <step.icon className="w-full h-full text-white" />
                  </div>
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-base leading-relaxed">
                    {step.description}
                  </CardDescription>
                </CardContent>
              </Card>
              
              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary to-accent opacity-30" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;