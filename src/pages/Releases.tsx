import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";
import { releases } from "@/lib/mockData";

export default function Releases() {
  return (
    <div>
      <PageHeader
        eyebrow="Delivery"
        title="Release Management"
        description="Track every platform release across stable and beta channels."
        actions={<Button className="rounded-full bg-gradient-primary border-0"><Rocket className="h-4 w-4 mr-2" />Cut Release</Button>}
      />
      <div className="space-y-4">
        {releases.map((r) => (
          <Card key={r.id} className="oneui-card p-6 flex items-center gap-5">
            <div className="h-14 w-14 rounded-2xl bg-gradient-primary flex items-center justify-center shrink-0 shadow-oneui-glow">
              <Rocket className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-lg">{r.name}</h3>
                <Badge variant={r.channel === "Stable" ? "default" : "secondary"} className="rounded-full">{r.channel}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{r.notes}</p>
            </div>
            <div className="text-sm text-muted-foreground font-medium">{r.date}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
