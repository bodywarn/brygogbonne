import { Layout } from '@/components/layout/Layout';
import { Coffee, Heart, Leaf, Award } from 'lucide-react';

export default function About() {
  return (
    <Layout>
      <section className="bg-secondary/50 py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Om Bryg & Bønne
            </h1>
            <p className="text-lg text-muted-foreground">
              Vi er passionerede kaffenørder med en mission om at bringe den bedste 
              kaffe fra verdens mest eksotiske plantager direkte til din kop.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Vores Historie
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                Fra Passion til Perfektion
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Bryg & Bønne startede i 2015 med en simpel drøm: at dele vores 
                  passion for exceptionel kaffe med Danmark. Vi troede på, at alle 
                  fortjener at opleve den perfekte kop kaffe hver morgen.
                </p>
                <p>
                  I dag arbejder vi direkte med små, familieejede plantager i 
                  Etiopien, Colombia, og Guatemala. Vi besøger vores partnere 
                  regelmæssigt for at sikre de bedste forhold for både bønderne 
                  og bønnerne.
                </p>
                <p>
                  Hver eneste bønne bliver håndplukket, omhyggeligt forarbejdet 
                  og ristet i vores eget risteri i København. Vi tror på 
                  transparens, kvalitet og bæredygtighed i alt hvad vi gør.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Coffee className="h-32 w-32 text-primary/30" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary/50">
        <div className="container">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Vores Værdier
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">
              Det Vi Tror På
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background p-8 rounded-xl shadow-soft text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                <Leaf className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                Bæredygtighed
              </h3>
              <p className="text-muted-foreground">
                Vi arbejder kun med certificerede økologiske producenter og 
                bruger miljøvenlig emballage.
              </p>
            </div>

            <div className="bg-background p-8 rounded-xl shadow-soft text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                <Heart className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                Fair Trade
              </h3>
              <p className="text-muted-foreground">
                Vores bønder får en fair pris for deres arbejde, og vi støtter 
                lokalsamfund i kaffedyrkende regioner.
              </p>
            </div>

            <div className="bg-background p-8 rounded-xl shadow-soft text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                <Award className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                Kvalitet
              </h3>
              <p className="text-muted-foreground">
                Vi kompromitterer aldrig på kvaliteten. Hver batch testes og 
                godkendes før den sendes til dig.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
