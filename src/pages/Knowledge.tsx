import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { BookOpen, Search } from "lucide-react";
import { kbArticles } from "@/lib/mockData";

export default function Knowledge() {
  return (
    <div>
      <PageHeader eyebrow="Library" title="Knowledge Base" description="Curated articles from the lab — diagnostics, firmware, design and operations." />
      <div className="relative max-w-xl mb-6">
        <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search articles…" className="pl-10 h-12 rounded-full bg-card" />
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {kbArticles.map((a) => (
          <Card key={a.id} className="oneui-card p-6 cursor-pointer">
            <div className="h-10 w-10 rounded-2xl bg-accent text-accent-foreground flex items-center justify-center mb-4"><BookOpen className="h-5 w-5" /></div>
            <Badge variant="outline" className="rounded-full text-[10px] mb-2">{a.category}</Badge>
            <h3 className="font-bold leading-tight mb-2">{a.title}</h3>
            <p className="text-xs text-muted-foreground">{a.views.toLocaleString()} views</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
