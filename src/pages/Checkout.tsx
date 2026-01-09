import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { CheckCircle } from 'lucide-react';

const checkoutSchema = z.object({
  name: z.string().min(2, 'Navn skal være mindst 2 tegn'),
  email: z.string().email('Ugyldig email'),
  phone: z.string().min(8, 'Telefonnummer skal være mindst 8 cifre'),
  address: z.string().min(5, 'Adresse skal være mindst 5 tegn'),
});

export default function Checkout() {
  const [isLoading, setIsLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState<string>('');
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const deliveryFee = totalPrice >= 300 ? 0 : 49;
  const finalTotal = totalPrice + deliveryFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = checkoutSchema.safeParse({ name, email, phone, address });
    if (!result.success) {
      toast.error(result.error.errors[0].message);
      return;
    }

    if (items.length === 0) {
      toast.error('Din kurv er tom');
      return;
    }

    setIsLoading(true);

    try {
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user?.id,
          customer_name: name,
          customer_email: email,
          customer_phone: phone,
          delivery_address: address,
          total_amount: finalTotal,
          notes: notes || null,
          status: 'pending',
        })
        .select()
        .single();

      if (orderError) throw orderError;

      const orderItems = items.map(item => ({
        order_id: order.id,
        product_id: item.id,
        product_name: item.name,
        quantity: item.quantity,
        unit_price: item.price,
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      setOrderId(order.id);
      setOrderComplete(true);
      clearCart();
      toast.success('Din ordre er modtaget!');
    } catch (error) {
      console.error('Fejl ved oprettelse af ordre:', error);
      toast.error('Der opstod en fejl. Prøv igen.');
    } finally {
      setIsLoading(false);
    }
  };

  if (orderComplete) {
    return (
      <Layout>
        <div className="container py-20">
          <div className="max-w-md mx-auto text-center">
            <div className="p-6 rounded-full bg-green-100 w-fit mx-auto mb-6">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h1 className="font-serif text-3xl font-bold text-foreground mb-4">
              Tak for din ordre!
            </h1>
            <p className="text-muted-foreground mb-2">
              Din ordre er modtaget og vil blive behandlet hurtigst muligt.
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              Ordre ID: <span className="font-mono">{orderId.slice(0, 8)}</span>
            </p>
            <Button onClick={() => navigate('/')} className="btn-coffee">
              Tilbage til forsiden
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-12">
        <h1 className="font-serif text-4xl font-bold text-foreground mb-8">
          Checkout
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="shadow-soft border-0">
              <CardHeader>
                <CardTitle className="font-serif">Leveringsoplysninger</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Fulde Navn *</Label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Dit navn"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="din@email.dk"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefon *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+45 12 34 56 78"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Leveringsadresse *</Label>
                    <Textarea
                      id="address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Gade, nummer, postnummer og by"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">Noter til ordren (valgfrit)</Label>
                    <Textarea
                      id="notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Særlige ønsker eller instruktioner"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full btn-coffee" 
                    size="lg"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Behandler ordre...' : `Bekræft Ordre - ${finalTotal.toFixed(2)} kr.`}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="shadow-medium border-0 sticky top-24">
              <CardHeader>
                <CardTitle className="font-serif">Din Ordre</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.name} x {item.quantity}
                      </span>
                      <span className="font-medium">
                        {(item.price * item.quantity).toFixed(2)} kr.
                      </span>
                    </div>
                  ))}
                </div>
                
                <Separator className="my-4" />
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">{totalPrice.toFixed(2)} kr.</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Levering</span>
                    <span className="font-medium">
                      {deliveryFee === 0 ? 'Gratis' : `${deliveryFee.toFixed(2)} kr.`}
                    </span>
                  </div>
                </div>
                
                <Separator className="my-4" />
                
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span className="text-primary">{finalTotal.toFixed(2)} kr.</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
