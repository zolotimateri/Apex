import { useRoute, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check } from "lucide-react";
import type { Product } from "@shared/schema";
import lifestyleImage from "@assets/generated_images/Luxury_wilderness_camp_lifestyle_shot_eb45813c.png";
import foodImage from "@assets/generated_images/Gourmet_survival_food_presentation_b301e943.png";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const productId = params?.id;

  const { data: product, isLoading, error } = useQuery<Product>({
    queryKey: ["/api/products", productId],
    enabled: !!productId,
  });

  const lifestyleImages = [lifestyleImage, foodImage];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-24 pb-20">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="aspect-square bg-muted rounded-lg animate-pulse" />
              </div>
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="h-4 bg-muted rounded w-24 animate-pulse" />
                  <div className="h-12 bg-muted rounded w-3/4 animate-pulse" />
                  <div className="h-6 bg-muted rounded w-full animate-pulse" />
                </div>
                <div className="h-8 bg-muted rounded w-32 animate-pulse" />
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded animate-pulse" />
                  <div className="h-4 bg-muted rounded animate-pulse" />
                  <div className="h-4 bg-muted rounded w-5/6 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-6 py-32 text-center">
          <h1 className="text-3xl font-serif mb-4">Product not found</h1>
          <p className="text-muted-foreground mb-8">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Button asChild>
            <Link href="/">
              <a>Return Home</a>
            </Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-24 pb-20">
        <div className="container mx-auto px-6">
          <Button
            variant="ghost"
            asChild
            className="mb-8"
            data-testid="button-back-home"
          >
            <Link href="/">
              <a className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </a>
            </Link>
          </Button>

          {/* Product Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <div className="space-y-6">
              <div className="aspect-square overflow-hidden rounded-lg bg-muted">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  data-testid="img-product-detail"
                />
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-sm font-medium text-primary uppercase tracking-wider">
                  {product.category}
                </p>
                <h1
                  className="text-4xl md:text-5xl font-serif font-medium text-foreground"
                  data-testid="text-product-detail-name"
                >
                  {product.name}
                </h1>
                <p
                  className="text-xl text-muted-foreground italic"
                  data-testid="text-product-detail-tagline"
                >
                  {product.tagline}
                </p>
              </div>

              <div className="text-3xl font-medium text-foreground" data-testid="text-product-detail-price">
                {product.price}
              </div>

              <p className="text-lg text-foreground leading-relaxed">
                {product.description}
              </p>

              <div className="space-y-4">
                <h3 className="text-lg font-medium text-foreground">
                  What's Included
                </h3>
                <ul className="space-y-3">
                  {product.specs?.map((spec, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3"
                      data-testid={`spec-${index}`}
                    >
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 space-y-4">
                <Button
                  size="lg"
                  className="w-full"
                  asChild
                  data-testid="button-add-to-waitlist"
                >
                  <Link href="/#waitlist">
                    <a>Add to Waitlist</a>
                  </Link>
                </Button>
                <p className="text-sm text-center text-muted-foreground">
                  Join our waitlist for exclusive early access
                </p>
              </div>
            </div>
          </div>

          {/* Lifestyle Gallery */}
          <div className="space-y-8">
            <h2 className="text-3xl font-serif font-medium text-foreground text-center">
              Crafted for Longevity. Designed for Endurance.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {lifestyleImages.map((image, index) => (
                <div
                  key={index}
                  className="aspect-video overflow-hidden rounded-lg bg-muted"
                >
                  <img
                    src={image}
                    alt={`${product.name} lifestyle ${index + 1}`}
                    className="w-full h-full object-cover"
                    data-testid={`img-lifestyle-${index}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
