import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { products } from "@/types/product";
import { useState } from "react";
import { toast } from "sonner";
import { Plus, Minus, X } from "lucide-react";
import { sendOrderToTelegram } from "@/lib/telegram";

interface QuickOrderProps {
  isOpen: boolean;
  onClose: () => void;
}

const QuickOrder = ({ isOpen, onClose }: QuickOrderProps) => {
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
  });

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity < 0) return;
    // Ensure quantity is always a multiple of 4 (package size)
    const roundedQuantity = Math.floor(newQuantity / 4) * 4;
    setQuantities({ ...quantities, [productId]: roundedQuantity });
  };

  const selectedProducts = products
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


    // Send order to Telegram
    const telegramSent = await sendOrderToTelegram(orderDetails);

    toast.success("Porosia juaj është dërguar me sukses!", {
      description: telegramSent 
        ? "Do të kontaktoheni së shpejti nga stafi ynë." 
        : "Do të kontaktoheni së shpejti nga stafi ynë.",
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      notes: "",
    });
    setQuantities({});
    onClose();
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background">
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <div className="bg-primary/10 border-b border-border p-4">
          <div className="container mx-auto flex items-center justify-between">
            <h1 className="font-display text-2xl md:text-3xl font-bold text-primary">
              Porosit
            </h1>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="rounded-full hover:bg-primary/20"
            >
              <X className="w-6 h-6" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="container mx-auto p-4 max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Products Selection */}
              <div>
                <h2 className="font-display text-xl font-semibold mb-6 text-primary">
                  Zgjidhni Produktet
                </h2>
                <div className="space-y-4">
                  {products.map((product) => {
                    const quantity = quantities[product.id] || 0;
                    return (
                      <Card 
                        key={product.id} 
                        className={`border-2 transition-all duration-200 ${
                          quantity > 0 ? 'border-primary/50 bg-primary/5' : 'border-border hover:border-primary/30'
                        }`}
                      >
                        <CardContent className="p-4">
                          <div className="flex gap-4">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-20 h-20 object-cover rounded-lg border-2 border-background shadow-md"
                            />
                            <div className="flex-1 min-w-0">
                              <h3 className="font-display text-lg font-bold text-foreground mb-1">
                                {product.name}
                              </h3>
                              <div className="mb-3">
                                <p className="font-mono text-base font-bold text-primary tracking-wide">
                                  €{product.price.toFixed(2)}
                                </p>
                                <p className="text-xs text-orange-600 font-medium">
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
                                    className="h-9 w-9 rounded-none hover:bg-primary/15 hover:text-primary transition-colors"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </Button>
                                  <span className="font-body font-bold px-4 min-w-[50px] text-center">
                                    {quantity} ({Math.floor(quantity / 4)} pako)
                                  </span>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => updateQuantity(product.id, quantity + 4)}
                                    className="h-9 w-9 rounded-none hover:bg-primary/15 hover:text-primary transition-colors"
                                  >
                                    <Plus className="w-3 h-3" />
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
                    <CardContent className="p-4">
                      <div className="flex justify-between items-center">
                        <span className="font-display text-xl font-bold">Totali:</span>
                        <span className="font-mono text-3xl font-bold text-primary tracking-wide">
                          €{totalAmount.toFixed(2)}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Order Form */}
              <div className="lg:pl-8">
                <h2 className="font-display text-xl font-semibold mb-6 text-primary">
                  Të Dhënat Tuaja
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="quick-name" className="font-body font-semibold">
                      Emri dhe Mbiemri *
                    </Label>
                    <Input
                      id="quick-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="mt-2 h-12 font-body border-2 focus:border-primary"
                      placeholder="Emri juaj"
                    />
                  </div>

                  <div>
                    <Label htmlFor="quick-email" className="font-body font-semibold">
                      Email *
                    </Label>
                    <Input
                      id="quick-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="mt-2 h-12 font-body border-2 focus:border-primary"
                      placeholder="emri@example.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="quick-phone" className="font-body font-semibold">
                      Telefoni *
                    </Label>
                    <Input
                      id="quick-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="mt-2 h-12 font-body border-2 focus:border-primary"
                      placeholder="+383 XX XXX XXX"
                    />
                  </div>

                  <div>
                    <Label htmlFor="quick-address" className="font-body font-semibold">
                      Adresa *
                    </Label>
                    <Textarea
                      id="quick-address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      className="mt-2 font-body border-2 focus:border-primary"
                      placeholder="Adresa juaj e plotë"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="quick-notes" className="font-body font-semibold">
                      Shënime (opsionale)
                    </Label>
                    <Textarea
                      id="quick-notes"
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      className="mt-2 font-body border-2 focus:border-primary"
                      placeholder="Shënime shtesë për porosinë..."
                      rows={2}
                    />
                  </div>

                  <div className="flex gap-4 pt-6">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        // Reset form dhe quantities
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          address: "",
                          notes: "",
                        });
                        setQuantities({});
                        onClose();
                      }}
                      className="flex-1 h-12 font-body border-2 hover:bg-secondary/20"
                    >
                      Anulo
                    </Button>
                    <Button
                      type="submit"
                      variant="order"
                      className="flex-1 h-12 hover:bg-primary/80"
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
    </div>
  );
};

export default QuickOrder;