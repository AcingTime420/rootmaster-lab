import {
  LayoutDashboard, FolderKanban, Smartphone, Database, Rocket, Target,
  CheckSquare, BookOpen, Bot, FileText, Puzzle, Users, ShieldCheck,
  BarChart3, FileBarChart, FlaskConical, Map, Settings, Sparkles, ScrollText,
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, useSidebar,
} from "@/components/ui/sidebar";

const groups = [
  {
    label: "Overview",
    items: [
      { title: "Dashboard", url: "/", icon: LayoutDashboard },
      { title: "Analytics", url: "/analytics", icon: BarChart3 },
      { title: "Reports", url: "/reports", icon: FileBarChart },
    ],
  },
  {
    label: "Work",
    items: [
      { title: "Projects", url: "/projects", icon: FolderKanban },
      { title: "Milestones", url: "/milestones", icon: Target },
      { title: "Tasks", url: "/tasks", icon: CheckSquare },
      { title: "Releases", url: "/releases", icon: Rocket },
    ],
  },
  {
    label: "Research",
    items: [
      { title: "Devices", url: "/devices", icon: Smartphone },
      { title: "Firmware Catalog", url: "/firmware", icon: Database },
      { title: "Log Analysis", url: "/logs", icon: ScrollText },
      { title: "AI Assistant", url: "/ai-assistant", icon: Bot },
      { title: "Testing Center", url: "/testing", icon: FlaskConical },
    ],
  },
  {
    label: "Knowledge",
    items: [
      { title: "Knowledge Base", url: "/knowledge", icon: BookOpen },
      { title: "Documentation", url: "/docs", icon: FileText },
      { title: "Roadmap", url: "/roadmap", icon: Map },
    ],
  },
  {
    label: "Platform",
    items: [
      { title: "Plugins", url: "/plugins", icon: Puzzle },
      { title: "Users & Roles", url: "/users", icon: Users },
      { title: "Compliance", url: "/compliance", icon: ShieldCheck },
      { title: "Admin", url: "/admin", icon: Settings },
    ],
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { pathname } = useLocation();
  const isActive = (url: string) => (url === "/" ? pathname === "/" : pathname.startsWith(url));

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="px-4 py-5">
        <NavLink to="/" className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-oneui-glow">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold tracking-tight">RootMaster</span>
              <span className="text-[11px] text-muted-foreground font-medium">Lab Platform</span>
            </div>
          )}
        </NavLink>
      </SidebarHeader>

      <SidebarContent className="px-2">
        {groups.map((group) => (
          <SidebarGroup key={group.label}>
            {!collapsed && (
              <SidebarGroupLabel className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70 px-3">
                {group.label}
              </SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton asChild isActive={isActive(item.url)} className="rounded-xl h-10 data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground data-[active=true]:font-semibold">
                      <NavLink to={item.url} className="flex items-center gap-3">
                        <item.icon className="h-[18px] w-[18px] shrink-0" />
                        {!collapsed && <span className="text-sm">{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
