import { MapPin, Phone, Mail, Clock, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contato" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
            Contato
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Entre em contato conosco e descubra como podemos ajudar sua empresa a alcançar novos patamares
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-card rounded-lg shadow-md p-6 border border-border">
                <h3 className="text-xl font-semibold mb-6 text-card-foreground">
                  Informações de contato
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-card-foreground">Endereço</p>
                      <p className="text-muted-foreground">Rua Dr. Omar Paiva, 353</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Phone className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-card-foreground">Telefone</p>
                      <a 
                        href="https://wa.me/5588996957808" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-smooth"
                      >
                        (88) 99695-7808
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Mail className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-card-foreground">E-mail</p>
                      <a 
                        href="mailto:fidel.voler@gmail.com"
                        className="text-muted-foreground hover:text-primary transition-smooth break-all"
                      >
                        fidel.voler@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-card-foreground">Horário de funcionamento</p>
                      <p className="text-muted-foreground">Segunda à sexta - 08:00 às 17:00</p>
                      <p className="text-muted-foreground">Sábado - 08:00 às 12:00</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-border">
                  <p className="font-medium text-card-foreground mb-3">Redes sociais</p>
                  <div className="flex gap-3">
                    <Button asChild variant="secondary" size="icon">
                      <a 
                        href="https://www.instagram.com/fidelviana/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                      >
                        <Instagram className="h-5 w-5" />
                      </a>
                    </Button>
                    <Button asChild variant="secondary" size="icon">
                      <a 
                        href="https://www.linkedin.com/in/fidelviana33/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="h-5 w-5" />
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="mt-6">
                  <Button asChild variant="default" className="w-full" size="lg">
                    <a href="https://wa.me/5588996957808" target="_blank" rel="noopener noreferrer">
                      Falar no WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg shadow-md overflow-hidden border border-border h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3957.234!2d-41.092250!3d-3.567083!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zM8KwMzQnMDEuNSJTIDQxwrAwNSczMi4xIlc!5e0!3m2!1spt-BR!2sbr!4v1234567890123!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Fidel Viana Gestão Empresarial"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
