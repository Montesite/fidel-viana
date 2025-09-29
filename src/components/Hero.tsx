import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBackground from "@/assets/hero-bg-new.jpg";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contato");
    if (element) {
      const offset = 128;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-32">
      <div className="absolute inset-0 -z-10">
        <img 
          src={heroBackground} 
          alt="Ambiente de trabalho com análise de dados financeiros" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-primary/30 to-primary/25" />
      </div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm rounded-2xl -m-8"></div>
          <div className="relative z-10 p-8">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in">
            Fidel Viana - Gestão Empresarial
          </h1>
          <h2 className="text-xl md:text-2xl text-primary-foreground/90 mb-8 animate-fade-in font-light">
            Consultoria especializada em gestão empresarial e planejamento financeiro para impulsionar o crescimento do seu negócio
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 animate-fade-in font-medium italic">
            Projetando dados, materializando soluções
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Button 
              variant="hero" 
              size="lg"
              onClick={scrollToContact}
              className="text-base"
            >
              Solicitar consultoria
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              asChild
              variant="hero" 
              size="lg"
              className="text-base"
            >
              <a href="https://wa.me/5588996957808" target="_blank" rel="noopener noreferrer">
                Falar no WhatsApp
              </a>
            </Button>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
