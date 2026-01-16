import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Product } from "@/types/product";

interface ProductSectionProps {
  product: Product;
  index: number;
}

const ProductSection = ({ product, index }: ProductSectionProps) => {
  const [scale, setScale] = useState(0.8);
  const [opacity, setOpacity] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const scrollProgress = Math.min(
              (entry.intersectionRatio * 1.5),
              1
            );
            setScale(0.8 + scrollProgress * 0.2);
            setOpacity(scrollProgress);
          }
        });
      },
      {
        threshold: Array.from({ length: 100 }, (_, i) => i / 100),
        rootMargin: "-10% 0px -10% 0px"
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleOrderClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-2xl w-full text-center">
        <div
          className="transition-all duration-700 ease-out"
          style={{
            transform: `scale(${scale})`,
            opacity: opacity,
          }}
        >
          <div className="mb-8 animate-float">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-auto rounded-3xl shadow-2xl"
            />
          </div>
          
          <h2 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-4">
            {product.name}
          </h2>
          
          <p className="font-body text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto">
            {product.description}
          </p>
          
          <Button
            variant="order"
            size="lg"
            onClick={handleOrderClick}
            className="text-lg px-12 py-6 rounded-full"
          >
            Porosit Tani
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
