import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useMemo } from "react";

interface Review {
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
}

const allReviews: Review[] = [
  {
    name: "Elira Hoxha",
    location: "Tiranë",
    rating: 5,
    comment: "Ajvari më i mirë që kam provuar ndonjëherë! Më kujton shijen e ajvarit të gjyshes time. Çdo kavanoz është plot me dashuri dhe cilësi.",
    date: "Shkurt 2025"
  },
  {
    name: "Besnik Krasniqi",
    location: "Prishtinë",
    rating: 5,
    comment: "E porositëm për festën familjare dhe të gjithë mbetën të mahnitur. Shija autentike dhe cilësia e lartë. Definitivisht do të porositim përsëri!",
    date: "Janar 2025"
  },
  {
    name: "Ardiana Berisha",
    location: "Durrës",
    rating: 5,
    comment: "Si kuzhiniere profesionale, jam shumë e vështirë për t'u kënaqur, por ky ajvar është thjesht i përkryer. Përbërësit natyralë dhe shija e vërtetë e speces së pjekur.",
    date: "Dhjetor 2024"
  },
  {
    name: "Fatos Mustafa",
    location: "Shkodër",
    rating: 5,
    comment: "Ajvari pikant është favoriti im! Balanca e përsosur e shijes dhe nxehtësisë. E ha me çdo gjë - bukë, mish, perime. Thjesht i mrekullueshëm!",
    date: "Nëntor 2024"
  },
  {
    name: "Manjola Tafa",
    location: "Vlorë",
    rating: 5,
    comment: "Çdo herë që hap kavanozin, aroma më transporton në kopshtin e nënës time. Ajvar i vërtetë, i bërë me zemër. Faleminderit për këtë shije të mrekullueshme!",
    date: "Mars 2025"
  },
  {
    name: "Driton Ahmeti",
    location: "Pejë",
    rating: 5,
    comment: "E bleva për here të parë dhe u bë puna ime e përhershme. Cilësi e papërsëritshme, shije autentike. Rekomandoj për të gjithë!",
    date: "Shkurt 2025"
  },
  {
    name: "Gentiana Rexha",
    location: "Elbasan",
    rating: 5,
    comment: "Si person që rritet me ajvar të shtëpisë, mund të them se ky është ndër më të mirët që kam provuar. Përbërës natyralë dhe shije e përsosur.",
    date: "Janar 2025"
  },
  {
    name: "Agron Sylaj",
    location: "Mitrovicë",
    rating: 5,
    comment: "Ajvari mild është i përkryer për fëmijët tanë, ndërsa ne të rriturit preferojmë të pikantin. Cilësi e lartë në të dyja variatet!",
    date: "Dhjetor 2024"
  },
  {
    name: "Florinda Gashi",
    location: "Fier",
    rating: 5,
    comment: "Kam porositur për dasma dhe të gjithë të ftuarit pyesin nga e kemi marrë. Shërbim i shkëlqyer dhe produkt i jashtëzakonshëm!",
    date: "Nëntor 2024"
  },
  {
    name: "Valdrin Berisha",
    location: "Gjakovë",
    rating: 5,
    comment: "E përdor për biznesin tim të restorantit dhe klientët janë të mahnitur. Shija autentike që i mbajnë duke ardhur përsëri.",
    date: "Tetor 2024"
  },
  {
    name: "Eriona Kalaj",
    location: "Korçë",
    rating: 5,
    comment: "Ajvari i gjyshes time ishte standard i artë, por ky e kalon edhe atë! Texture i përsosur dhe shije që të mbetet në mend.",
    date: "Shtator 2024"
  },
  {
    name: "Ilir Kelmendi",
    location: "Ferizaj",
    rating: 5,
    comment: "Blej rregullisht për të gjithë familjen. Përmbajtja natyrale dhe procesi i përgatitjes tradicionale vërtet ndjehet në shije.",
    date: "Gusht 2024"
  }
];

// Funksion për të marrë reviews të ndryshme çdo ditë
const getDailyReviews = (): Review[] => {
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  
  // Përdor ditën e vitit si seed për randomization
  const seed = dayOfYear;
  const shuffled = [...allReviews];
  
  // Simple seeded shuffle
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(((seed + i) * 9301 + 49297) % 233280 / 233280 * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  // Merr 4 reviews të para
  return shuffled.slice(0, 4);
};

const Reviews = () => {
  // Merr reviews të ndryshme çdo ditë
  const dailyReviews = useMemo(() => getDailyReviews(), []);

  return (
    <section className="py-24 px-6 bg-card">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-4">
            Çfarë Thonë Klientët Tanë
          </h2>
          <p className="font-body text-xl text-muted-foreground max-w-2xl mx-auto">
            Mijëra familje në të gjithë Shqipërinë dhe Kosovën besojnë tek cilësia jonë
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {dailyReviews.map((review, index) => (
            <Card 
              key={`${review.name}-${review.location}`} 
              className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                
                <p className="font-body text-lg text-foreground mb-6 leading-relaxed italic">
                  "{review.comment}"
                </p>
                
                <div className="flex justify-between items-center pt-4 border-t border-border">
                  <div>
                    <p className="font-display font-semibold text-foreground">
                      {review.name}
                    </p>
                    <p className="font-body text-sm text-muted-foreground">
                      {review.location}
                    </p>
                  </div>
                  <p className="font-body text-sm text-muted-foreground">
                    {review.date}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-6 py-3 rounded-full">
            <Star className="w-6 h-6 fill-primary text-primary" />
            <span className="font-display text-2xl font-bold text-foreground">4.9</span>
            <span className="font-body text-muted-foreground">/ 5.0 nga 1200+ vlerësime</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
