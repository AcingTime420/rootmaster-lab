import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { UserPlus } from "lucide-react";

const users = [
  { name: "Alex Chen", email: "alex@rootmaster.lab", role: "Admin", status: "Active" },
  { name: "Min Park", email: "min@rootmaster.lab", role: "Researcher", status: "Active" },
  { name: "Jaya Singh", email: "jaya@rootmaster.lab", role: "Researcher", status: "Active" },
  { name: "Lia Rossi", email: "lia@rootmaster.lab", role: "Editor", status: "Active" },
  { name: "Kara Yoo", email: "kara@rootmaster.lab", role: "Compliance", status: "Invited" },
  { name: "Tomo Nakamura", email: "tomo@rootmaster.lab", role: "Viewer", status: "Active" },
];

const roles = [
  { name: "Admin", desc: "Full access to all workspaces, settings and billing.", count: 2 },
  { name: "Researcher", desc: "Create projects, manage devices, upload logs.", count: 14 },
  { name: "Editor", desc: "Author knowledge base articles and documentation.", count: 5 },
  { name: "Compliance", desc: "Review controls and audit logs.", count: 3 },
  { name: "Viewer", desc: "Read-only access to dashboards and reports.", count: 22 },
];

export default function Users() {
  return (
    <div>
      <PageHeader
        eyebrow="Access control"
        title="Users & Roles"
        description="Manage workspace members and role-based access."
        actions={<Button className="rounded-full bg-gradient-primary border-0"><UserPlus className="h-4 w-4 mr-2" />Invite</Button>}
      />

      <div className="grid md:grid-cols-5 gap-3 mb-6">
        {roles.map((r) => (
          <Card key={r.name} className="oneui-card p-4">
            <div className="flex items-center justify-between mb-1">
              <p className="font-bold text-sm">{r.name}</p>
              <Badge variant="secondary" className="rounded-full">{r.count}</Badge>
            </div>
            <p className="text-xs text-muted-foreground leading-snug">{r.desc}</p>
          </Card>
        ))}
      </div>

      <Card className="oneui-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border/60 hover:bg-transparent">
              <TableHead>Member</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.email} className="border-border/60">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9"><AvatarFallback className="bg-gradient-primary text-primary-foreground text-xs font-bold">{u.name.split(" ").map(w=>w[0]).join("")}</AvatarFallback></Avatar>
                    <span className="font-semibold">{u.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">{u.email}</TableCell>
                <TableCell><Badge variant="outline" className="rounded-full">{u.role}</Badge></TableCell>
                <TableCell><Badge variant={u.status === "Active" ? "default" : "secondary"} className="rounded-full">{u.status}</Badge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
