import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Database, Server, Cloud, Shield, Cpu } from "lucide-react";

const tables = [
  { name: "users", cols: ["id", "email", "role", "created_at"] },
  { name: "projects", cols: ["id", "name", "owner_id", "status", "progress"] },
  { name: "devices", cols: ["id", "model", "codename", "android", "serial", "status"] },
  { name: "firmware_records", cols: ["id", "device_id", "version", "build", "region", "size"] },
  { name: "releases", cols: ["id", "name", "channel", "released_at", "notes"] },
  { name: "milestones", cols: ["id", "project_id", "title", "due_at", "progress"] },
  { name: "tasks", cols: ["id", "project_id", "title", "assignee_id", "priority", "status"] },
  { name: "kb_articles", cols: ["id", "title", "category", "body", "views"] },
  { name: "test_runs", cols: ["id", "suite", "device_id", "result", "pass", "fail"] },
  { name: "compliance_records", cols: ["id", "control", "framework", "status", "due_at"] },
  { name: "plugins", cols: ["id", "name", "author", "version", "installed"] },
  { name: "logs", cols: ["id", "device_id", "project_id", "uploaded_by", "size", "uploaded_at"] },
];

const services = [
  { name: "API Gateway", icon: Cloud, desc: "REST + GraphQL, rate limiting, auth" },
  { name: "Core Services", icon: Server, desc: "Projects, devices, firmware, releases" },
  { name: "AI Service", icon: Cpu, desc: "Lovable AI Gateway, RAG over KB" },
  { name: "Database", icon: Database, desc: "PostgreSQL with row-level security" },
  { name: "Auth", icon: Shield, desc: "JWT, OAuth, SSO (SAML, planned)" },
];

export default function Admin() {
  return (
    <div>
      <PageHeader eyebrow="System" title="Admin Panel" description="Backend architecture, schema, and platform health." />

      <h2 className="text-lg font-bold mb-3">Service architecture</h2>
      <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {services.map((s) => (
          <Card key={s.name} className="oneui-card p-5">
            <div className="h-10 w-10 rounded-2xl bg-gradient-primary flex items-center justify-center mb-3 text-primary-foreground">
              <s.icon className="h-5 w-5" />
            </div>
            <p className="font-bold text-sm">{s.name}</p>
            <p className="text-xs text-muted-foreground mt-1">{s.desc}</p>
          </Card>
        ))}
      </div>

      <h2 className="text-lg font-bold mb-3">Database schema</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tables.map((t) => (
          <Card key={t.name} className="oneui-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Database className="h-4 w-4 text-primary" />
              <span className="font-mono font-bold text-sm">{t.name}</span>
              <Badge variant="outline" className="rounded-full text-[10px] ml-auto">{t.cols.length} cols</Badge>
            </div>
            <ul className="space-y-1">
              {t.cols.map((c) => (
                <li key={c} className="font-mono text-xs text-muted-foreground flex justify-between border-b border-border/40 pb-1 last:border-0">
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
