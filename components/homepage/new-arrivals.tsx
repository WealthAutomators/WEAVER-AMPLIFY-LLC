"use client";

import Link from "next/link";
import { homepageNewArrivalSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Carousel } from "@/components/ui/carousel";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";

export function NewArrivals() {
  const products = getProductsBySlugs(homepageNewArrivalSlugs);

  return (
    <section className="py-14 md:py-20">
      <Container>
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              JUST DROPPED
            </h2>
            <p className="mt-2 text-muted-foreground">
              Fresh products, new ideas and plenty to discover.
            </p>
          </div>
          <Button variant="link" asChild className="hidden text-secondary sm:inline-flex">
            <Link href="/new-arrivals">View All →</Link>
          </Button>
        </div>
        <Carousel slidesToShow={4} className="px-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
