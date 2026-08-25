"use client";

import Image from "next/image";
import Link from "next/link";
import { dealsEndTime, homepageDealsSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { formatPrice, calculateDiscount } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { Container } from "@/components/ui/container";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";

export function DealsOfTheDay() {
  const deals = getProductsBySlugs(homepageDealsSlugs);
  const featuredDeal = deals[0];
  const { addToCart } = useCart();

  if (!featuredDeal) return null;

  const hasDiscount = featuredDeal.salePrice && featuredDeal.salePrice < featuredDeal.price;
  const discountPercent = hasDiscount
    ? calculateDiscount(featuredDeal.price, featuredDeal.salePrice!)
    : 0;

  return (
    <section className="bg-primary py-14 md:py-20">
      <Container>
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              TURN UP THE DEALS.
            </h2>
            <p className="mt-2 text-white/60">Limited-time offers worth the energy.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-white/60">Ends in:</span>
            <CountdownTimer endTime={dealsEndTime} variant="dark" />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Featured deal spotlight */}
          <div className="flex flex-col gap-6 rounded-sm border border-white/10 bg-white/5 p-6 md:flex-row md:items-center">
            <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-sm md:w-48">
              <Image
                src={featuredDeal.images[0]}
                alt={featuredDeal.name}
                fill
                className="object-cover"
                sizes="200px"
              />
            </div>
            <div>
              {hasDiscount && (
                <span className="inline-block rounded-full bg-highlight px-3 py-0.5 text-xs font-bold text-highlight-foreground">
                  -{discountPercent}% OFF
                </span>
              )}
              <h3 className="font-heading mt-3 text-xl font-semibold text-white">{featuredDeal.name}</h3>
              <div className="mt-2 flex items-center gap-3">
                {hasDiscount ? (
                  <>
                    <span className="text-2xl font-bold text-accent">{formatPrice(featuredDeal.salePrice!)}</span>
                    <span className="text-lg text-white/40 line-through">{formatPrice(featuredDeal.price)}</span>
                  </>
                ) : (
                  <span className="text-2xl font-bold text-white">{formatPrice(featuredDeal.price)}</span>
                )}
              </div>
              <Button
                className="mt-4 bg-accent text-white hover:bg-accent/90"
                onClick={() => addToCart(featuredDeal)}
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart
              </Button>
            </div>
          </div>

          {/* Deal grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {deals.slice(1).map((product) => {
              const onSale = product.salePrice && product.salePrice < product.price;
              return (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  className="group rounded-sm border border-white/10 bg-white/5 p-3 transition-colors hover:border-secondary/50 hover:bg-white/10"
                >
                  <div className="relative aspect-square overflow-hidden rounded-sm">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="150px"
                    />
                  </div>
                  <p className="font-heading mt-2 line-clamp-2 text-xs font-medium text-white">{product.name}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-sm font-bold text-accent">
                      {formatPrice(product.salePrice ?? product.price)}
                    </span>
                    {onSale && (
                      <span className="text-xs text-white/40 line-through">{formatPrice(product.price)}</span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
