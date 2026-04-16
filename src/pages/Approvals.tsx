import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Shield, CheckCircle, RefreshCw, Lock } from "lucide-react";
import { motion } from "framer-motion";

export default function Approvals() {
  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Destination Approvals</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Manage and review destination endpoints requiring verification.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-warning" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Queue Status</h3>
                <p className="text-2xl font-bold text-foreground">0 <span className="text-sm font-normal text-muted-foreground">Pending Approvals</span></p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">Awaiting verification from system administrators.</p>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                <Lock className="w-5 h-5 text-success" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Security Gate</h3>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Safeguard lead delivery by ensuring only validated endpoints receive data. Unauthorized destinations are automatically blocked.
            </p>
            <div className="flex gap-2 mt-3">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-success/10 text-success">Zero Trust Policy</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary">Active Protection</span>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Review Queue</h2>
            <Button variant="outline" size="sm" className="gap-1.5">
              <RefreshCw className="w-3.5 h-3.5" /> Refresh List
            </Button>
          </div>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center mb-4">
              <CheckCircle className="w-6 h-6 text-success" />
            </div>
            <h3 className="text-sm font-medium text-foreground mb-1">System Optimized</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              All destination requests have been processed. There are no pending items in the queue.
            </p>
          </div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
