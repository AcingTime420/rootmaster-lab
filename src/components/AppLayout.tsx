import { Outlet } from "react-router-dom";
import { Search, Bell, HelpCircle } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { ThemeToggle } from "./ThemeToggle";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function AppLayout() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 flex items-center gap-3 px-4 md:px-6 border-b border-border/60 bg-card/60 backdrop-blur-xl sticky top-0 z-30">
            <SidebarTrigger className="rounded-full" />
            <div className="relative flex-1 max-w-xl ml-2">
              <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search projects, devices, firmware, docs…" className="pl-10 h-10 rounded-full bg-secondary/60 border-0 focus-visible:ring-1 focus-visible:ring-primary" />
            </div>
            <div className="flex items-center gap-1 ml-auto">
              <Button variant="ghost" size="icon" className="rounded-full"><HelpCircle className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon" className="rounded-full relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary" />
              </Button>
              <ThemeToggle />
              <Avatar className="h-9 w-9 ml-2 ring-2 ring-background">
                <AvatarFallback className="bg-gradient-primary text-primary-foreground font-semibold text-sm">AC</AvatarFallback>
              </Avatar>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-8 animate-fade-in">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
