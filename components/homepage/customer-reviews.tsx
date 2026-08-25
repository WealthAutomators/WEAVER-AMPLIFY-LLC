import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";

export function CustomerReviews() {
  const featured = testimonials[0];
  const supporting = testimonials.slice(1, 7);

  return (
    <section className="py-14 md:py-20">
      <Container>
        <h2 className="font-display mb-10 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          LOUD ENOUGH TO SHARE.
        </h2>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Featured testimonial */}
          <div className="relative overflow-hidden rounded-sm border border-border bg-primary p-8 lg:col-span-5 lg:p-10">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-secondary/20" />
            <StarRating rating={featured.rating} showCount={false} size="md" className="[&_svg]:text-highlight" />
            <p className="relative mt-6 text-lg leading-relaxed text-white/90 md:text-xl">
              &ldquo;{featured.text}&rdquo;
            </p>
            <div className="relative mt-8">
              <p className="font-heading font-semibold text-white">{featured.name}</p>
              <p className="text-sm text-white/50">{featured.location}</p>
              {featured.product && (
                <p className="mt-2 text-xs font-medium uppercase tracking-wider text-secondary">
                  Purchased: {featured.product}
                </p>
              )}
            </div>
          </div>

          {/* Supporting reviews */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {supporting.map((t) => (
              <div
                key={t.id}
                className="rounded-sm border border-border bg-card p-5 transition-shadow duration-300 hover:shadow-md"
              >
                <StarRating rating={t.rating} showCount={false} size="sm" />
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-3 text-sm font-medium text-foreground">{t.name}</p>
                {t.product && (
                  <p className="text-xs text-muted-foreground">{t.product}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
