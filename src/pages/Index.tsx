import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { CustomCursor } from "@/components/CustomCursor";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";


import { ProductCarousel } from "@/components/ProductCarousel";
import { ProductGrid } from "@/components/ProductGrid";
import { ProductPageSection } from "@/components/ProductPageSection";
import { BrandStorySection } from "@/components/BrandStorySection";
import { CartCheckoutSection } from "@/components/CartCheckoutSection";
import { SocialProofSection } from "@/components/SocialProofSection";
import { MobileResponsiveLayout } from "@/components/MobileResponsiveLayout";
import { UltraNavbar } from "@/components/UltraNavbar";

const Index = () => {
    const [cartItemCount, setCartItemCount] = useState(3); // Mock cart count
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Enable ultra-smooth scrolling
  useSmoothScroll();

  

  const handleRefresh = async () => {
    // Simulate refresh action
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        console.log("Page refreshed!");
        resolve();
      }, 1500);
    });
  };

  const handleCartOpen = () => {
    setIsCartOpen(true);
  };

  return (
    <ErrorBoundary>
      <MobileResponsiveLayout
        enablePullToRefresh={true}
        onRefresh={handleRefresh}
        cartItemCount={cartItemCount}
        onCartOpen={handleCartOpen}
      >
                        <div className="min-h-screen bg-background smooth-scroll">
          <CustomCursor />
          <UltraNavbar
            cartItemCount={cartItemCount}
            onCartOpen={handleCartOpen}
          />
          <HeroSection />
          <ProductCarousel />
          <ProductGrid />
          <ProductPageSection />
          <BrandStorySection />
          <SocialProofSection />
          <CartCheckoutSection />
        </div>
      </MobileResponsiveLayout>
    </ErrorBoundary>
  );
};

export default Index;
