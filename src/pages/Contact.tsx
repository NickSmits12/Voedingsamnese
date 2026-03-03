import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertInquirySchema } from "@shared/schema";
import { useCreateInquiry } from "@/hooks/use-inquiries";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Mail, MapPin, Phone, Send } from "lucide-react";

// Schema for frontend validation
const formSchema = insertInquirySchema.extend({
  email: z.string().email("Ongeldig e-mailadres"),
  name: z.string().min(2, "Naam moet minstens 2 karakters lang zijn"),
  message: z.string().min(10, "Bericht moet minstens 10 karakters lang zijn"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
  const { toast } = useToast();
  const mutation = useCreateInquiry();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(data: FormValues) {
    mutation.mutate(data, {
      onSuccess: () => {
        toast({
          title: "Bericht verzonden!",
          description: "Bedankt voor je bericht. Ik neem zo snel mogelijk contact met je op.",
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          title: "Er ging iets mis",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  }

  return (
    <div className="pt-20">
      <section className="bg-secondary/20 py-16 md:py-24">
        <div className="container-page text-center max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl mb-6"
          >
            Contact
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Klaar voor een gezondere start? Heb je vragen of wil je een afspraak maken?
            Laat hieronder een bericht achter.
          </motion.p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-page">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-10"
            >
              <div>
                <h2 className="text-2xl font-display mb-6">Mijn Gegevens</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-border/50 shadow-sm">
                    <div className="bg-primary/10 p-3 rounded-xl text-primary">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Adres</h4>
                      <p className="text-muted-foreground">Gezondheidslaan 12<br />1000 Brussel</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-border/50 shadow-sm">
                    <div className="bg-primary/10 p-3 rounded-xl text-primary">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">E-mail</h4>
                      <p className="text-muted-foreground">info@praktijkbalans.be</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-border/50 shadow-sm">
                    <div className="bg-primary/10 p-3 rounded-xl text-primary">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Telefoon</h4>
                      <p className="text-muted-foreground">+32 123 45 67 89</p>
                      <p className="text-xs text-muted-foreground mt-1">Bereikbaar op werkdagen tussen 09:00 - 17:00</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-2xl overflow-hidden h-64 bg-secondary/20 border border-border/50 relative">
                 {/* Google map view of Brussels street */}
                 <img 
                   src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?q=80&w=2831&auto=format&fit=crop"
                   alt="Map view"
                   className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
                 />
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-lg text-sm font-medium shadow-sm">
                      Kaart weergave
                    </div>
                 </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white p-8 md:p-10 rounded-3xl shadow-xl shadow-black/5 border border-border/40"
            >
              <h2 className="text-2xl font-display mb-6">Stuur een bericht</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Naam</FormLabel>
                        <FormControl>
                          <Input placeholder="Jouw naam" className="h-12 rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>E-mailadres</FormLabel>
                        <FormControl>
                          <Input placeholder="jouw.email@voorbeeld.be" className="h-12 rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Bericht</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Waarmee kan ik je helpen?" 
                            className="min-h-[150px] rounded-xl resize-none" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    className="w-full h-12 rounded-xl text-lg font-medium" 
                    disabled={mutation.isPending}
                  >
                    {mutation.isPending ? (
                      "Verzenden..."
                    ) : (
                      <>
                        Verstuur bericht <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
