import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const phases = [
  { quarter: "Q2 2026", status: "Shipping", items: ["Executive dashboard v2", "AI assistant v2 with KB grounding", "Plugin framework public beta"] },
  { quarter: "Q3 2026", status: "In Progress", items: ["Firmware diff viewer", "Bulk device intake workflow", "Compliance evidence vault"] },
  { quarter: "Q4 2026", status: "Planned", items: ["Automated regression runner", "SAML SSO", "Workspace-level audit log streaming"] },
  { quarter: "Q1 2027", status: "Exploration", items: ["Mobile companion app", "Realtime log streaming", "Custom report builder"] },
];

export default function Roadmap() {
  return (
    <div>
      <PageHeader eyebrow="Vision" title="Product Roadmap" description="Where RootMaster Lab is headed over the next four quarters." />
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />
        <div className="space-y-6">
          {phases.map((p, i) => (
            <div key={p.quarter} className={`relative md:flex ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-start gap-8`}>
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary ring-4 ring-background top-6" />
              <div className="hidden md:block md:w-1/2" />
              <Card className="oneui-card p-6 ml-12 md:ml-0 md:w-1/2">
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="font-bold text-lg">{p.quarter}</h3>
                  <Badge variant={p.status === "Shipping" ? "default" : p.status === "In Progress" ? "secondary" : "outline"} className="rounded-full">{p.status}</Badge>
                </div>
                <ul className="space-y-2">
                  {p.items.map((it) => (
                    <li key={it} className="text-sm flex gap-2"><span className="text-primary">▸</span>{it}</li>
                  ))}
                </ul>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
