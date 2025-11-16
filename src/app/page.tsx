'use client';

import { useState } from 'react';
import ProductGrid from '@/components/product-grid';
import Recommendations from '@/components/recommendations';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-12">
      <section className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">
          Welcome to ShopSphere
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Discover a world of quality products, curated just for you.
        </p>
        <div className="max-w-md mx-auto relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search for products..."
            className="w-full pl-10 h-12 text-base"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>

      <div>
        <ProductGrid searchTerm={searchTerm} />
      </div>

      <div>
        <Separator className="my-8" />
        <Recommendations />
      </div>
    </div>
  );
}
