import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, ScrollText, FileWarning } from "lucide-react";

const sampleLog = `[boot] 0.000  INFO  Bootloader stage 1 loaded
[boot] 0.124  INFO  Kernel cmdline parsed
[boot] 0.310  WARN  vendor partition signature mismatch (recoverable)
[init] 0.520  INFO  init started
[init] 0.812  INFO  mount /system ok
[init] 0.940  ERROR system_server crash: NullPointerException at PackageManager
[init] 1.105  INFO  restart attempt 1/3
[init] 1.450  INFO  system_server recovered`;

export default function Logs() {
  return (
    <div>
      <PageHeader
        eyebrow="Diagnostics"
        title="Log Analysis Workspace"
        description="Upload device logs and let the workspace highlight warnings, errors and boot anomalies."
        actions={<Button className="rounded-full bg-gradient-primary border-0"><Upload className="h-4 w-4 mr-2" />Upload Log</Button>}
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="oneui-card lg:col-span-2 p-0 overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-4 border-b border-border/60">
            <ScrollText className="h-4 w-4 text-primary" />
            <span className="font-semibold text-sm">boot-galaxy-s24-2026-06-08.log</span>
            <span className="text-xs text-muted-foreground ml-auto">12.4 KB</span>
          </div>
          <pre className="p-5 text-xs font-mono leading-relaxed overflow-x-auto bg-secondary/30 max-h-[460px]">
{sampleLog.split("\n").map((line, i) => {
  const color = line.includes("ERROR") ? "text-destructive" : line.includes("WARN") ? "text-warning" : "text-foreground/80";
  return <div key={i} className={color}>{line}</div>;
})}
          </pre>
        </Card>

        <div className="space-y-4">
          <Card className="oneui-card p-5">
            <h3 className="font-bold mb-3">Detected events</h3>
            <div className="space-y-3">
              <div className="flex gap-3"><FileWarning className="h-4 w-4 text-destructive mt-0.5 shrink-0" /><div><p className="text-sm font-semibold">system_server crash</p><p className="text-xs text-muted-foreground">NPE in PackageManager · recoverable</p></div></div>
              <div className="flex gap-3"><FileWarning className="h-4 w-4 text-warning mt-0.5 shrink-0" /><div><p className="text-sm font-semibold">vendor signature mismatch</p><p className="text-xs text-muted-foreground">Non-blocking on boot</p></div></div>
            </div>
          </Card>
          <Card className="oneui-card p-5 bg-gradient-primary text-primary-foreground border-0">
            <h3 className="font-bold mb-2">AI insight</h3>
            <p className="text-sm opacity-95">The recovered crash matches Knowledge Base article <span className="font-semibold underline">KB-217: PackageManager NPE patterns</span>. Suggested next step: verify package install timing on first-boot.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
