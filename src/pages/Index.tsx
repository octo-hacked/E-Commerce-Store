import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { CustomCursor } from "@/components/CustomCursor";
import { ProductCarousel } from "@/components/ProductCarousel";
import { ProductGrid } from "@/components/ProductGrid";
import { ProductPageSection } from "@/components/ProductPageSection";
import { BrandStorySection } from "@/components/BrandStorySection";
import { CartCheckoutSection } from "@/components/CartCheckoutSection";
import { SocialProofSection } from "@/components/SocialProofSection";
import { MobileResponsiveLayout } from "@/components/MobileResponsiveLayout";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <HeroSection />
      <ProductCarousel />
      <ProductGrid />

      <ProductPageSection />
      <BrandStorySection />
      <SocialProofSection />
      <CartCheckoutSection />
    </div>
  );
};

export default Index;
