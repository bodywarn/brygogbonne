import { Link } from 'react-router-dom';
import { Coffee, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-primary-foreground/10">
                <Coffee className="h-6 w-6" />
              </div>
              <span className="font-serif text-xl font-semibold">
                Bryg & Bønne
              </span>
            </div>
            <p className="text-sm text-primary-foreground/80 max-w-xs">
              Kvalitetskaffe fra verdens bedste bønner, ristet med passion i hjertet af Danmark.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-semibold mb-4">Hurtige Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/produkter" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Produkter
                </Link>
              </li>
              <li>
                <Link to="/om-os" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Om Os
                </Link>
              </li>
              <li>
                <Link to="/kontakt" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold mb-4">Kontakt</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-primary-foreground/80">
                <MapPin className="h-4 w-4" />
                Kaffegade 42, 1000 København
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/80">
                <Phone className="h-4 w-4" />
                +45 12 34 56 78
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/80">
                <Mail className="h-4 w-4" />
                hej@brygogbonne.dk
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold mb-4">Følg Os</h4>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Bryg & Bønne. Alle rettigheder forbeholdes.</p>
        </div>
      </div>
    </footer>
  );
}
