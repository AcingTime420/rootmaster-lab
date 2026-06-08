import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { FileText, ChevronRight } from "lucide-react";

const sections = [
  { title: "Getting Started", items: ["Platform overview", "Onboarding new researchers", "Setting up the lab", "Roles and permissions"] },
  { title: "Device Management", items: ["Adding a device", "Inventory schema", "Maintenance workflow", "Returning a device"] },
  { title: "Firmware Research", items: ["Metadata schema", "Indexing pipeline", "Search and filters", "Export formats"] },
  { title: "Workflows", items: ["Backup/restore planning", "Log triage", "AI-assisted troubleshooting", "Release planning"] },
  { title: "Compliance", items: ["Data retention", "Audit trail", "GDPR controls", "Access reviews"] },
  { title: "API & Plugins", items: ["REST API", "Webhooks", "Plugin framework", "Extending the assistant"] },
];

export default function Docs() {
  return (
    <div>
      <PageHeader eyebrow="Reference" title="Documentation Portal" description="Everything you need to operate, extend and integrate with RootMaster Lab." />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {sections.map((s) => (
          <Card key={s.title} className="oneui-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-2xl bg-accent text-accent-foreground flex items-center justify-center"><FileText className="h-5 w-5" /></div>
              <h3 className="font-bold">{s.title}</h3>
            </div>
            <ul className="space-y-2">
              {s.items.map((i) => (
                <li key={i} className="flex items-center justify-between text-sm py-1.5 px-2 rounded-lg hover:bg-secondary/60 cursor-pointer">
                  <span>{i}</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
