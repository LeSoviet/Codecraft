import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "Gratuito",
    price: "0",
    description: "Perfecto para comenzar tu journey de programación",
    features: [
      "1 proyecto básico",
      "Teoría fundamental",
      "Comunidad de Discord",
      "Progreso básico"
    ],
    buttonText: "Comenzar Gratis",
    popular: false
  },
  {
    name: "Pro",
    price: "19",
    description: "Para desarrolladores serios que quieren crecer rápido",
    features: [
      "Proyectos ilimitados",
      "Retos diarios personalizados",
      "Mentoría IA avanzada",
      "Certificados verificables",
      "Acceso a comunidad premium",
      "Soporte prioritario"
    ],
    buttonText: "Comenzar Prueba Gratuita",
    popular: true
  },
  {
    name: "Team",
    price: "49",
    description: "Ideal para equipos y empresas que capacitan desarrolladores",
    features: [
      "Todo en Pro",
      "Dashboard para equipos",
      "Analytics de progreso",
      "Proyectos corporativos",
      "Integración con GitHub",
      "Manager dedicado"
    ],
    buttonText: "Contactar Ventas",
    popular: false
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Planes{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Flexibles
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Elige el plan que mejor se adapte a tus objetivos de aprendizaje y presupuesto.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative overflow-hidden border-0 ${
              plan.popular 
                ? 'bg-gradient-to-br from-primary/10 to-accent/10 ring-2 ring-primary/20' 
                : 'bg-gradient-to-br from-card to-card/50'
            }`}>
              {plan.popular && (
                <div className="absolute top-0 right-0">
                  <Badge className="bg-gradient-to-r from-primary to-accent border-0 rounded-tl-none rounded-br-none px-6 py-2">
                    <Star className="w-3 h-3 mr-1" />
                    Más Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <div className="mb-4">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="text-muted-foreground">/mes</span>
                </div>
                <CardDescription className="text-base">
                  {plan.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-primary to-accent hover:opacity-90' 
                      : ''
                  }`}
                  variant={plan.popular ? "default" : "outline"}
                  size="lg"
                >
                  {plan.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            Todos los planes incluyen 7 días de prueba gratuita • Sin compromisos a largo plazo
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;