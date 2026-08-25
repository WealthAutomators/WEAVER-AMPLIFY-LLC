"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { frequencyCategories } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { FrequencyBars } from "@/components/ui/frequency-bars";

export function ExploreFrequencies() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-14 md:py-20">
      <Container>
        <h2 className="font-display mb-10 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
          FIND YOUR FREQUENCY
        </h2>

        <div className="grid gap-0 divide-y divide-border border-y border-border">
          {frequencyCategories.map((cat, index) => (
            <Link
              key={`${cat.label}-${index}`}
              href={`/categories/${cat.slug}`}
              className="group relative flex items-center justify-between py-5 md:py-6"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="flex items-center gap-4 md:gap-6">
                <FrequencyBars
                  count={6}
                  barClassName="bg-secondary group-hover:bg-accent"
                  className="h-5 w-8"
                  animated={hoveredIndex === index}
                />
                <motion.span
                  className="font-display text-2xl font-bold tracking-tight text-foreground transition-transform duration-300 group-hover:translate-x-2 md:text-3xl lg:text-4xl"
                  animate={{ x: hoveredIndex === index ? 8 : 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {cat.label}
                </motion.span>
              </div>

              <div className="flex items-center gap-4">
                {hoveredIndex === index && (
                  <motion.div
                    className="relative hidden h-14 w-14 overflow-hidden rounded-sm sm:block md:h-16 md:w-16"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Image src={cat.image} alt={cat.label} fill className="object-cover" sizes="64px" />
                  </motion.div>
                )}
                <ArrowRight
                  className={`h-5 w-5 transition-all duration-300 ${
                    hoveredIndex === index ? "translate-x-1 text-accent" : "text-muted-foreground"
                  }`}
                />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
