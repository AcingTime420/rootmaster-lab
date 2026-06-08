import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Plus, Search, MoreHorizontal } from "lucide-react";
import { projects } from "@/lib/mockData";

export default function Projects() {
  return (
    <div>
      <PageHeader
        eyebrow="Workspace"
        title="Projects"
        description="Track research initiatives, device studies and documentation work across the lab."
        actions={<Button className="rounded-full bg-gradient-primary border-0 shadow-oneui-glow"><Plus className="h-4 w-4 mr-2" />New Project</Button>}
      />

      <div className="flex gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search projects" className="pl-10 h-11 rounded-full bg-card" />
        </div>
        <Button variant="outline" className="rounded-full">All status</Button>
        <Button variant="outline" className="rounded-full">All owners</Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p) => (
          <Card key={p.id} className="oneui-card p-6 group cursor-pointer">
            <div className="flex justify-between items-start mb-4">
              <div className="h-12 w-12 rounded-2xl bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold shadow-oneui-glow">
                {p.name.split(" ").map(w => w[0]).slice(0,2).join("")}
              </div>
              <Button variant="ghost" size="icon" className="rounded-full opacity-0 group-hover:opacity-100 transition"><MoreHorizontal className="h-4 w-4" /></Button>
            </div>
            <h3 className="font-bold text-base mb-1 leading-tight">{p.name}</h3>
            <p className="text-xs text-muted-foreground mb-4">Owner: {p.owner} · {p.devices} devices</p>
            <div className="flex items-center justify-between mb-2">
              <Badge variant={p.status === "Active" ? "default" : "secondary"} className="rounded-full text-[10px]">{p.status}</Badge>
              <span className="text-xs font-semibold">{p.progress}%</span>
            </div>
            <Progress value={p.progress} className="h-1.5" />
            <p className="text-[11px] text-muted-foreground mt-3">Updated {p.updated}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
