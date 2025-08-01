"use client";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/hooks/use-app";
import { PlusCircle, ShoppingCart } from "lucide-react";
import { getTranslator } from "@/lib/translations";

interface ProductCardProps {
  product: Product;
}

const aiHints: { [key: number]: string } = {
  1: 'coffee beans',
  2: 'maasai blanket',
  3: 'soap bar',
  4: 'beaded necklace',
  5: 'elephant sculpture',
  6: 'beach towel',
  7: 'spices',
  8: 'woven bag',
  9: 'tea box',
  10: 'incense resin',
};


export function ProductCard({ product }: ProductCardProps) {
  const { locale, t, addToCart, restockProduct } = useApp();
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
      <CardHeader className="p-0">
        <div className="relative aspect-square w-full">
          <Image
            src={product.image}
            alt={product.name[locale]}
            fill
            className="object-cover"
            data-ai-hint={aiHints[product.id] || 'product'}
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <div className="flex justify-between items-start gap-2">
            <CardTitle className="text-lg font-headline">{product.name[locale]}</CardTitle>
            <div className="text-lg font-semibold text-primary font-headline">${product.price}</div>
        </div>
        <CardDescription className="mt-2">{product.description[locale]}</CardDescription>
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
