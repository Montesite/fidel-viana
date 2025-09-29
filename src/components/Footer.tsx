import { Instagram, Linkedin, Mail, Phone } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-accent text-accent-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center p-3">
                <img src={logo} alt="Fidel Viana Gestão Empresarial" className="h-full w-full object-contain" />
              </div>
              <span className="font-semibold text-lg">Fidel Viana</span>
            </div>
            <p className="text-accent-foreground/80 mb-4">
              Projetando dados, materializando soluções
            </p>
            <p className="text-sm text-accent-foreground/70">
              CNPJ: 59.054.047/0001-80
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contato</h3>
            <div className="space-y-2">
              <a 
                href="https://wa.me/5588996957808" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-accent-foreground/80 hover:text-accent-foreground transition-smooth"
              >
                <Phone className="h-4 w-4" />
                <span>(88) 99695-7808</span>
              </a>
              <a 
                href="mailto:fidel.voler@gmail.com"
                className="flex items-center space-x-2 text-accent-foreground/80 hover:text-accent-foreground transition-smooth"
              >
                <Mail className="h-4 w-4" />
                <span>fidel.voler@gmail.com</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Redes sociais</h3>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/fidelviana/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-accent-foreground/10 rounded-full flex items-center justify-center hover:bg-accent-foreground/20 transition-smooth"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/fidelviana33/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-accent-foreground/10 rounded-full flex items-center justify-center hover:bg-accent-foreground/20 transition-smooth"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-accent-foreground/20 pt-8 text-center">
          <p className="text-sm text-accent-foreground/70">
            © {currentYear} Fidel Viana - Gestão Empresarial. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
