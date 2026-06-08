import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Puzzle, Download, Check } from "lucide-react";
import { plugins } from "@/lib/mockData";

export default function Plugins() {
  return (
    <div>
      <PageHeader eyebrow="Extensibility" title="Plugin Framework" description="Extend RootMaster Lab with first-party and community plugins." />
      <div className="grid md:grid-cols-2 gap-5">
        {plugins.map((p) => (
          <Card key={p.id} className="oneui-card p-6 flex items-center gap-5">
            <div className="h-14 w-14 rounded-2xl bg-accent text-accent-foreground flex items-center justify-center"><Puzzle className="h-6 w-6" /></div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold">{p.name}</h3>
                <Badge variant="outline" className="rounded-full text-[10px]">v{p.version}</Badge>
              </div>
              <p className="text-xs text-muted-foreground">By {p.author}</p>
            </div>
            {p.installed ? (
              <Button variant="secondary" className="rounded-full"><Check className="h-4 w-4 mr-2" />Installed</Button>
            ) : (
              <Button className="rounded-full bg-gradient-primary border-0"><Download className="h-4 w-4 mr-2" />Install</Button>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
