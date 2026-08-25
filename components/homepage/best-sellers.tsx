"use client";

import Link from "next/link";
import { homepageBestsellerSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";

export function BestSellers() {
  const products = getProductsBySlugs(homepageBestsellerSlugs);
  const featured = products[0];
  const standard = products.slice(1, 4);
  const narrow = products[4];

  if (!featured) return null;

  return (
    <section className="py-14 md:py-20">
      <Container>
        <div className="mb-10 flex items-end justify-between">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            THE ONES EVERYONE WANTS
          </h2>
          <Button variant="link" asChild className="hidden text-secondary sm:inline-flex">
            <Link href="/best-sellers">View All →</Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-5 lg:col-span-6">
            <ProductCard product={featured} />
          </div>

          <div className="grid grid-cols-2 gap-4 md:col-span-4 lg:col-span-3">
            {standard.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {narrow && (
            <div className="flex flex-col gap-4 md:col-span-3">
              <ProductCard product={narrow} />
              <div className="flex flex-1 flex-col justify-center rounded-sm border border-border bg-primary p-6 text-white">
                <p className="font-heading text-xs font-semibold uppercase tracking-widest text-secondary">
                  Editor&apos;s Pick
                </p>
                <p className="font-display mt-2 text-xl font-bold leading-tight">
                  Top-rated finds across every category.
                </p>
                <Button asChild size="sm" className="mt-4 w-fit bg-accent text-white hover:bg-accent/90">
                  <Link href="/best-sellers">Shop Best Sellers</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
