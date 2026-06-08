import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ShieldCheck } from "lucide-react";
import { compliance } from "@/lib/mockData";

const tone = (s: string) =>
  s === "Compliant" ? "default" : s === "Action Needed" ? "destructive" : "secondary";

export default function Compliance() {
  return (
    <div>
      <PageHeader eyebrow="Governance" title="Compliance Center" description="Track controls, audits and policy reviews across GDPR, SOC 2 and ISO 27001." />
      <div className="grid md:grid-cols-3 gap-5 mb-6">
        <Card className="oneui-card p-6">
          <div className="flex items-center gap-3 mb-3"><ShieldCheck className="h-5 w-5 text-success" /><h3 className="font-bold">Overall posture</h3></div>
          <div className="text-4xl font-bold mb-1">94%</div>
          <Progress value={94} className="h-2" />
          <p className="text-xs text-muted-foreground mt-2">+2% this quarter</p>
        </Card>
        <Card className="oneui-card p-6">
          <h3 className="font-bold mb-3">Controls tracked</h3>
          <div className="text-4xl font-bold mb-1">142</div>
          <p className="text-xs text-muted-foreground">across 4 frameworks</p>
        </Card>
        <Card className="oneui-card p-6">
          <h3 className="font-bold mb-3">Action needed</h3>
          <div className="text-4xl font-bold mb-1 text-destructive">3</div>
          <p className="text-xs text-muted-foreground">due within 14 days</p>
        </Card>
      </div>

      <Card className="oneui-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border/60 hover:bg-transparent">
              <TableHead>Control</TableHead>
              <TableHead>Framework</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Due</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {compliance.map((c) => (
              <TableRow key={c.id} className="border-border/60">
                <TableCell className="font-semibold">{c.control}</TableCell>
                <TableCell><Badge variant="outline" className="rounded-full">{c.area}</Badge></TableCell>
                <TableCell><Badge variant={tone(c.status) as any} className="rounded-full">{c.status}</Badge></TableCell>
                <TableCell className="text-muted-foreground">{c.due}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
