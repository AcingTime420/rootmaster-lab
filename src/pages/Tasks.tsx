import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { tasks } from "@/lib/mockData";

const groups = ["Todo", "In Progress", "Review", "Done"];

export default function Tasks() {
  return (
    <div>
      <PageHeader eyebrow="Execution" title="Tasks" description="Kanban view of work-in-flight across the lab." />
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {groups.map((g) => (
          <div key={g}>
            <div className="flex items-center justify-between mb-3 px-2">
              <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">{g}</h3>
              <Badge variant="secondary" className="rounded-full">{tasks.filter(t => t.status === g).length}</Badge>
            </div>
            <div className="space-y-3">
              {tasks.filter(t => t.status === g).map((t) => (
                <Card key={t.id} className="oneui-card p-4">
                  <div className="flex items-start gap-2 mb-3">
                    <Checkbox checked={g === "Done"} className="mt-1" />
                    <p className={`text-sm font-medium leading-snug ${g === "Done" ? "line-through text-muted-foreground" : ""}`}>{t.title}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge variant={t.priority === "High" ? "destructive" : t.priority === "Medium" ? "default" : "secondary"} className="rounded-full text-[10px]">{t.priority}</Badge>
                    <span className="text-[11px] text-muted-foreground">{t.assignee}</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
