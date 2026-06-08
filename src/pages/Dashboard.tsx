import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  FolderKanban, Smartphone, Database, CheckSquare, ShieldCheck, FlaskConical,
  TrendingUp, ArrowUpRight, Sparkles, Plus, Activity,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { stats, projects, activity, chartData, milestones } from "@/lib/mockData";

const statCards = [
  { label: "Active Projects", value: stats.projects, icon: FolderKanban, trend: "+3", tone: "text-primary" },
  { label: "Lab Devices", value: stats.devices, icon: Smartphone, trend: "+12", tone: "text-info" },
  { label: "Firmware Records", value: stats.firmwareRecords.toLocaleString(), icon: Database, trend: "+184", tone: "text-success" },
  { label: "Open Tasks", value: stats.openTasks, icon: CheckSquare, trend: "-7", tone: "text-warning" },
  { label: "Compliance", value: `${stats.compliance}%`, icon: ShieldCheck, trend: "+2%", tone: "text-success" },
  { label: "Test Runs (wk)", value: stats.testRuns, icon: FlaskConical, trend: "+38", tone: "text-primary" },
];

export default function Dashboard() {
  return (
    <div>
      <PageHeader
        eyebrow="Executive overview"
        title="Welcome back, Alex"
        description="Here's what's happening across RootMaster Lab today — projects, devices, firmware research and compliance at a glance."
        actions={
          <>
            <Button variant="outline" className="rounded-full"><Sparkles className="h-4 w-4 mr-2" />Ask AI</Button>
            <Button className="rounded-full bg-gradient-primary border-0 shadow-oneui-glow"><Plus className="h-4 w-4 mr-2" />New Project</Button>
          </>
        }
      />

      {/* Hero card */}
      <Card className="oneui-card mb-6 overflow-hidden border-0 relative p-8 md:p-10 bg-gradient-hero text-primary-foreground">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="relative max-w-2xl">
          <Badge className="bg-white/20 text-primary-foreground border-0 rounded-full mb-4 backdrop-blur">
            <Activity className="h-3 w-3 mr-1.5" /> All systems operational
          </Badge>
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Q2 firmware research is up 32% week over week</h2>
          <p className="opacity-90 mb-6">Your team logged 184 new firmware records, resolved 7 high-priority tickets, and shipped Platform v2.4.0 to stable.</p>
          <div className="flex gap-3">
            <Button asChild variant="secondary" className="rounded-full bg-white text-primary hover:bg-white/90">
              <Link to="/analytics">View analytics <ArrowUpRight className="h-4 w-4 ml-1" /></Link>
            </Button>
            <Button asChild variant="ghost" className="rounded-full text-primary-foreground hover:bg-white/15">
              <Link to="/releases">Release notes</Link>
            </Button>
          </div>
        </div>
      </Card>

      {/* Stat grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {statCards.map((s) => (
          <Card key={s.label} className="oneui-card p-5">
            <div className="flex items-start justify-between mb-3">
              <div className={`h-10 w-10 rounded-2xl bg-accent flex items-center justify-center ${s.tone}`}>
                <s.icon className="h-5 w-5" />
              </div>
              <span className="stat-pill bg-success/10 text-success"><TrendingUp className="h-3 w-3" />{s.trend}</span>
            </div>
            <div className="text-2xl font-bold tracking-tight">{s.value}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Activity chart */}
        <Card className="oneui-card lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold">Research activity</h3>
              <p className="text-sm text-muted-foreground">Logs uploaded and test runs this week</p>
            </div>
            <Badge variant="outline" className="rounded-full">Last 7 days</Badge>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ left: -20, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="gLogs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gTests" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--info))" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="hsl(var(--info))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
                <Area type="monotone" dataKey="logs" stroke="hsl(var(--primary))" strokeWidth={2.5} fill="url(#gLogs)" />
                <Area type="monotone" dataKey="tests" stroke="hsl(var(--info))" strokeWidth={2.5} fill="url(#gTests)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Milestones */}
        <Card className="oneui-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">Upcoming milestones</h3>
            <Link to="/milestones" className="text-xs text-primary font-semibold">View all</Link>
          </div>
          <div className="space-y-5">
            {milestones.map((m) => (
              <div key={m.id}>
                <div className="flex justify-between items-start mb-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">{m.title}</p>
                    <p className="text-xs text-muted-foreground">{m.project} · {m.due}</p>
                  </div>
                  <Badge variant={m.status === "At Risk" ? "destructive" : "secondary"} className="rounded-full text-[10px] shrink-0">{m.status}</Badge>
                </div>
                <Progress value={m.progress} className="h-1.5" />
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Active projects */}
        <Card className="oneui-card lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">Active projects</h3>
            <Link to="/projects" className="text-xs text-primary font-semibold">All projects →</Link>
          </div>
          <div className="space-y-3">
            {projects.slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-secondary/50 transition-colors">
                <div className="h-10 w-10 rounded-xl bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm shrink-0">
                  {p.name.split(" ").map(w => w[0]).slice(0,2).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm truncate">{p.name}</p>
                    <Badge variant="outline" className="rounded-full text-[10px] shrink-0">{p.status}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{p.owner} · {p.devices} devices · updated {p.updated}</p>
                </div>
                <div className="hidden md:flex flex-col items-end w-28">
                  <span className="text-xs font-semibold mb-1">{p.progress}%</span>
                  <Progress value={p.progress} className="h-1.5 w-full" />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Activity */}
        <Card className="oneui-card p-6">
          <h3 className="text-lg font-bold mb-4">Recent activity</h3>
          <div className="space-y-4">
            {activity.map((a) => (
              <div key={a.id} className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs font-bold shrink-0">
                  {a.who.split(" ").map(w => w[0]).slice(0,2).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm leading-snug">
                    <span className="font-semibold">{a.who}</span>{" "}
                    <span className="text-muted-foreground">{a.what}</span>{" "}
                    <span className="font-medium">{a.target}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{a.when}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
