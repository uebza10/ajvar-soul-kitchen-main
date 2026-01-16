import { products } from "@/types/product";
import ProductSection from "@/components/ProductSection";
import Hero from "@/components/Hero";
import Reviews from "@/components/Reviews";
import SocialMedia from "@/components/SocialMedia";
import Navbar from "@/components/Navbar";

const Index = () => {
  return (
    <div className="bg-background">
      <Navbar />

      <Hero />

      <div id="products" className="pt-12">
        {products.map((product, index) => (
          <ProductSection key={product.id} product={product} index={index} />
        ))}
      </div>

      <Reviews />

      <SocialMedia />

      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-6 text-center">
            <div className="flex flex-col items-center mb-4">
            <img src="/logo.png" alt="NONAS Logo" className="h-12 w-auto mb-2" />
            <h2 className="font-display text-2xl font-bold text-foreground">
              NONAS
            </h2>
            </div>
          <p className="font-body text-muted-foreground mb-4">
            Gatuar me dashuri dhe traditë që nga viti 1985
          </p>
          <p className="font-body text-sm text-muted-foreground">
            © 2025 NONAS. Të gjitha të drejtat e rezervuara.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
