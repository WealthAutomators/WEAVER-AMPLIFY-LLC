"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroSlides, heroProductImage } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function HeroBanner() {
  const slide = heroSlides[0];

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <Container className="relative py-10 md:py-16 lg:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Text column */}
          <motion.div
            className="relative z-10 lg:col-span-5"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-block rounded-full border border-border bg-card px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                Weaver / Amplified Edit
              </span>
              <span className="font-display text-xs font-bold text-secondary">01</span>
            </div>

            <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-[5.5rem]">
              {slide.headline}
            </h1>

            <p className="font-heading mt-4 text-lg font-semibold uppercase tracking-wide text-foreground sm:text-xl">
              EVERYDAY FINDS,
              <br />
              WITH MORE ENERGY.
            </p>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              {slide.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-accent text-white hover:bg-accent/90">
                <Link href={slide.ctaLink}>{slide.ctaText}</Link>
              </Button>
              {slide.secondaryCtaText && slide.secondaryCtaLink && (
                <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                  <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
                </Button>
              )}
            </div>
          </motion.div>

          {/* Image collage */}
          <div className="relative lg:col-span-7">
            <motion.div
              className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/3]"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            >
              {/* Thin border frame */}
              <div className="absolute -inset-3 rounded-sm border border-primary/20 sm:-inset-4" />

              {/* Main lifestyle image */}
              <div className="relative h-full w-full overflow-hidden rounded-sm">
                <Image
                  src={slide.image}
                  alt="Modern lifestyle"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 55vw"
                />
              </div>

              {/* Geometric accent */}
              <motion.div
                className="absolute -left-4 top-8 hidden h-16 w-16 border-2 border-secondary bg-highlight sm:block"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
              />

              {/* Overlapping product image */}
              <motion.div
                className="absolute -bottom-4 -right-2 w-[45%] rotate-3 overflow-hidden rounded-sm border-2 border-card shadow-xl sm:-bottom-6 sm:-right-4 sm:w-[38%]"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
              >
                <div className="relative aspect-square">
                  <Image
                    src={heroProductImage}
                    alt="Featured product"
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
