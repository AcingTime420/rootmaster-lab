import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileBarChart, Download } from "lucide-react";

const reports = [
  { name: "Q2 Lab Activity Report", date: "Jun 01, 2026", size: "1.2 MB", type: "PDF" },
  { name: "Firmware Inventory Export", date: "May 28, 2026", size: "640 KB", type: "CSV" },
  { name: "Compliance Summary — May", date: "May 31, 2026", size: "880 KB", type: "PDF" },
  { name: "Device Utilization", date: "May 24, 2026", size: "420 KB", type: "XLSX" },
];

export default function Reports() {
  return (
    <div>
      <PageHeader eyebrow="Exports" title="Reports" description="Generated reports across activity, inventory, compliance and utilization." />
      <div className="space-y-3">
        {reports.map((r) => (
          <Card key={r.name} className="oneui-card p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-accent text-accent-foreground flex items-center justify-center"><FileBarChart className="h-5 w-5" /></div>
            <div className="flex-1">
              <p className="font-semibold">{r.name}</p>
              <p className="text-xs text-muted-foreground">{r.date} · {r.size}</p>
            </div>
            <Badge variant="outline" className="rounded-full">{r.type}</Badge>
            <Button variant="ghost" size="icon" className="rounded-full"><Download className="h-4 w-4" /></Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
