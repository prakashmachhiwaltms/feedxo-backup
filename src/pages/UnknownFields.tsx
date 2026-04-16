import { DashboardLayout } from "@/components/DashboardLayout";
import { EmptyState } from "@/components/EmptyState";
import { FileQuestion } from "lucide-react";
import { motion } from "framer-motion";

export default function UnknownFields() {
  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Unknown Fields</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Manage and map unknown fields detected during lead ingestion.</p>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-base font-semibold text-foreground mb-4">Detected Fields</h2>
          <EmptyState
            icon={FileQuestion}
            title="No unknown fields detected"
            description="All incoming fields are properly mapped to your system schema."
          />
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
