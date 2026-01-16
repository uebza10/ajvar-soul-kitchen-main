import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import { toast } from "sonner";
import { Trash2, Plus, Minus } from "lucide-react";
import Navbar from "@/components/Navbar";
import { sendOrderToTelegram } from "@/lib/telegram";

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
  });

  const totalPrice = getTotalPrice();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate package quantities
    const invalidItems = cart.filter(item => item.quantity === 0 || item.quantity % 4 !== 0);
    if (invalidItems.length > 0) {
      toast.error("Produktet shiten në pako prej 4 copësh! Kontrollo sasitë në shportë.");
      return;
    }
    
    const orderDetails = {
      customer: formData,
      products: cart.map(item => ({
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
      })),
      total: totalPrice,
      date: new Date().toISOString(),
    };

    console.log("Order submitted:", orderDetails);
    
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
    
    clearCart();
    setTimeout(() => navigate("/"), 2000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center max-w-md px-6">
          <h1 className="font-display text-4xl font-bold mb-4">Shporta është bosh</h1>
          <p className="font-body text-muted-foreground mb-8">
            Shtoni produkte në shportë për të vazhduar me porosinë
          </p>
          <Button
            variant="order"
            size="lg"
            onClick={() => navigate("/")}
            className="rounded-full px-8"
          >
            Shiko Produktet
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto">
          {/* Cart Items */}
          <div className="animate-fade-in">
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Shporta Juaj</h2>
            <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-sm text-orange-700 font-medium">
                🍯 Produktet shiten në pako prej 4 copësh. Sasitë janë të rrumbullakësuara automatikisht.
              </p>
            </div>
            
            <div className="space-y-4 mb-6">
              {cart.map((item) => (
                <Card key={item.product.id} className="border-2">
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                      
                      <div className="flex-1">
                        <h3 className="font-display text-xl font-bold mb-1">
                          {item.product.name}
                        </h3>
                        <p className="font-body text-sm font-medium text-primary mb-2">
                          {Math.floor(item.quantity / 4)} pako ({item.quantity} copë)
                        </p>
                        <p className="font-body text-muted-foreground text-sm mb-3">
                          €{item.product.price.toFixed(2)} / kavanoz
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border-2 border-primary/30 rounded-xl overflow-hidden shadow-sm">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => updateQuantity(item.product.id, item.quantity - 4)}
                              className="h-8 w-8 rounded-none hover:bg-primary/15 hover:text-primary transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <div className="font-body font-semibold px-3 min-w-[70px] text-center">
                              <div className="text-base font-bold">{item.quantity}</div>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => updateQuantity(item.product.id, item.quantity + 4)}
                              className="h-8 w-8 rounded-none hover:bg-primary/15 hover:text-primary transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <span className="font-display text-lg font-bold">
                              €{(item.product.price * item.quantity).toFixed(2)}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border-2 border-primary/20 bg-primary/5">
              <CardContent className="p-6">
                <div className="flex justify-between items-center">
                  <span className="font-display text-2xl font-bold">Totali:</span>
                  <span className="font-display text-3xl font-bold text-primary">
                    €{totalPrice.toFixed(2)}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Form */}
          <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Të Dhënat Tuaja</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="font-body text-base">
                  Emri dhe Mbiemri *
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-2 h-12 font-body"
                  placeholder="Shkruani emrin tuaj të plotë"
                />
              </div>

              <div>
                <Label htmlFor="email" className="font-body text-base">
                  Email *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-2 h-12 font-body"
                  placeholder="emri@example.com"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="font-body text-base">
                  Numri i Telefonit *
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="mt-2 h-12 font-body"
                  placeholder="+383 XX XXX XXX"
                />
              </div>

              <div>
                <Label htmlFor="address" className="font-body text-base">
                  Adresa e Dorëzimit *
                </Label>
                <Textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="mt-2 font-body"
                  placeholder="Rruga, Nr, Qyteti, Shteti"
                  rows={4}
                />
              </div>

              <div>
                <Label htmlFor="notes" className="font-body text-base">
                  Shënime Shtesë
                </Label>
                <Textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  className="mt-2 font-body"
                  placeholder="Ndonjë kërkesë ose shënim special..."
                  rows={4}
                />
              </div>

              <Button
                type="submit"
                variant="order"
                size="lg"
                className="w-full text-lg py-7 rounded-full"
                disabled={cart.some(item => item.quantity === 0 || item.quantity % 4 !== 0)}
              >
                Konfirmo Porosinë - €{totalPrice.toFixed(2)}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
