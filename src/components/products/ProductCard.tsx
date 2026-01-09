import { ShoppingCart, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

interface ProductCardProps {
  id: string;
  name: string;
  description?: string;
  price: number;
  image_url?: string;
  stock_quantity: number;
}

export function ProductCard({ id, name, description, price, image_url, stock_quantity }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({ id, name, price, image_url });
    toast.success(`${name} tilføjet til kurven`);
  };

  const isOutOfStock = stock_quantity <= 0;

  return (
    <Card className="group overflow-hidden card-gradient shadow-soft hover:shadow-medium transition-all duration-300 border-0">
      <div className="relative aspect-square overflow-hidden bg-muted">
        {image_url ? (
          <img 
            src={image_url} 
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-accent">
            <ShoppingCart className="h-12 w-12 text-muted-foreground/40" />
          </div>
        )}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
            <Badge variant="secondary" className="text-sm">Udsolgt</Badge>
          </div>
        )}
        {!isOutOfStock && stock_quantity <= 5 && (
          <Badge className="absolute top-3 right-3 bg-coffee-gold text-primary-foreground">
            Kun {stock_quantity} tilbage
          </Badge>
        )}
      </div>
      <CardContent className="p-5">
        <h3 className="font-serif text-lg font-semibold text-foreground mb-1 line-clamp-1">
          {name}
        </h3>
        {description && (
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {description}
          </p>
        )}
        <div className="flex items-center justify-between">
          <span className="text-xl font-semibold text-primary">
            {price.toFixed(2)} kr.
          </span>
          <Button 
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            size="sm"
            className="btn-coffee"
          >
            <Plus className="h-4 w-4 mr-1" />
            Tilføj
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
