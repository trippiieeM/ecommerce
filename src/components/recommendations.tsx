'use client';

import { useEffect, useState } from 'react';
import { useHistory } from '@/hooks/use-history';
import { getPersonalizedRecommendations } from '@/ai/flows/personalized-product-recommendations';
import { products } from '@/lib/products';
import type { Product } from '@/lib/types';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import ProductCard from './product-card';
import { Skeleton } from './ui/skeleton';

export default function Recommendations() {
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { browsingHistory, purchaseHistory } = useHistory();

  useEffect(() => {
    async function fetchRecommendations() {
      setLoading(true);
      try {
        if (browsingHistory.length === 0 && purchaseHistory.length === 0) {
          // No history, maybe show popular products instead or nothing.
          // For now, we'll just show nothing.
          setLoading(false);
          return;
        }

        const recommendations = await getPersonalizedRecommendations({
          browsingHistory,
          purchaseHistory,
          maxRecommendations: 8,
        });
        
        const recommendedProductDetails = recommendations.recommendedProducts
          .map((productId) =>
            products.find((p) => p.id === productId)
          )
          .filter((p): p is Product => p !== undefined);

        setRecommendedProducts(recommendedProductDetails);
      } catch (error) {
        console.error('Failed to get recommendations:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchRecommendations();
  }, [browsingHistory, purchaseHistory]);

  if (loading) {
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Recommended For You</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex flex-col space-y-3">
              <Skeleton className="h-[250px] w-full rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (recommendedProducts.length === 0) {
    return null; // Don't show the section if there are no recommendations
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold tracking-tight">Recommended For You</h2>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {recommendedProducts.map((product) => (
            <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <div className="p-1 h-full">
                <ProductCard product={product} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-12" />
        <CarouselNext className="mr-12" />
      </Carousel>
    </div>
  );
}
