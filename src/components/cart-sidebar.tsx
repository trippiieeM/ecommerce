'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from './ui/sheet';
import { useCart } from '@/contexts/cart-context';
import { ScrollArea } from './ui/scroll-area';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Trash2 } from 'lucide-react';

type CartSidebarProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function CartSidebar({ open, onOpenChange }: CartSidebarProps) {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, itemCount } = useCart();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
        <SheetHeader className="px-6">
          <SheetTitle>Cart ({itemCount})</SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto">
          <ScrollArea className="h-full">
            <div className="px-6">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center space-y-1">
                  <div className="text-center">
                    <h3 className="text-lg font-semibold">Your cart is empty</h3>
                    <p className="text-sm text-muted-foreground">
                      Add some items to get started.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {cartItems.map((item) => {
                    const placeholder = PlaceHolderImages.find(
                      (p) => p.id === item.product.image
                    );
                    return (
                      <div key={item.product.id} className="flex items-center space-x-4">
                        <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
                          {placeholder && (
                            <Image
                              src={placeholder.imageUrl}
                              alt={item.product.name}
                              data-ai-hint={placeholder.imageHint}
                              fill
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div className="flex flex-1 flex-col gap-1">
                          <Link href={`/product/${item.product.id}`} className="font-medium hover:underline" onClick={() => onOpenChange(false)}>
                            {item.product.name}
                          </Link>
                          <span className="text-sm text-muted-foreground">
                            ${item.product.price.toFixed(2)}
                          </span>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Input
                                type="number"
                                value={item.quantity}
                                onChange={(e) =>
                                  updateQuantity(
                                    item.product.id,
                                    Number(e.target.value)
                                  )
                                }
                                className="h-8 w-16"
                                min="1"
                              />
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-destructive"
                              onClick={() => removeFromCart(item.product.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                              <span className="sr-only">Remove item</span>
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
        {cartItems.length > 0 && (
          <SheetFooter className="px-6 py-4 border-t">
            <div className="w-full space-y-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <SheetClose asChild>
                <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90">
                  <Link href="/checkout">Proceed to Checkout</Link>
                </Button>
              </SheetClose>
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
