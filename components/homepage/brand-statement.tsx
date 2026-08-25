"use client";

import { FrequencyBars } from "@/components/ui/frequency-bars";
import { Container } from "@/components/ui/container";

export function BrandStatement() {
  return (
    <section className="bg-primary py-16 md:py-24">
      <Container className="text-center">
        <h2 className="font-display text-4xl font-bold leading-[0.95] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          MORE TO SEE.
          <br />
          MORE TO TRY.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
          A constantly changing collection of useful products, everyday upgrades and unexpected finds.
        </p>
        <div className="mx-auto mt-10 flex justify-center">
          <FrequencyBars count={16} barClassName="bg-secondary" className="h-5" animated />
        </div>
      </Container>
    </section>
  );
}
