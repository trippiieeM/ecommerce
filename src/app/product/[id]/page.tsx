'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProductById } from '@/lib/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/cart-context';
import { useHistory } from '@/hooks/use-history';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Star } from 'lucide-react';
import Recommendations from '@/components/recommendations';

export default function ProductPage({ params }: { params: { id: string } }) {
  const { addBrowsingHistory } = useHistory();

  useEffect(() => {
    addBrowsingHistory(params.id);
  }, [params.id, addBrowsingHistory]);

  const product = getProductById(params.id);
  const { addToCart } = useCart();

  if (!product) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find((p) => p.id === product.image);

  return (
    <div className="space-y-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="aspect-square relative rounded-lg overflow-hidden border">
          {placeholder && (
            <Image
              src={placeholder.imageUrl}
              alt={product.name}
              data-ai-hint={placeholder.imageHint}
              fill
              className="object-cover"
            />
          )}
        </div>
        <div className="space-y-4">
          <Badge variant="secondary">{product.category}</Badge>
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">{product.name}</h1>
          <div className="flex items-center space-x-2">
            <div className="flex items-center text-primary">
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current/50" />
            </div>
            <span className="text-sm text-muted-foreground">(123 reviews)</span>
          </div>
          <p className="text-3xl font-bold">${product.price.toFixed(2)}</p>
          <Separator />
          <p className="text-muted-foreground">{product.longDescription}</p>
          <Button size="lg" className="w-full md:w-auto bg-accent hover:bg-accent/90" onClick={() => addToCart(product)}>
            Add to Cart
          </Button>
        </div>
      </div>
      <Separator />
      <Recommendations />
    </div>
  );
}
