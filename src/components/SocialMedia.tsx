import { Instagram, Facebook, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Placeholder images - mund t'i ndryshosh me fotot e vërteta
const socialPosts = [
  {
    id: 1,
    image: "/social-photo.png",
    caption: "Kafshatë pas kafshate, ndjen shijen e vërtetë të shtëpisë. #NonasAjvar",
    platform: "instagram",
    likes: null,
    comments: null, 
  },
];

const SocialMedia = () => {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Na Ndiqni në Rrjetet Sociale
          </h2>
          <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Shikoni momentet më të bukura të përgatitjes së ajvarit tonë dhe historitë e klientëve tanë të kënaqur
          </p>
          
          <div className="flex justify-center gap-4 mb-12">
            <Button
              variant="outline"
              size="lg"
              className="flex items-center gap-2 rounded-full border-2 hover:border-primary transition-colors"
              onClick={() => window.open('https://instagram.com/nonasajvar', '_blank')}
            >
              <Instagram className="w-5 h-5" />
              @nonas
            </Button>
            {/* <Button
              variant="outline"
              size="lg"
              className="flex items-center gap-2 rounded-full border-2 hover:border-primary transition-colors"
              onClick={() => window.open('https://facebook.com', '_blank')}
            >
              <Facebook className="w-5 h-5" />
              Nonas
            </Button> */}
          </div>
        </div>

        <div className="flex justify-center">
          <div className="max-w-md">
            {socialPosts.map((post, index) => (
              <Card 
                key={post.id}
                className="group border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl overflow-hidden cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => window.open('https://instagram.com/nonasajvar', '_blank')}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.caption}
                    className="w-full aspect-square object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-center">
                      <div className="flex items-center justify-center gap-4 mb-2">
                        <div className="flex items-center gap-1">
                          <Heart className="w-4 h-4 fill-current" />
                          <span className="text-sm font-semibold">{post.likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Instagram className="w-4 h-4" />
                          <span className="text-sm font-semibold">{post.comments}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <p className="font-body text-sm text-muted-foreground line-clamp-2">
                    {post.caption}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="font-body text-muted-foreground mb-6">
            Ndani edhe ju momentet tuaja me ajvarin tonë!
          </p>
          <div className="inline-flex items-center gap-2 bg-primary/10 px-6 py-3 rounded-full">
            <img src="/logo.png" alt="Logo" className="w-6 h-6" />
            <span className="font-body text-sm text-foreground">#NONAS</span>
            <span className="font-body text-sm text-foreground">#AromëShtëpiake</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialMedia;