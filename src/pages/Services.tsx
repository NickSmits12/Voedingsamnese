import { useServices } from "@/hooks/use-services";
import { ServiceCard } from "@/components/ServiceCard";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export default function Services() {
  const { data: services, isLoading } = useServices();

  return (
    <div className="pt-20">
      <section className="bg-secondary/20 py-16 md:py-24">
        <div className="container-page text-center max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl mb-6"
          >
            Diensten & Tarieven
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Investeren in je gezondheid is de beste investering die je kunt doen. Bekijk hieronder de mogelijkheden voor begeleiding.
          </motion.p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-page">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array(6).fill(0).map((_, i) => (
                <div key={i} className="h-[350px] rounded-2xl bg-muted/50 border border-border/50 p-6 space-y-4">
                  <Skeleton className="h-12 w-12 rounded-xl" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-10 w-24 mt-auto" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services?.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="h-full"
                >
                  <ServiceCard service={service} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Insurance Info */}
      <section className="bg-primary/5 py-12 mb-12">
        <div className="container-page text-center max-w-2xl">
          <h3 className="text-xl font-bold mb-3">Terugbetaling Ziekenfonds</h3>
          <p className="text-muted-foreground">
            Als erkend diëtiste kom je bij de meeste ziekenfondsen in aanmerking voor een gedeeltelijke terugbetaling. 
            Breng zeker een kleefbriefje van de mutualiteit mee naar de eerste consultatie.
          </p>
        </div>
      </section>
    </div>
  );
}
