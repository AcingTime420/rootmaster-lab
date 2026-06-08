import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Database, Search, ShieldCheck } from "lucide-react";
import { firmware } from "@/lib/mockData";

export default function Firmware() {
  return (
    <div>
      <PageHeader
        eyebrow="Research catalog"
        title="Firmware Metadata"
        description="A searchable index of firmware records — version, build, region and size. Metadata only; no binaries are distributed."
      />

      <Card className="oneui-card p-5 mb-6 bg-accent/40 border-accent">
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold">Research use only</p>
            <p className="text-muted-foreground">RootMaster Lab indexes publicly available firmware metadata for diagnostics and inventory. The platform does not provide, redistribute, or facilitate circumvention of any device protections.</p>
          </div>
        </div>
      </Card>

      <div className="flex gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search by device, build or region…" className="pl-10 h-11 rounded-full bg-card" />
        </div>
        <Button variant="outline" className="rounded-full">Region</Button>
        <Button variant="outline" className="rounded-full">Device</Button>
        <Button variant="outline" className="rounded-full"><Download className="h-4 w-4 mr-2" />Export CSV</Button>
      </div>

      <Card className="oneui-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border/60 hover:bg-transparent">
              <TableHead>Device</TableHead>
              <TableHead>Version</TableHead>
              <TableHead>Build</TableHead>
              <TableHead>Region</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Indexed</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {firmware.map((f) => (
              <TableRow key={f.id} className="border-border/60">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-accent text-accent-foreground flex items-center justify-center"><Database className="h-4 w-4" /></div>
                    <span className="font-semibold">{f.device}</span>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-xs">{f.version}</TableCell>
                <TableCell className="font-mono text-xs">{f.build}</TableCell>
                <TableCell><Badge variant="outline" className="rounded-full">{f.region}</Badge></TableCell>
                <TableCell>{f.size}</TableCell>
                <TableCell className="text-muted-foreground text-sm">{f.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
