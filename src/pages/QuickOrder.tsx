import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { products } from "@/types/product";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Plus, Minus, ArrowLeft } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { sendOrderToTelegram } from "@/lib/telegram";

const QuickOrderPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
  });

  // Pre-select product nga URL parameters
  useEffect(() => {
    const productId = searchParams.get("product");
    const quantity = searchParams.get("quantity");
    
    if (productId && quantity) {
      setQuantities({ [productId]: parseInt(quantity) });
    }
  }, [searchParams]);

  // Nëse ka produkt të pre-selected, trego vetëm atë
  const preSelectedProductId = searchParams.get("product");
  const displayProducts = preSelectedProductId 
    ? products.filter(p => p.id === preSelectedProductId)
    : products;

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity < 0) return;
    // Ensure quantity is always a multiple of 4 (package size)
    const roundedQuantity = Math.floor(newQuantity / 4) * 4;
    setQuantities({ ...quantities, [productId]: roundedQuantity });
  };

  const selectedProducts = displayProducts
    .filter(p => (quantities[p.id] || 0) > 0)
    .map(p => ({ product: p, quantity: quantities[p.id] }));

  const totalAmount = selectedProducts.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedProducts.length === 0) {
      toast.error("Zgjidhni të paktën një produkt!");
      return;
    }

    // Check package-based quantity restriction (must be multiples of 4)
    const invalidProducts = selectedProducts.filter(item => item.quantity === 0 || item.quantity % 4 !== 0);
    if (invalidProducts.length > 0) {
      toast.error("Produktet shiten në pako prej 4 copësh!");
      return;
    }

    const orderDetails = {
      customer: formData,
      products: selectedProducts.map(item => ({
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
      })),
      total: totalAmount,
      date: new Date().toISOString(),
    };

    console.log("Quick order submitted:", orderDetails);

    // Send order to Telegram
    const telegramSent = await sendOrderToTelegram(orderDetails);
    
    toast.success("Porosia juaj është dërguar me sukses!", {
      description: telegramSent 
        ? "Do të kontaktoheni së shpejti nga stafi ynë." 
        : "Do të kontaktoheni së shpejti nga stafi ynë.",
    });

    // Reset dhe kthehu në home (clear URL parameters)
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      notes: "",
    });
    setQuantities({});
    navigate("/", { replace: true });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCancel = () => {
    // Reset everything
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      notes: "",
    });
    setQuantities({});
    // Clear URL parameters dhe kthehu në home
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/")}
            className="rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary">
            Porosit
          </h1>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Products Selection */}
            <div>
              <h2 className="font-display text-2xl font-semibold mb-6 text-primary">
                {preSelectedProductId ? "Produkti i Zgjedhur" : "Zgjidhni Produktet"}
              </h2>
              <div className="space-y-4">
                {displayProducts.map((product) => {
                  const quantity = quantities[product.id] || 0;
                  return (
                    <Card 
                      key={product.id} 
                      className={`border-2 transition-all duration-200 ${
                        quantity > 0 ? 'border-primary/50 bg-primary/5' : 'border-border hover:border-primary/30'
                      }`}
                    >
                      <CardContent className="p-6">
                        <div className="flex gap-4">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-24 h-24 object-cover rounded-xl border-2 border-background shadow-md"
                          />
                          <div className="flex-1 min-w-0">
                            <h3 className="font-display text-xl font-bold text-foreground mb-2">
                              {product.name}
                            </h3>
                            <p className="font-body text-muted-foreground mb-2">
                              {product.description}
                            </p>
                            <div className="mb-4">
                              <p className="font-mono text-lg font-bold text-primary tracking-wide">
                                €{product.price.toFixed(2)}
                              </p>
                              <p className="text-sm text-orange-600 font-medium">
                                Pako prej 4 copësh
                              </p>
                            </div>
                            <div className="flex items-center justify-center">
                              <div className="flex items-center bg-background border-2 border-primary/30 rounded-xl overflow-hidden shadow-sm">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => updateQuantity(product.id, quantity - 4)}
                                  disabled={quantity === 0}
                                  className="h-11 w-11 rounded-none hover:bg-primary/15 hover:text-primary transition-colors"
                                >
                                  <Minus className="w-4 h-4" />
                                </Button>
                                <span className="font-body font-bold px-5 min-w-[70px] text-center text-lg">
                                  {quantity} ({Math.floor(quantity / 4)} pako)
                                </span>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => updateQuantity(product.id, quantity + 4)}
                                  className="h-11 w-11 rounded-none hover:bg-primary/15 hover:text-primary transition-colors"
                                >
                                  <Plus className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {selectedProducts.length > 0 && (
                <Card className="mt-6 border-2 border-primary bg-primary/10">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center">
                      <span className="font-display text-2xl font-bold">Totali:</span>
                      <span className="font-mono text-4xl font-bold text-primary tracking-wide">
                        €{totalAmount.toFixed(2)}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Order Form */}
            <div className="lg:pl-8">
              <h2 className="font-display text-2xl font-semibold mb-6 text-primary">
                Të Dhënat Tuaja
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="quick-name" className="font-body text-base font-semibold">
                    Emri dhe Mbiemri *
                  </Label>
                  <Input
                    id="quick-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="mt-2 h-14 font-body text-base border-2 focus:border-primary"
                    placeholder="Emri juaj"
                  />
                </div>

                <div>
                  <Label htmlFor="quick-email" className="font-body text-base font-semibold">
                    Email *
                  </Label>
                  <Input
                    id="quick-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="mt-2 h-14 font-body text-base border-2 focus:border-primary"
                    placeholder="emri@example.com"
                  />
                </div>

                <div>
                  <Label htmlFor="quick-phone" className="font-body text-base font-semibold">
                    Telefoni *
                  </Label>
                  <Input
                    id="quick-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="mt-2 h-14 font-body text-base border-2 focus:border-primary"
                    placeholder="+383 XX XXX XXX"
                  />
                </div>

                <div>
                  <Label htmlFor="quick-address" className="font-body text-base font-semibold">
                    Adresa *
                  </Label>
                  <Textarea
                    id="quick-address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="mt-2 font-body text-base border-2 focus:border-primary"
                    placeholder="Adresa juaj e plotë"
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="quick-notes" className="font-body text-base font-semibold">
                    Shënime (opsionale)
                  </Label>
                  <Textarea
                    id="quick-notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    className="mt-2 font-body text-base border-2 focus:border-primary"
                    placeholder="Shënime shtesë për porosinë..."
                    rows={3}
                  />
                </div>

                <div className="flex gap-4 pt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancel}
                    className="flex-1 h-14 font-body text-base border-2 hover:bg-secondary/20"
                  >
                    Anulo
                  </Button>
                  <Button
                    type="submit"
                    variant="order"
                    className="flex-1 h-14 font-body text-base hover:bg-primary/80"
                    disabled={selectedProducts.length === 0 || selectedProducts.some(item => item.quantity === 0 || item.quantity % 4 !== 0)}
                  >
                    Porosit Tani
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickOrderPage;