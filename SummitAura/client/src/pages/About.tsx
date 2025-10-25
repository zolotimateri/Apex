import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import lifestyleImage from "@assets/generated_images/Luxury_wilderness_camp_lifestyle_shot_eb45813c.png";
import foodImage from "@assets/generated_images/Gourmet_survival_food_presentation_b301e943.png";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-24 pb-20">
        {/* Hero Section */}
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h1 className="text-4xl md:text-6xl font-serif font-medium text-foreground mb-6">
              Preparedness is Peace of Mind
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Not fear. Not panic. Just the quiet confidence that comes from
              being ready for whatever life brings.
            </p>
          </div>
        </div>

        {/* Founding Story */}
        <div className="bg-card py-20">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground">
                  The Story Behind Apex
                </h2>
                <div className="space-y-4 text-lg text-foreground leading-relaxed">
                  <p>
                    We started Apex with a simple observation: preparedness had
                    become associated with fear, when it should represent
                    confidence and control.
                  </p>
                  <p>
                    After years of expedition planning, emergency response, and
                    outdoor adventures, our founding team recognized a gap in
                    the market. The prepared individual wasn't just surviving —
                    they were thriving, making thoughtful decisions, and
                    maintaining their standards even in challenging
                    circumstances.
                  </p>
                  <p>
                    But the gear didn't reflect that mindset. It was either
                    military surplus or fear-driven marketing. We saw an
                    opportunity to create something different: products that
                    bring the same level of craftsmanship and thoughtful design
                    to preparedness that exists in premium outdoor gear and
                    gourmet food.
                  </p>
                </div>
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-lg">
                <img
                  src={lifestyleImage}
                  alt="Luxury wilderness preparation"
                  className="w-full h-full object-cover"
                  data-testid="img-about-hero"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Ethos */}
        <div className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto space-y-16">
              <div className="text-center space-y-6">
                <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground">
                  Our Ethos
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed italic">
                  "When reliability becomes an art form"
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="space-y-4 text-center">
                  <h3 className="text-xl font-serif font-medium text-foreground">
                    Quality Over Quantity
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Every product is thoughtfully selected or designed. We
                    believe in fewer, better things that genuinely serve their
                    purpose.
                  </p>
                </div>
                <div className="space-y-4 text-center">
                  <h3 className="text-xl font-serif font-medium text-foreground">
                    Taste & Function
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Survival food should nourish both body and spirit. Our
                    meals are developed with award-winning chefs because
                    preparedness doesn't mean compromising.
                  </p>
                </div>
                <div className="space-y-4 text-center">
                  <h3 className="text-xl font-serif font-medium text-foreground">
                    Timeless Design
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Tactical doesn't have to be tactical-looking. Our gear is
                    designed to age beautifully and perform flawlessly for
                    decades.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Image Break */}
        <div className="container mx-auto px-6 mb-20">
          <div className="aspect-video overflow-hidden rounded-lg">
            <img
              src={foodImage}
              alt="Gourmet preparedness"
              className="w-full h-full object-cover"
              data-testid="img-about-food"
            />
          </div>
        </div>

        {/* Team Philosophy */}
        <div className="bg-card py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground">
                Built by Experts, For the Prepared
              </h2>
              <p className="text-lg text-foreground leading-relaxed">
                Our team brings together former military strategists, Michelin-trained
                chefs, industrial designers, and wilderness survival experts.
                We're united by a belief that preparedness is a mark of wisdom,
                not worry.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We test everything ourselves. We use what we create. And we
                stand behind every product with the confidence that comes from
                genuine expertise and uncompromising standards.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-2xl mx-auto text-center space-y-8">
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground">
                Join Our Community
              </h2>
              <p className="text-lg text-muted-foreground">
                Be part of a movement that redefines what it means to be prepared.
              </p>
              <Button size="lg" asChild data-testid="button-about-cta">
                <Link href="/#waitlist">
                  <a>Join the Founders' Circle</a>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
