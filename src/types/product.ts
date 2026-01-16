import ajvarMildImage from "@/assets/ajvar i embel.jpg";
import ajvarSpicyImage from "@/assets/ajvar djeges.jpg";
import ajvarPremiumImage from "@/assets/lutenice.jpg";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  details: string;
  ingredients: string[];
}

export const products: Product[] = [
  {
    id: "ajvar-i-bute",
    name: "Ajvar Shpie",
    description: "Një shije e butë dhe e ëmbël që sjell aromën e verës në çdo kafshim",
    price: 6.29,
    image: ajvarMildImage,
    details: "Ajvari ynë i butë përgatitet me dashuri nga speca të kuq të zgjedhur me kujdes, të pjekur në zjarr dhe të gatuar me receta tradicionale. Përmbajtja e ulët e kripës dhe shija e ëmbël e bëjnë atë të përsosur për çdo tryezë.",
    // ingredients: ["Speca të kuq", "Patëllxhan", "Vaj ulliri", "Kripë", "Hudhra", "Uthull"]
  },
  {
    id: "ajvar-pikant",
    name: "Ajvar Djegës",
    description: "Një shije më e fortë për ata që duan pak më shumë zjarr në jetën e tyre",
    price: 6.29,
    image: ajvarSpicyImage,
    details: "Për dashamirët e shijeve pikante, ajvari ynë pikant kombinon specën e kuqe të ëmbël me speca të kuq të fortë, duke krijuar një balancë të përsosur mes shijës dhe nxehtësisë. I gatuar me teknika tradicionale për të ruajtur aromën autentike.",
    // ingredients: ["Speca të kuq", "Spec i fortë", "Patëllxhan", "Vaj ulliri", "Kripë", "Hudhra", "Uthull"]
  },
  {
    id: "ajvar-shtepie",
    name: "Lutenicë",
    description: "Receta jonë më tradicionale, e trashëguar nga gjyshërit tanë",
    price: 4.45,
    image: ajvarPremiumImage,
    details: "Ajvari Shtëpie është xhevahiri i koleksionit tonë - një recetë e vjetër familjare që kalon nga brezi në brez. Përmban vetëm përbërës natyralë, pa konservues dhe pa shtesa artificiale. Çdo kavanoz është i gatuar me kujdes maksimal për të ruajtur shijen autentike të traditës.",
    // ingredients: ["Speca të kuq bio", "Patëllxhan bio", "Vaj ulliri extra virgin", "Kripë natyrale", "Hudhra e freskët", "Uthull i mollës"]
  }
];
