import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      toast.error('Du skal være logget ind for at bestille');
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container py-20">
          <div className="max-w-md mx-auto text-center">
            <div className="p-6 rounded-full bg-muted w-fit mx-auto mb-6">
              <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            </div>
            <h1 className="font-serif text-3xl font-bold text-foreground mb-4">
              Din kurv er tom
            </h1>
            <p className="text-muted-foreground mb-8">
              Tilføj nogle lækre produkter til din kurv for at komme i gang.
            </p>
            <Link to="/produkter">
              <Button className="btn-coffee">
                Se Produkter
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-12">
        <h1 className="font-serif text-4xl font-bold text-foreground mb-8">
          Din Indkøbskurv
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.id} className="shadow-soft border-0">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      {item.image_url ? (
                        <img 
                          src={item.image_url} 
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ShoppingBag className="h-8 w-8 text-muted-foreground/40" />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif font-semibold text-foreground truncate">
                        {item.name}
                      </h3>
                      <p className="text-primary font-medium mt-1">
                        {item.price.toFixed(2)} kr.
                      </p>
                      
                      <div className="flex items-center gap-3 mt-3">
                        <div className="flex items-center border rounded-lg">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-10 text-center font-medium">
                            {item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="font-semibold text-foreground">
                        {(item.price * item.quantity).toFixed(2)} kr.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="lg:col-span-1">
            <Card className="shadow-medium border-0 sticky top-24">
              <CardContent className="p-6">
                <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
                  Ordreoversigt
                </h2>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">{totalPrice.toFixed(2)} kr.</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Levering</span>
                    <span className="font-medium">
                      {totalPrice >= 300 ? 'Gratis' : '49,00 kr.'}
                    </span>
                  </div>
                </div>
                
                <Separator className="my-4" />
                
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span className="text-primary">
                    {(totalPrice + (totalPrice >= 300 ? 0 : 49)).toFixed(2)} kr.
                  </span>
                </div>
                
                {totalPrice < 300 && (
                  <p className="text-xs text-muted-foreground mt-2">
                    Køb for {(300 - totalPrice).toFixed(2)} kr. mere for gratis levering!
                  </p>
                )}
                
                <Button 
                  className="w-full mt-6 btn-coffee" 
                  size="lg"
                  onClick={handleCheckout}
                >
                  Gå til Kassen
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                
                <Link to="/produkter" className="block mt-3">
                  <Button variant="outline" className="w-full">
                    Fortsæt med at handle
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
