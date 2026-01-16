import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

const Hero = () => {
  const scrollToProducts = () => {
    const productsSection = document.getElementById("products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10" />
      
      <div className="relative max-w-5xl mx-auto text-center z-10">
        <div className="animate-fade-in">
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold text-foreground mb-6 leading-tight">
            Aromë e Vërtetë,
            <br />
            <span className="text-primary">Traditë e Pastër</span>
          </h1>
          
          <p className="font-body text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Çdo kavanoz ajvari është një udhëtim në shijen e traditës sonë. 
            Nga kopshti në tryezën tuaj, me dashurinë e një recete që kalon breza.
          </p>
          
          <div className="flex justify-center">
            <Button
              variant="order"
              size="lg"
              onClick={scrollToProducts}
              className="text-lg px-12 py-7 rounded-full shadow-2xl hover:bg-primary/90"
            >
              Shiko Produktet
            </Button>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-8 h-8 text-primary" />
        </div>
      </div>
      
      {/* Foto e ajvarit në anën e majtë */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:block animate-fade-in" style={{ animationDelay: "0.5s" }}>
        <div className="relative group">
          <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl transform rotate-6 group-hover:rotate-12 transition-transform duration-500" />
          <img
            src="/ajvar-i-embel.jpg"
            alt="Kavanoz ajvari tradicional"
            className="relative w-32 h-48 object-cover rounded-2xl shadow-2xl border-4 border-background transform -rotate-6 group-hover:rotate-0 transition-all duration-500 hover:scale-105"
          />
          <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
            100% Natyral
          </div>
        </div>
      </div>

      {/* Foto e ajvarit në anën e djathtë */}
      <div className="absolute right-8 top-1/3 hidden lg:block animate-fade-in" style={{ animationDelay: "0.8s" }}>
        <div className="relative group">
          <div className="absolute inset-0 bg-secondary/20 rounded-2xl blur-xl transform -rotate-12 group-hover:-rotate-6 transition-transform duration-500" />
          <img
            src="/ajvar-djeges.jpg"
            alt="Ajvar i freskët në kavanoz"
            className="relative w-28 h-40 object-cover rounded-2xl shadow-2xl border-4 border-background transform rotate-12 group-hover:rotate-6 transition-all duration-500 hover:scale-105"
          />
          <div className="absolute -top-2 -left-2 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
          Tradicionale
          </div>
        </div>
      </div>

      {/* Foto e vogël në fund të majtë për mobile */}
      <div className="absolute bottom-20 left-6 lg:hidden animate-fade-in" style={{ animationDelay: "1s" }}>
        <div className="relative">
          <img
            src="/ajvar-i-embel.jpg"
            alt="Ajvar tradicional"
            className="w-16 h-16 object-cover rounded-xl shadow-lg border-2 border-background hover:scale-110 transition-transform duration-300"
          />
        </div>
      </div>

      {/* Foto e vogël në fund të djathtë për mobile */}
      <div className="absolute bottom-32 right-6 lg:hidden animate-fade-in" style={{ animationDelay: "1.2s" }}>
        <div className="relative">
          <img
            src="/ajvar-djeges.jpg"
            alt="Kavanoz ajvari"
            className="w-16 h-16 object-cover rounded-xl shadow-lg border-2 border-background hover:scale-110 transition-transform duration-300"
          />
        </div>
      </div>
      
      {/* Background blur effects */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-40 left-20 w-40 h-40 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-accent/20 rounded-full blur-2xl animate-float" style={{ animationDelay: "2s" }} />
    </section>
  );
};

export default Hero;
