import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { products, Product } from "@/types/product";
import { useState } from "react";
import { toast } from "sonner";
import { Plus, Minus } from "lucide-react";
import { sendOrderToTelegram } from "@/lib/telegram";

interface QuickOrderDialogProps {
  open: boolean;
  onClose: () => void;
}

const QuickOrderDialog = ({ open, onClose }: QuickOrderDialogProps) => {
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

    console.log("Quick order submitted:", orderDetails);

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

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl sm:text-3xl font-bold">
            Porosit
          </DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Products Selection */}
          <div>
            <h3 className="font-display text-xl font-semibold mb-4">Zgjidhni Produktet</h3>
            <div className="space-y-3">
              {products.map((product) => {
                const quantity = quantities[product.id] || 0;
                return (
                  <Card key={product.id} className="border-2">
                    <CardContent className="p-4">
                      <div className="flex gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-display text-base sm:text-lg font-bold truncate">
                            {product.name}
                          </h4>
                          <div className="mb-2">
                            <p className="font-mono text-sm font-bold text-primary tracking-wide">
                              €{product.price.toFixed(2)}
                            </p>
                            <p className="text-xs text-orange-600 font-medium">
                              Pako prej 4 copësh
                            </p>
                          </div>
                          <div className="flex items-center justify-center">
                            <div className="flex items-center border-2 border-primary/30 rounded-lg overflow-hidden shadow-sm">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => updateQuantity(product.id, quantity - 4)}
                                disabled={quantity === 0}
                                className="h-8 w-8 rounded-none hover:bg-primary/15 hover:text-primary transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </Button>
                              <span className="font-body font-semibold px-3 min-w-[40px] text-center text-sm">
                                {quantity} ({Math.floor(quantity / 4)} pako)
                              </span>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => updateQuantity(product.id, quantity + 4)}
                                className="h-8 w-8 rounded-none hover:bg-primary/15 hover:text-primary transition-colors"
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
              <Card className="mt-4 border-2 border-primary/20 bg-primary/5">
                <CardContent className="p-4">
                  <div className="flex justify-between items-center">
                    <span className="font-display text-lg font-bold">Totali:</span>
                    <span className="font-mono text-2xl font-bold text-primary tracking-wide">
                      €{totalAmount.toFixed(2)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Order Form */}
          <div>
            <h3 className="font-display text-xl font-semibold mb-4">Të Dhënat Tuaja</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="quick-name" className="font-body text-sm">
                  Emri dhe Mbiemri *
                </Label>
                <Input
                  id="quick-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-1 h-10 font-body text-sm"
                  placeholder="Emri juaj"
                />
              </div>

              <div>
                <Label htmlFor="quick-email" className="font-body text-sm">
                  Email *
                </Label>
                <Input
                  id="quick-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-1 h-10 font-body text-sm"
                  placeholder="emri@example.com"
                />
              </div>

              <div>
                <Label htmlFor="quick-phone" className="font-body text-sm">
                  Telefoni *
                </Label>
                <Input
                  id="quick-phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="mt-1 h-10 font-body text-sm"
                  placeholder="+383 XX XXX XXX"
                />
              </div>

              <div>
                <Label htmlFor="quick-address" className="font-body text-sm">
                  Adresa *
                </Label>
                <Textarea
                  id="quick-address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="mt-1 font-body text-sm"
                  placeholder="Adresa juaj"
                  rows={2}
                />
              </div>

              <div>
                <Label htmlFor="quick-notes" className="font-body text-sm">
                  Shënime
                </Label>
                <Textarea
                  id="quick-notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  className="mt-1 font-body text-sm"
                  placeholder="Shënime shtesë..."
                  rows={2}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  className="flex-1 font-body"
                >
                  Anulo
                </Button>
                <Button
                  type="submit"
                  variant="order"
                  className="flex-1"
                  disabled={selectedProducts.length === 0 || selectedProducts.some(item => item.quantity === 0 || item.quantity % 4 !== 0)}
                >
                  Porosit
                </Button>
              </div>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default QuickOrderDialog;
