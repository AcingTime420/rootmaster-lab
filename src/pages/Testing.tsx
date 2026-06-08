import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FlaskConical, Play } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { testRuns } from "@/lib/mockData";

export default function Testing() {
  return (
    <div>
      <PageHeader
        eyebrow="Quality"
        title="Testing Center"
        description="Execute suites against devices and validate platform changes before release."
        actions={<Button className="rounded-full bg-gradient-primary border-0"><Play className="h-4 w-4 mr-2" />Run Suite</Button>}
      />
      <Card className="oneui-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border/60 hover:bg-transparent">
              <TableHead>Suite</TableHead>
              <TableHead>Device</TableHead>
              <TableHead>Result</TableHead>
              <TableHead>Pass / Fail</TableHead>
              <TableHead>Duration</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {testRuns.map((t) => (
              <TableRow key={t.id} className="border-border/60">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-accent text-accent-foreground flex items-center justify-center"><FlaskConical className="h-4 w-4" /></div>
                    <span className="font-semibold">{t.suite}</span>
                  </div>
                </TableCell>
                <TableCell>{t.device}</TableCell>
                <TableCell><Badge variant={t.result === "Passed" ? "default" : "destructive"} className="rounded-full">{t.result}</Badge></TableCell>
                <TableCell className="font-mono text-xs"><span className="text-success">{t.pass}</span> / <span className="text-destructive">{t.fail}</span></TableCell>
                <TableCell className="text-muted-foreground">{t.duration}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
