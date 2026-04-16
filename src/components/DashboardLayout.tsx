import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { useLocation } from "react-router-dom";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/vendors": "Vendors",
  "/customers": "Customers",
  "/leads": "Leads",
  "/integrations": "Integrations",
  "/approvals": "Approvals",
  "/settings": "Settings",
  "/unknown-fields": "Unknown Fields",
  "/system-fields": "System Fields",
};

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const title = pageTitles[location.pathname] || "FeedXO";

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center gap-3 border-b border-border px-4 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Home</span>
              <span className="text-muted-foreground/40">/</span>
              <span className="font-medium text-foreground">{title}</span>
            </div>
          </header>
          <main className="flex-1 p-6 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
