import { Sparkles, Tag, ShoppingCart, RefreshCw } from "lucide-react";
import { whyWeaverBenefits } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { FrequencyBars } from "@/components/ui/frequency-bars";

const iconMap = {
  sparkles: Sparkles,
  tag: Tag,
  cart: ShoppingCart,
  refresh: RefreshCw,
};

export function WhyWeaver() {
  return (
    <section className="border-y border-border bg-card py-14 md:py-20">
      <Container>
        <h2 className="font-display mb-12 text-center text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          WHY WEAVER?
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {whyWeaverBenefits.map((benefit) => {
            const Icon = iconMap[benefit.icon as keyof typeof iconMap] ?? Sparkles;
            return (
              <div key={benefit.id} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-sm border border-border bg-background">
                  <Icon className="h-6 w-6 text-secondary" />
                </div>
                <FrequencyBars count={4} barClassName="bg-secondary/30 mx-auto mb-3" className="h-3 w-6 justify-center" animated={false} />
                <h3 className="font-heading text-base font-semibold text-foreground">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
