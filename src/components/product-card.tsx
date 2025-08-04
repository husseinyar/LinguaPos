
"use client";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/hooks/use-app";
import { PlusCircle, ShoppingCart, Tag } from "lucide-react";
import { useState, useEffect } from "react";

interface ProductCardProps {
  product: Product;
}

const aiHints: { [key: string]: string } = {
  "DWT-789X": 'hammer drill',
  "BOS-456G": 'angle grinder',
  "MAK-330L": 'circular saw',
};

export function ProductCard({ product }: ProductCardProps) {
  const { locale, t, addToCart, restockProduct } = useApp();
  const [formattedPrice, setFormattedPrice] = useState<string>('');
  const [formattedDiscountPrice, setFormattedDiscountPrice] = useState<string | null>(null);

  useEffect(() => {
    const formatCurrency = (amount: number) => {
      return new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(amount);
    }
    setFormattedPrice(formatCurrency(product.price));
    if (product.discount_price) {
      setFormattedDiscountPrice(formatCurrency(product.discount_price));
    }
  }, [product.price, product.discount_price]);

  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock < 5;

  const stockBadge = () => {
    if (isOutOfStock) {
        return <Badge variant="secondary">{t('outOfStock')}</Badge>
    }
    if (isLowStock) {
        return <Badge variant="destructive">{`${t('lowStock')}! ${product.stock}`}</Badge>
    }
    return <Badge variant="outline">{`${t('inStock')}: ${product.stock}`}</Badge>
  }

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0 relative">
        <div className="absolute top-2 left-2 z-10">
            <Badge variant="secondary">{product.brand}</Badge>
        </div>
        {product.discount_price && (
             <div className="absolute top-2 right-2 z-10 bg-primary text-primary-foreground p-1 rounded-md">
                <Tag className="h-4 w-4" />
            </div>
        )}
        <div className="relative aspect-square w-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            data-ai-hint={aiHints[product.id] || 'product'}
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <div className="flex justify-between items-start gap-2">
            <CardTitle className="text-lg font-headline">{product.name}</CardTitle>
            <div className="text-lg font-semibold text-primary font-headline whitespace-nowrap">
                {product.discount_price ? (
                    <div className="flex flex-col items-end">
                        <span>{formattedDiscountPrice}</span>
                        <span className="text-sm text-muted-foreground line-through">{formattedPrice}</span>
                    </div>
                ) : (
                    <span>{formattedPrice}</span>
                )}
            </div>
        </div>
        <ul className="mt-2 text-sm text-muted-foreground list-disc pl-5">
            {product.features.slice(0,2).map(feature => <li key={feature}>{feature}</li>)}
        </ul>
        <div className="mt-4 flex justify-between items-center">
             {stockBadge()}
            <Button variant="ghost" size="icon" className="h-6 w-6" title={t('restock')} onClick={() => restockProduct(product.id, 5)}>
                <PlusCircle className="h-4 w-4"/>
            </Button>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full"
          onClick={() => addToCart(product)}
          disabled={isOutOfStock}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          {t('addToCart')}
        </Button>
      </CardFooter>
    </Card>
  );
}
