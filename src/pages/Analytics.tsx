import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const usage = [
  { week: "W1", projects: 18, logs: 120, tests: 80 },
  { week: "W2", projects: 20, logs: 145, tests: 92 },
  { week: "W3", projects: 22, logs: 162, tests: 108 },
  { week: "W4", projects: 24, logs: 198, tests: 132 },
];

const distribution = [
  { name: "Diagnostics", value: 42 },
  { name: "Firmware", value: 28 },
  { name: "UI Research", value: 16 },
  { name: "Compliance", value: 14 },
];

const COLORS = ["hsl(var(--primary))", "hsl(var(--info))", "hsl(var(--success))", "hsl(var(--warning))"];

export default function Analytics() {
  return (
    <div>
      <PageHeader eyebrow="Insights" title="Platform Analytics" description="Activity trends and project distribution across the lab." />
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="oneui-card lg:col-span-2 p-6">
          <h3 className="font-bold mb-4">Weekly activity</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={usage}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
                <Legend />
                <Line type="monotone" dataKey="projects" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="logs" stroke="hsl(var(--info))" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="tests" stroke="hsl(var(--success))" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="oneui-card p-6">
          <h3 className="font-bold mb-4">Work distribution</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={distribution} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={4}>
                  {distribution.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="oneui-card lg:col-span-3 p-6">
          <h3 className="font-bold mb-4">Test runs per week</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={usage}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
                <Bar dataKey="tests" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
