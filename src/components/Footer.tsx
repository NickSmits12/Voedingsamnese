import { Leaf, Mail, MapPin, Phone, Instagram, Facebook, Linkedin } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary/5 pt-16 pb-8 border-t border-primary/10">
      <div className="container-page">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="font-display font-bold text-xl">Balans</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Professioneel voedingsadvies op maat voor een gezondere levensstijl en duurzame resultaten.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-foreground">Snelle Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">Over Mij</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Diensten</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-foreground">Contact Info</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>Gezondheidslaan 12<br />1000 Brussel</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+32 123 45 67 89</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>info@praktijkbalans.be</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-foreground">Volg Ons</h4>
            <div className="flex gap-4">
              <a href="#" className="bg-white p-2 rounded-full shadow-sm hover:shadow-md hover:text-primary transition-all">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white p-2 rounded-full shadow-sm hover:shadow-md hover:text-primary transition-all">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white p-2 rounded-full shadow-sm hover:shadow-md hover:text-primary transition-all">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Voedingspraktijk Balans. Alle rechten voorbehouden.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary">Privacybeleid</a>
            <a href="#" className="hover:text-primary">Algemene Voorwaarden</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
