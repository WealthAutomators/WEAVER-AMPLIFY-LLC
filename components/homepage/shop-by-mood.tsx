"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { moodDestinations } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function ShopByMood() {
  return (
    <section className="py-14 md:py-20">
      <Container>
        <h2 className="font-display mb-10 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          WHAT&apos;S THE VIBE?
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {moodDestinations.map((mood, index) => (
            <Link
              key={mood.id}
              href={mood.href}
              className={`group relative overflow-hidden rounded-sm ${
                index === 0 ? "sm:col-span-2 sm:row-span-1 lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              <motion.div
                className={`relative overflow-hidden ${
                  index === 0 ? "aspect-[16/9] lg:aspect-auto lg:min-h-[420px]" : "aspect-[4/3]"
                }`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                <Image
                  src={mood.image}
                  alt={mood.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes={index === 0 ? "60vw" : "30vw"}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <h3 className="font-display text-xl font-bold text-white md:text-2xl">{mood.title}</h3>
                  <p className="mt-1 max-w-xs text-sm text-white/80">{mood.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-highlight transition-transform group-hover:translate-x-1">
                    Explore <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
