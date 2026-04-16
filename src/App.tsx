import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import Vendors from "./pages/Vendors";
import Customers from "./pages/Customers";
import Leads from "./pages/Leads";
import Integrations from "./pages/Integrations";
import Approvals from "./pages/Approvals";
import SettingsPage from "./pages/Settings";
import UnknownFields from "./pages/UnknownFields";
import SystemFields from "./pages/SystemFields";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/vendors" element={<Vendors />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/approvals" element={<Approvals />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/unknown-fields" element={<UnknownFields />} />
          <Route path="/system-fields" element={<SystemFields />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
