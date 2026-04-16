import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, UserCheck, Search } from "lucide-react";
import { motion } from "framer-motion";

const columns = [
  "Cust ID", "Customer Name", "Assigned Today", "Delivered Today",
  "Rejected Today", "Delivered Yesterday", "Delivered Last Week",
  "Delivered Last Month", "Status", "Options",
];

export default function Customers() {
  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Customers</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Real-time performance and delivery metrics.</p>
          </div>
          <Button className="gap-1.5">
            <Plus className="w-4 h-4" /> Add Customer
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search customers..." className="pl-9" />
          </div>
        </div>

        <DataTable
          columns={columns}
          emptyIcon={UserCheck}
          emptyTitle="No customers found"
          emptyDescription="No customers found matching your criteria."
        />
      </motion.div>
    </DashboardLayout>
  );
}
