'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from './ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './ui/card';
import type { Product } from '@/lib/types';
import { useCart } from '@/contexts/cart-context';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ShoppingCart } from 'lucide-react';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const placeholder = PlaceHolderImages.find((p) => p.id === product.image);

  return (
    <Card className="flex flex-col overflow-hidden h-full transition-all hover:shadow-lg">
      <CardHeader className="p-0">
        <Link href={`/product/${product.id}`} className="block aspect-square relative">
          {placeholder && (
            <Image
              src={placeholder.imageUrl}
              alt={product.name}
              data-ai-hint={placeholder.imageHint}
              fill
              className="object-cover"
            />
          )}
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg mb-1">
          <Link href={`/product/${product.id}`} className="hover:text-primary transition-colors">
            {product.name}
          </Link>
        </CardTitle>
        <CardDescription className="line-clamp-2">
          {product.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <p className="text-xl font-semibold">
          ${product.price.toFixed(2)}
        </p>
        <Button onClick={() => addToCart(product)} variant="outline" size="icon">
          <ShoppingCart className="h-5 w-5"/>
          <span className="sr-only">Add to cart</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
