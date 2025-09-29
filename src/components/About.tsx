import { Award, GraduationCap, Target } from "lucide-react";

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Sobre Fidel Viana
          </h2>
          
          <div className="bg-card rounded-lg shadow-lg p-8 mb-8 border border-border">
            <p className="text-lg text-card-foreground leading-relaxed mb-6">
              Fidel Viana é consultor e empresário com foco em consultoria financeira e gestão empresarial, 
              possuindo forte afinidade com psicologia financeira.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="flex flex-col items-center text-center p-6 bg-secondary rounded-lg transition-smooth hover:shadow-md">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                  <GraduationCap className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Formação acadêmica</h3>
                <p className="text-sm text-muted-foreground">
                  Graduado em economia pela Universidade Federal do Ceará, Campus Sobral
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-6 bg-secondary rounded-lg transition-smooth hover:shadow-md">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                  <Award className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Especialização</h3>
                <p className="text-sm text-muted-foreground">
                  Especialista em planejamento financeiro familiar pela Galícia Educação
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-6 bg-secondary rounded-lg transition-smooth hover:shadow-md">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                  <Target className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Mestrado em andamento</h3>
                <p className="text-sm text-muted-foreground">
                  Administração e controladoria com ênfase em gestão cultural pelo PPAC - UFC | Itaú Cultural
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
