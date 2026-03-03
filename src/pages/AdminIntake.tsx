import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from "date-fns";
import { Loader2 } from "lucide-react";

export default function AdminIntake() {
  const { data: submissions, isLoading } = useQuery<any[]>({
    queryKey: [api.intake.list.path],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container-page section-padding">
      <h1 className="text-3xl font-bold mb-8">Intake Inzendingen</h1>
      
      <div className="grid gap-8">
        {submissions?.map((sub: any) => (
          <Card key={sub.id} className="border-2">
            <CardHeader className="bg-muted/30">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl">{sub.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Ingezonden op: {format(new Date(sub.submittedAt), "dd-MM-yyyy HH:mm")}
                  </p>
                </div>
                <div className="text-right font-medium">
                  <p>Leeftijd: {sub.age}</p>
                  <p>Gewicht: {sub.weight || "-"}</p>
                  <p>Lengte: {sub.height || "-"}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-8">
                {sub.days.map((day: any, dIdx: number) => (
                  <div key={dIdx} className="border-l-4 border-primary pl-4">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold">Dag {dIdx + 1}</h3>
                      <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold">
                        Energie: {day.energy}/10
                      </div>
                    </div>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[100px]">Tijd</TableHead>
                          <TableHead>Inhoud</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {day.meals.map((meal: any, mIdx: number) => (
                          <TableRow key={mIdx}>
                            <TableCell className="font-medium">{meal.time}</TableCell>
                            <TableCell>{meal.content}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
