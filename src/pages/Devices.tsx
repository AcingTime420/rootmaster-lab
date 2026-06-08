import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Smartphone } from "lucide-react";
import { devices } from "@/lib/mockData";

const statusVariant = (s: string) =>
  s === "Available" ? "default" : s === "In Use" ? "secondary" : "outline";

export default function Devices() {
  return (
    <div>
      <PageHeader
        eyebrow="Lab inventory"
        title="Device Inventory"
        description="Every research handset and tablet registered with the lab. Track availability, codename, and OS metadata."
        actions={<Button className="rounded-full bg-gradient-primary border-0"><Plus className="h-4 w-4 mr-2" />Add Device</Button>}
      />

      <div className="grid md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total devices", value: devices.length },
          { label: "Available", value: devices.filter(d => d.status === "Available").length },
          { label: "In use", value: devices.filter(d => d.status === "In Use").length },
          { label: "Maintenance", value: devices.filter(d => d.status === "Maintenance").length },
        ].map((s) => (
          <Card key={s.label} className="oneui-card p-5">
            <div className="text-3xl font-bold">{s.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
          </Card>
        ))}
      </div>

      <Card className="oneui-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border/60 hover:bg-transparent">
              <TableHead>Device</TableHead>
              <TableHead>Codename</TableHead>
              <TableHead>Android</TableHead>
              <TableHead>One UI</TableHead>
              <TableHead>Serial</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {devices.map((d) => (
              <TableRow key={d.id} className="border-border/60">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-accent text-accent-foreground flex items-center justify-center">
                      <Smartphone className="h-4 w-4" />
                    </div>
                    <span className="font-semibold">{d.model}</span>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-xs">{d.codename}</TableCell>
                <TableCell>{d.android}</TableCell>
                <TableCell>{d.oneui}</TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">{d.serial}</TableCell>
                <TableCell><Badge variant={statusVariant(d.status) as any} className="rounded-full">{d.status}</Badge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
