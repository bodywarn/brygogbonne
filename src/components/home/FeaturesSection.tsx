import { Leaf, Truck, Award, Heart } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: '100% Økologisk',
    description: 'Alle vores bønner er certificeret økologiske og dyrket uden pesticider.',
  },
  {
    icon: Truck,
    title: 'Gratis Levering',
    description: 'Gratis levering på alle ordrer over 300 kr. direkte til din dør.',
  },
  {
    icon: Award,
    title: 'Premium Kvalitet',
    description: 'Håndplukket og friskristet kaffe fra verdens bedste plantager.',
  },
  {
    icon: Heart,
    title: 'Bæredygtigt',
    description: 'Vi støtter fair trade og bæredygtige dyrkningsmetoder.',
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 bg-secondary/50">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Hvorfor Vælge Os
          </span>
          <h2 className="font-serif text-4xl font-bold text-foreground mt-2">
            Kvalitet I Hver Kop
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="text-center p-6 rounded-xl bg-background shadow-soft hover:shadow-medium transition-shadow duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                <feature.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
