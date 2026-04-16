import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Users, Search } from "lucide-react";
import { motion } from "framer-motion";

const columns = [
  "Vendor ID", "Vendor Name", "Leads", "Duplicates", "Leads Today",
  "Duplicates Today", "Leads Yesterday", "Last 7 Days", "Last 30 Days",
  "Status", "Options",
];

export default function Vendors() {
  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Vendors</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Manage your lead sources and vendor partnerships.</p>
          </div>
          <Button className="gap-1.5">
            <Plus className="w-4 h-4" /> Add Vendor
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search vendors..." className="pl-9" />
          </div>
          <span className="text-xs text-muted-foreground">Showing 0 to 0 of 0 entries</span>
        </div>

        <DataTable
          columns={columns}
          emptyIcon={Users}
          emptyTitle="No vendors found"
          emptyDescription="Create one to get started."
        />
      </motion.div>
    </DashboardLayout>
  );
}
