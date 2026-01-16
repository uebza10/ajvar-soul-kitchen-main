import { Button } from "@/components/ui/button";
import { ShoppingCart, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { getTotalItems } = useCart();
  const navigate = useNavigate();
  const totalItems = getTotalItems();

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex justify-between items-center gap-2 sm:gap-4">
            <div 
              className="flex items-center gap-2 cursor-pointer flex-shrink min-w-0"
              onClick={() => navigate("/")}
            >
              <img 
              src="/logo.png" 
              alt="NONAS" 
              className="h-8 w-8 sm:h-10 sm:w-10 object-contain"
              />
              <h1 className="font-display text-lg sm:text-2xl md:text-3xl font-bold text-primary truncate">
             NONAS
              </h1>
            </div>
            
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <Button
                variant="default"
                size="sm"
                onClick={() => navigate("/quick-order")}
                className="flex items-center gap-2 rounded-full px-4 sm:px-6 hover:bg-primary/80"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="font-body">Porosit Tani</span>
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/checkout")}
                className="relative rounded-full px-3 sm:px-4 hover:bg-primary/10 hover:border-primary/50"
              >
                <ShoppingCart className="w-4 h-4 sm:mr-2" />
                <span className="font-body hidden sm:inline">Shporta</span>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-primary text-primary-foreground w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-xs font-bold">
                    {totalItems}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
