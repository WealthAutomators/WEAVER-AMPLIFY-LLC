import { HeroBanner } from "@/components/homepage/hero-banner";
import { BrandStatement } from "@/components/homepage/brand-statement";
import { ExploreFrequencies } from "@/components/homepage/explore-frequencies";
import { FeaturedEdit } from "@/components/homepage/featured-edit";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { ShopByMood } from "@/components/homepage/shop-by-mood";
import { BestSellers } from "@/components/homepage/best-sellers";
import { DealsOfTheDay } from "@/components/homepage/deals-of-the-day";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { WhyWeaver } from "@/components/homepage/why-weaver";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <BrandStatement />
      <ExploreFrequencies />
      <FeaturedEdit />
      <NewArrivals />
      <ShopByMood />
      <BestSellers />
      <DealsOfTheDay />
      <CustomerReviews />
      <WhyWeaver />
      <Newsletter />
    </>
  );
}
