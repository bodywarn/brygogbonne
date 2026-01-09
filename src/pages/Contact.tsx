import { useState } from 'react';
import { z } from 'zod';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

const contactSchema = z.object({
  name: z.string().min(2, 'Navn skal være mindst 2 tegn').max(100),
  email: z.string().email('Ugyldig email').max(255),
  message: z.string().min(10, 'Besked skal være mindst 10 tegn').max(1000),
});

export default function Contact() {
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = contactSchema.safeParse({ name, email, message });
    if (!result.success) {
      toast.error(result.error.errors[0].message);
      return;
    }

    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success('Tak for din besked! Vi vender tilbage hurtigst muligt.');
    setName('');
    setEmail('');
    setMessage('');
    setIsLoading(false);
  };

  return (
    <Layout>
      <section className="bg-secondary/50 py-16">
        <div className="container">
          <div className="max-w-2xl">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Kontakt Os
            </h1>
            <p className="text-lg text-muted-foreground">
              Har du spørgsmål? Vi vil meget gerne høre fra dig.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="shadow-soft border-0">
              <CardHeader>
                <CardTitle className="font-serif">Send Os En Besked</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Navn</Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dit navn"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="din@email.dk"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Besked</Label>
                    <Textarea
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Skriv din besked her..."
                      rows={5}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full btn-coffee" disabled={isLoading}>
                    {isLoading ? 'Sender...' : (
                      <>
                        Send Besked
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
                  Kontaktinformation
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Adresse</h4>
                      <p className="text-muted-foreground">
                        Kaffegade 42<br />
                        1000 København K
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Telefon</h4>
                      <p className="text-muted-foreground">+45 12 34 56 78</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Email</h4>
                      <p className="text-muted-foreground">hej@brygogbonne.dk</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
                  Åbningstider
                </h3>
                <div className="space-y-2 text-muted-foreground">
                  <p>Mandag - Fredag: 08:00 - 18:00</p>
                  <p>Lørdag: 09:00 - 16:00</p>
                  <p>Søndag: Lukket</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
