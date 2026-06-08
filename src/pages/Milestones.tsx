import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { milestones } from "@/lib/mockData";
import { Target } from "lucide-react";

export default function Milestones() {
  return (
    <div>
      <PageHeader eyebrow="Planning" title="Milestones" description="Major delivery checkpoints across all active projects." />
      <div className="grid md:grid-cols-2 gap-5">
        {milestones.map((m) => (
          <Card key={m.id} className="oneui-card p-6">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-2xl bg-accent text-accent-foreground flex items-center justify-center shrink-0"><Target className="h-5 w-5" /></div>
              <div className="flex-1">
                <div className="flex justify-between items-start gap-2 mb-1">
                  <h3 className="font-bold">{m.title}</h3>
                  <Badge variant={m.status === "At Risk" ? "destructive" : "default"} className="rounded-full shrink-0">{m.status}</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{m.project} · Due {m.due}</p>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted-foreground">Progress</span>
                  <span className="text-sm font-semibold">{m.progress}%</span>
                </div>
                <Progress value={m.progress} className="h-2" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
