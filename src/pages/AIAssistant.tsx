import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Send, Sparkles, User } from "lucide-react";

interface Msg { role: "user" | "ai"; text: string }

const seed: Msg[] = [
  { role: "user", text: "My Galaxy S24 boots into recovery after the latest OTA. What should I check?" },
  { role: "ai", text: "Three things to verify first: (1) confirm the OTA package matches your CSC/region (mismatched regions often cause this), (2) inspect /cache/recovery/last_log for signature or verity errors, and (3) check whether a vendor partition update was interrupted. I can pull the relevant KB articles if you'd like." },
];

export default function AIAssistant() {
  const [messages, setMessages] = useState<Msg[]>(seed);
  const [text, setText] = useState("");

  const send = () => {
    if (!text.trim()) return;
    setMessages([...messages, { role: "user", text }, { role: "ai", text: "This is a UI prototype. Wire up Lovable AI Gateway to enable live assistant responses with full knowledge-base grounding." }]);
    setText("");
  };

  return (
    <div>
      <PageHeader eyebrow="AI assistance" title="Troubleshooting Assistant" description="Ask questions grounded in your lab's knowledge base, log archives and firmware metadata." />
      <Card className="oneui-card p-0 overflow-hidden max-w-4xl">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border/60 bg-gradient-primary text-primary-foreground">
          <div className="h-9 w-9 rounded-full bg-white/20 flex items-center justify-center"><Sparkles className="h-4 w-4" /></div>
          <div>
            <p className="font-bold">RootMaster Assistant</p>
            <p className="text-xs opacity-90">Grounded in 1,342 firmware records and 86 KB articles</p>
          </div>
        </div>
        <div className="p-6 space-y-5 max-h-[480px] overflow-y-auto">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${m.role === "ai" ? "bg-gradient-primary text-primary-foreground" : "bg-secondary"}`}>
                {m.role === "ai" ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
              </div>
              <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.role === "ai" ? "bg-secondary" : "bg-primary text-primary-foreground"}`}>
                {m.text}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-border/60 p-4 flex gap-2">
          <Input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Ask about a device, firmware build, or log pattern…" className="rounded-full bg-secondary/60 border-0 h-11" />
          <Button onClick={send} className="rounded-full bg-gradient-primary border-0 px-5"><Send className="h-4 w-4" /></Button>
        </div>
      </Card>
    </div>
  );
}
