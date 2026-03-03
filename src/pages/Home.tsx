import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useServices } from "@/hooks/use-services";
import { ServiceCard } from "@/components/ServiceCard";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: services, isLoading } = useServices();

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-secondary/30">
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/20 z-10" />
        {/* Abstract background shape */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-primary/5 -skew-x-12 translate-x-1/4" />
        
        {/* Using Unsplash image for Hero background */}
        {/* healthy food flat lay on wooden table */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 opacity-40"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop")' }}
        />

        <div className="container-page relative z-20 pt-20">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={fadeIn}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
              Erkend Diëtiste & Voedingscoach
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 leading-[1.1]">
              Gezond genieten, <br />
              <span className="text-primary italic">in balans.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
              Geen streng dieet, maar een persoonlijke aanpak die past bij jouw levensstijl. Samen werken we aan blijvende resultaten.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="rounded-full text-base px-8 py-6 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">
                  Maak een afspraak
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="rounded-full text-base px-8 py-6 bg-transparent border-foreground/20 hover:bg-white/50 backdrop-blur-sm">
                  Lees meer over mij
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { title: "Wetenschappelijk", desc: "Advies gebaseerd op de laatste wetenschappelijke inzichten, vertaald naar de praktijk." },
              { title: "Persoonlijk", desc: "Geen standaard schema's, maar een plan dat volledig is afgestemd op jouw doelen en leven." },
              { title: "Lange termijn", desc: "We focussen niet op een snelle fix, maar op duurzame gedragsverandering die blijvend is." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center md:text-left"
              >
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-6 mx-auto md:mx-0 text-primary">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-secondary/30 relative">
        <div className="container-page">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Mijn Aanbod</h2>
            <p className="text-muted-foreground">Kies de begeleiding die bij jou past. Van losse consultaties tot complete trajecten.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoading ? (
              Array(3).fill(0).map((_, i) => (
                <div key={i} className="h-[300px] rounded-2xl bg-white/50 border border-border/50 p-6 space-y-4">
                  <Skeleton className="h-12 w-12 rounded-xl" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-20 w-full" />
                </div>
              ))
            ) : (
              services?.slice(0, 3).map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))
            )}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button variant="link" className="text-primary text-lg font-medium group">
                Bekijk alle diensten <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quote/CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        {/* abstract pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        
        <div className="container-page relative z-10 text-center max-w-3xl mx-auto">
          <div className="flex justify-center mb-8">
            <Star className="w-8 h-8 opacity-80" />
          </div>
          <h2 className="text-3xl md:text-5xl font-display italic mb-8 leading-tight">
            "Je hoeft niet minder te eten, je moet alleen anders leren eten."
          </h2>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="rounded-full font-bold text-primary hover:bg-white px-10 py-6">
              Start jouw traject
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
