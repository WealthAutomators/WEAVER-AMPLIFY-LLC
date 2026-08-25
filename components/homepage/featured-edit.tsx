"use client";

import Image from "next/image";
import { featuredEdit } from "@/data/homepage";
import { getProductsBySlugs, getProductBySlug } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

export function FeaturedEdit() {
  const large = getProductBySlug(featuredEdit.productSlugs.large);
  const medium = getProductBySlug(featuredEdit.productSlugs.medium);
  const small = getProductsBySlugs(featuredEdit.productSlugs.small);

  if (!large || !medium) return null;

  return (
    <section className="py-14 md:py-20">
      <Container>
        <div className="mb-10 max-w-xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            THE AMPLIFY EDIT
          </h2>
          <p className="mt-3 text-muted-foreground">
            A few things worth turning up right now.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Lifestyle image */}
          <div className="relative lg:col-span-5 lg:row-span-2">
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm lg:aspect-auto lg:h-full lg:min-h-[480px]">
              <Image
                src={featuredEdit.lifestyleImage}
                alt="Amplify Edit lifestyle"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
              <p className="absolute bottom-6 left-6 right-6 text-sm leading-relaxed text-white/90">
                {featuredEdit.editorialCopy}
              </p>
            </div>
          </div>

          {/* Large featured product */}
          <div className="lg:col-span-4 lg:-ml-8 lg:mt-8">
            <ProductCard product={large} className="lg:scale-105" />
          </div>

          {/* Medium product */}
          <div className="lg:col-span-3 lg:mt-16">
            <ProductCard product={medium} />
          </div>

          {/* Two smaller products */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-7 lg:col-start-6">
            {small.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
