import { useEffect, useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { WaitlistForm } from "@/components/WaitlistForm";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { ChefHat, Shield, Brain, Check } from "lucide-react";
import type { Product } from "@shared/schema";
import heroImage from "@assets/generated_images/Mountain_range_golden_hour_hero_7af4b3dd.png";

const brandPillars = [
  {
    icon: ChefHat,
    title: "Culinary Survival",
    description:
      "Michelin-quality freeze-dried meals made for endurance. When reliability meets refined taste.",
  },
  {
    icon: Shield,
    title: "Elite Gear",
    description:
      "Tactical-grade equipment with minimalist design. Premium materials engineered for longevity.",
  },
  {
    icon: Brain,
    title: "Mindset & Mastery",
    description:
      "Preparedness as a lifestyle, not panic. Build confidence through thoughtful planning.",
  },
];

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        </div>

        <div
          className={`relative z-10 container mx-auto px-6 text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h1
            className="text-5xl md:text-7xl font-serif font-medium text-white mb-6 leading-tight"
            data-testid="text-hero-headline"
          >
            Preparedness, Elevated.
          </h1>
          <p
            className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto font-light"
            data-testid="text-hero-subheadline"
          >
            Designed for peace of mind, crafted for endurance.
          </p>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="bg-background/10 backdrop-blur-md border-white/20 text-white hover:bg-background/20 text-base px-8"
            data-testid="button-hero-cta"
          >
            <Link href="/#waitlist">
              <a>Join the Founders' Circle</a>
            </Link>
          </Button>
        </div>
      </section>

      {/* Brand Pillars Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground mb-4">
              Built on Three Pillars
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              When reliability becomes an art form
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {brandPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={index}
                  className="text-center space-y-4"
                  data-testid={`pillar-${index}`}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-serif font-medium text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 md:py-32 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground mb-4">
              Curated Collections
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Premium gear and gourmet provisions for the prepared
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="bg-background rounded-lg overflow-hidden animate-pulse"
                >
                  <div className="aspect-[4/3] bg-muted" />
                  <div className="p-6 space-y-4">
                    <div className="h-6 bg-muted rounded w-3/4" />
                    <div className="h-4 bg-muted rounded" />
                    <div className="h-4 bg-muted rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : products && products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              No products available at this time.
            </div>
          )}
        </div>
      </section>

      {/* Credibility Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <blockquote className="text-2xl md:text-3xl font-serif text-foreground italic leading-relaxed">
              "The intersection of preparedness and luxury we didn't know we
              needed. Apex represents a new standard in survival gear."
            </blockquote>
            <div className="space-y-2">
              <p className="font-medium text-foreground">James Chen</p>
              <p className="text-sm text-muted-foreground">
                Former Navy SEAL • Wilderness Survival Instructor
              </p>
            </div>

            <div className="pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground mb-8">
                Trusted by professionals
              </p>
              <div className="flex flex-wrap justify-center items-center gap-12 opacity-50">
                <div className="text-sm font-medium">OUTDOOR MAGAZINE</div>
                <div className="text-sm font-medium">CHEF'S TABLE</div>
                <div className="text-sm font-medium">TACTICAL REVIEW</div>
                <div className="text-sm font-medium">ALPINE JOURNAL</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section id="waitlist" className="py-20 md:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-serif font-medium">
              Join the Founders' Circle
            </h2>
            <p className="text-lg opacity-90 leading-relaxed">
              Be among the first to access our exclusive collections. Founders'
              Circle members receive priority access, special pricing, and
              curated preparedness insights.
            </p>

            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-8 md:p-10">
              <WaitlistForm variant="compact" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
              <div className="flex items-start gap-3 text-left">
                <Check className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium mb-1">Early Access</p>
                  <p className="text-sm opacity-80">
                    First to know about new releases
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-left">
                <Check className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium mb-1">Exclusive Pricing</p>
                  <p className="text-sm opacity-80">
                    Founders-only discounts and bundles
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-left">
                <Check className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium mb-1">Expert Insights</p>
                  <p className="text-sm opacity-80">
                    Curated preparedness content
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
