import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function About() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-secondary/20 py-16 md:py-24">
        <div className="container-page text-center max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl mb-6"
          >
            Over Mij
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Gepassioneerd door voeding, gedreven door gezondheid, en gefocust op jou.
          </motion.p>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-16 md:py-24">
        <div className="container-page">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image Column */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/10 rounded-3xl transform -rotate-3 translate-x-4 translate-y-4" />
              {/* woman nutritionist portrait friendly */}
              <img 
                src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=1974&auto=format&fit=crop"
                alt="Dietist Portret" 
                className="relative rounded-3xl shadow-xl w-full object-cover aspect-[4/5]"
              />
            </motion.div>

            {/* Text Column */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-display text-primary">Hallo, ik ben Sarah.</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Als erkend diëtiste begeleid ik mensen naar een gezondere levensstijl, zonder strenge verboden of crashdiëten. Mijn passie voor voeding ontstond toen ik merkte hoeveel invloed eten heeft op hoe we ons voelen, zowel fysiek als mentaal.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                In mijn praktijk staat een persoonlijke aanpak centraal. Geen twee mensen zijn hetzelfde, dus waarom zou een voedingsschema dat wel zijn? Ik luister naar jouw verhaal, jouw doelen en jouw uitdagingen.
              </p>
              
              <div className="pt-6 space-y-4">
                <h3 className="text-xl font-bold">Mijn specialisaties:</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Gewichtsbeheersing",
                    "Sportvoeding",
                    "Diabetes Type 2",
                    "Prikkelbare darm (FODMAP)",
                    "Emotie-eten",
                    "Vegetarisch/Vegan"
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-muted-foreground">
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Check className="h-3.5 w-3.5 text-primary" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-secondary/30 py-20">
        <div className="container-page">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl">Mijn Filosofie</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div className="bg-white p-8 rounded-2xl shadow-sm">
                <h3 className="text-xl mb-4 font-bold text-primary">Holistische Kijk</h3>
                <p className="text-muted-foreground">
                  Gezondheid is meer dan wat er op je bord ligt. We kijken ook naar slaap, stress, beweging en mindset. Alles is met elkaar verbonden.
                </p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm">
                <h3 className="text-xl mb-4 font-bold text-primary">Evidence-Based</h3>
                <p className="text-muted-foreground">
                  Geen hypes of pseudowetenschap. Mijn advies is gebaseerd op bewezen wetenschappelijke richtlijnen, maar dan vertaald naar jouw dagelijks leven.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
