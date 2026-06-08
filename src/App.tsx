import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import AppLayout from "@/components/AppLayout";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Devices from "./pages/Devices";
import Firmware from "./pages/Firmware";
import Milestones from "./pages/Milestones";
import Tasks from "./pages/Tasks";
import Releases from "./pages/Releases";
import Logs from "./pages/Logs";
import AIAssistant from "./pages/AIAssistant";
import Knowledge from "./pages/Knowledge";
import Docs from "./pages/Docs";
import Plugins from "./pages/Plugins";
import Users from "./pages/Users";
import Compliance from "./pages/Compliance";
import Testing from "./pages/Testing";
import Analytics from "./pages/Analytics";
import Reports from "./pages/Reports";
import Roadmap from "./pages/Roadmap";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/devices" element={<Devices />} />
            <Route path="/firmware" element={<Firmware />} />
            <Route path="/milestones" element={<Milestones />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/releases" element={<Releases />} />
            <Route path="/logs" element={<Logs />} />
            <Route path="/ai-assistant" element={<AIAssistant />} />
            <Route path="/knowledge" element={<Knowledge />} />
            <Route path="/docs" element={<Docs />} />
            <Route path="/plugins" element={<Plugins />} />
            <Route path="/users" element={<Users />} />
            <Route path="/compliance" element={<Compliance />} />
            <Route path="/testing" element={<Testing />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/admin" element={<Admin />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
