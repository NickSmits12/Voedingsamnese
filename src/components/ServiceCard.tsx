import * as Icons from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Clock } from "lucide-react";
import type { Service } from "@shared/schema";

export function ServiceCard({ service }: { service: Service }) {
  // Dynamically render the icon based on string name
  const IconComponent = (Icons as any)[service.icon] || Icons.HelpCircle;

  return (
    <Card className="card-hover border-border/50 bg-white/50 backdrop-blur-sm flex flex-col h-full">
      <CardHeader>
        <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 text-primary shadow-inner">
          <IconComponent className="h-6 w-6" />
        </div>
        <CardTitle className="text-xl font-display">{service.title}</CardTitle>
        <CardDescription className="flex items-center gap-2 mt-2 text-muted-foreground/80">
          <Clock className="h-4 w-4" /> {service.duration}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground leading-relaxed">
          {service.description}
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-between border-t border-border/30 pt-6 mt-auto">
        <span className="font-bold text-lg text-primary">{service.price}</span>
        <Link href="/contact">
          <Button variant="ghost" className="group hover:bg-primary/5 hover:text-primary">
            Boek Nu 
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
