import { 
  TrendingUp, 
  Calculator, 
  FileText, 
  Target, 
  Briefcase, 
  Users, 
  Presentation 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: TrendingUp,
      title: "Consultoria financeira",
      description: "Análise completa da saúde financeira do seu negócio com estratégias personalizadas para otimização de resultados.",
    },
    {
      icon: Calculator,
      title: "Contabilidade",
      description: "Gestão contábil completa e eficiente, garantindo conformidade fiscal e organização financeira.",
    },
    {
      icon: FileText,
      title: "BPO financeiro",
      description: "Terceirização de processos financeiros com foco em eficiência operacional e redução de custos.",
    },
    {
      icon: Target,
      title: "Planejamento estratégico",
      description: "Desenvolvimento de estratégias empresariais alinhadas aos objetivos de crescimento do seu negócio.",
    },
    {
      icon: Briefcase,
      title: "Plano de negócios",
      description: "Elaboração de planos de negócios estruturados para viabilizar projetos e atrair investimentos.",
    },
    {
      icon: Users,
      title: "Treinamentos empresarial",
      description: "Capacitação de equipes em gestão financeira e processos empresariais para melhor desempenho.",
    },
    {
      icon: Presentation,
      title: "Palestras",
      description: "Palestras inspiradoras sobre gestão empresarial, finanças e desenvolvimento profissional.",
    },
  ];

  return (
    <section id="servicos" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
            Serviços
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Soluções completas em gestão empresarial para impulsionar o crescimento e a sustentabilidade do seu negócio
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card 
                  key={index} 
                  className="border-border hover:shadow-lg transition-smooth group cursor-pointer"
                >
                  <CardContent className="p-6">
                    <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth">
                      <Icon className="h-7 w-7 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-card-foreground">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
