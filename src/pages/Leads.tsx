import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RefreshCw, Download, FileText, Search } from "lucide-react";
import { motion } from "framer-motion";

const columns = [
  "Lead ID", "Created At", "Lead Identifier", "Vendor", "Source",
  "Status", "Routing Results", "Actions",
];

export default function Leads() {
  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Leads</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Monitor and analyze all incoming leads.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-1.5">
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5">
              <Download className="w-3.5 h-3.5" /> Export
            </Button>
          </div>
        </div>

        <div className="glass-card p-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search..." className="pl-9" />
            </div>
            <Input placeholder="All Vendors" />
            <Input placeholder="All Sources" />
            <Input placeholder="All Status" />
            <Input type="date" placeholder="From" />
          </div>
        </div>

        <DataTable
          columns={columns}
          emptyIcon={FileText}
          emptyTitle="No leads found"
          emptyDescription="No leads found matching your criteria."
        />
      </motion.div>
    </DashboardLayout>
  );
}
