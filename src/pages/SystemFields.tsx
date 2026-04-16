import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Plus, Database } from "lucide-react";
import { motion } from "framer-motion";

const columns = ["Field Key", "Label", "Type", "Aliased Keys", "Categories", "Required", "Actions"];

export default function SystemFields() {
  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">System Fields</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Define the standard fields available in your system.</p>
          </div>
          <Button className="gap-1.5">
            <Plus className="w-4 h-4" /> Add Field
          </Button>
        </div>

        <DataTable
          columns={columns}
          emptyIcon={Database}
          emptyTitle="No system fields defined"
          emptyDescription="Add fields to define your system schema."
        />
      </motion.div>
    </DashboardLayout>
  );
}
