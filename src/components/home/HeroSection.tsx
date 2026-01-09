import { Link } from 'react-router-dom';
import { ArrowRight, Coffee } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center hero-gradient overflow-hidden">
      <div className="absolute inset-0 coffee-pattern opacity-30" />
      
      <div className="absolute top-20 right-20 animate-float opacity-20">
        <Coffee className="h-24 w-24 text-primary-foreground" />
      </div>
      <div className="absolute bottom-32 left-20 animate-float opacity-15" style={{ animationDelay: '1s' }}>
        <Coffee className="h-16 w-16 text-primary-foreground" />
      </div>
      
      <div className="container relative z-10">
        <div className="max-w-2xl animate-slide-up">
          <span className="inline-block px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground/90 text-sm font-medium mb-6 backdrop-blur-sm">
            🌿 100% Økologisk & Bæredygtig Kaffe
          </span>
          
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-primary-foreground leading-tight mb-6">
            Den Perfekte
            <br />
            <span className="text-coffee-gold">Kop Kaffe</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-lg">
            Oplev vores håndplukkede kaffebønner fra verdens bedste plantager. 
            Ristet med passion, leveret med kærlighed.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/produkter">
              <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-strong group">
                Se Vores Udvalg
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/om-os">
              <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-strong group">
                Lær os og kende
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
