import { useParams, useNavigate } from "react-router-dom";
import { products, Product } from "@/types/product";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ArrowLeft, Plus, Minus, ShoppingCart, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, getTotalItems } = useCart();
  const [mainQuantity, setMainQuantity] = useState(4); // Start with 1 package (4 pieces)
  const [otherQuantities, setOtherQuantities] = useState<{[key: string]: number}>({});
  const [showCartButton, setShowCartButton] = useState(false);

  const totalItems = getTotalItems();

  const product = products.find((p) => p.id === id);
  const otherProducts = products.filter((p) => p.id !== id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold mb-4">Produkti nuk u gjet</h1>
          <Button onClick={() => navigate("/")}>Kthehu në faqen kryesore</Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = (prod: Product, quantity: number) => {
    // Validate package quantity
    if (quantity === 0 || quantity % 4 !== 0) {
      toast.error("Produktet shiten në pako prej 4 copësh!");
      return;
    }
    
    addToCart(prod, quantity);
    setShowCartButton(true);
    const packages = Math.floor(quantity / 4);
    toast.success(`${prod.name} u shtua në shportë!`, {
      description: `Sasia: ${packages} pako (${quantity} copë)`,
      action: {
        label: "Shko tek Shporta",
        onClick: () => navigate("/checkout"),
      },
    });
  };

  const handleMainOrder = () => {
    // Ensure we're passing a valid package quantity
    const validQuantity = mainQuantity % 4 === 0 ? mainQuantity : Math.floor(mainQuantity / 4) * 4 + 4;
    navigate(`/quick-order?product=${product.id}&quantity=${validQuantity}`);
  };

  const handleAddToCartMain = () => {
    handleAddToCart(product, mainQuantity);
  };

  const updateOtherQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity < 0) return;
    // Ensure quantity is always a multiple of 4 (package size)
    const roundedQuantity = Math.floor(newQuantity / 4) * 4;
    setOtherQuantities({ ...otherQuantities, [productId]: roundedQuantity });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-16 sm:mb-20 animate-fade-in">
          <div className="animate-scale-in">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-auto rounded-2xl sm:rounded-3xl shadow-2xl"
            />
          </div>

          <div className="flex flex-col justify-center">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6">
              {product.name}
            </h1>
            
            <p className="font-body text-lg sm:text-xl text-muted-foreground mb-4 sm:mb-6">
              {product.description}
            </p>

            <p className="font-body text-base sm:text-lg text-foreground mb-6 sm:mb-8 leading-relaxed">
              {product.details}
            </p>

       

            <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
              <span className="font-display text-3xl sm:text-4xl font-bold text-primary">
                €{product.price.toFixed(2)}
              </span>
              <span className="font-body text-sm sm:text-base text-muted-foreground">/ kavanoz</span>
            </div>

            <div className="mb-4">
              <p className="text-sm text-orange-600 font-medium">
                🍯 Shitet në pako prej 4 copësh
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
              <div className="flex items-center justify-center border-2 border-primary/30 rounded-xl overflow-hidden shadow-sm">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMainQuantity(Math.max(4, mainQuantity - 4))}
                  className="rounded-none h-12 w-12 hover:bg-primary/15 hover:text-primary transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="font-body text-lg font-semibold px-6 sm:px-8 min-w-[80px] text-center">
                  {mainQuantity} ({Math.floor(mainQuantity / 4)} pako)
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMainQuantity(mainQuantity + 4)}
                  className="rounded-none h-12 w-12 hover:bg-primary/15 hover:text-primary transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="flex gap-3 flex-1">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleAddToCartMain}
                  className="flex-1 text-base sm:text-lg px-6 py-6 rounded-full border-2"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Shto në Shportë
                </Button>
                
                <Button
                  variant="order"
                  size="lg"
                  onClick={handleMainOrder}
                  className="flex-1 text-base sm:text-lg px-6 py-6 rounded-full"
                >
                  Porosit Tani
                </Button>
              </div>
            </div>

            {showCartButton && totalItems > 0 && (
              <div className="mb-6 sm:mb-8 animate-fade-in">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate("/checkout")}
                  className="w-full text-base sm:text-lg px-8 py-6 rounded-full border-2 border-primary bg-primary/10 hover:bg-primary/20"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Shko tek Shporta ({totalItems} produkte)
                </Button>
              </div>
            )}
          </div>
        </div>

        {otherProducts.length > 0 && (
          <div className="border-t border-border pt-16 animate-fade-in">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-8">
              Ju mund të pëlqejë edhe
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {otherProducts.map((otherProduct) => {
                const quantity = otherQuantities[otherProduct.id] || 0;
                
                return (
                  <Card
                    key={otherProduct.id}
                    className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl overflow-hidden group flex"
                  >
                    <div className="relative overflow-hidden w-32 sm:w-36 flex-shrink-0">
                      <img
                        src={otherProduct.image}
                        alt={otherProduct.name}
                        className="w-full h-full object-cover cursor-pointer hover:scale-110 transition-transform duration-300"
                        onClick={() => navigate(`/product/${otherProduct.id}`)}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                    </div>
                    <CardContent className="p-4 flex-1">
                      <h3 className="font-display text-lg sm:text-xl font-bold mb-2 cursor-pointer hover:text-primary transition-colors"
                          onClick={() => navigate(`/product/${otherProduct.id}`)}>
                        {otherProduct.name}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground mb-3 line-clamp-2">
                        {otherProduct.description}
                      </p>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-display text-xl font-bold text-primary">
                          €{otherProduct.price.toFixed(2)}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <div className="flex items-center border border-primary/30 rounded-lg overflow-hidden flex-1 shadow-sm">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateOtherQuantity(otherProduct.id, quantity - 4)}
                            disabled={quantity === 0}
                            className="rounded-none h-8 w-8 p-0 hover:bg-primary/15 hover:text-primary transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="font-body text-sm font-semibold px-2 flex-1 text-center">
                            {quantity} ({Math.floor(quantity / 4)} pako)
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateOtherQuantity(otherProduct.id, quantity + 4)}
                            className="rounded-none h-8 w-8 p-0 hover:bg-primary/15 hover:text-primary transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                        
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            if (quantity > 0) {
                              handleAddToCart(otherProduct, quantity);
                              updateOtherQuantity(otherProduct.id, 0);
                            }
                          }}
                          disabled={quantity === 0}
                          className="flex-1 h-8 text-xs"
                        >
                          <ShoppingCart className="w-3 h-3 mr-1" />
                          Shto
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
