import { DashboardLayout } from "@/components/DashboardLayout";
import { StatCard } from "@/components/StatCard";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import {
  Users,
  UserCheck,
  Radio,
  Target,
  FileText,
  RefreshCw,
  ArrowRight,
  Activity,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export default function Dashboard() {
  const now = new Date().toLocaleTimeString();

  return (
    <DashboardLayout>
      <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
        <motion.div variants={item} className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Overview of your data routing platform.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground">Last updated: {now}</span>
            <Button variant="outline" size="sm" className="gap-1.5">
              <RefreshCw className="w-3.5 h-3.5" />
              Refresh
            </Button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatCard title="Total Vendors" value={0} icon={Users} />
          <StatCard title="Total Customers" value={0} icon={UserCheck} />
          <StatCard title="Active Sources" value={0} icon={Radio} />
          <StatCard title="Active Campaigns" value={0} icon={Target} />
          <StatCard title="Leads (24h)" value={0} icon={FileText} />
        </motion.div>

        {/* Live Data Flow */}
        <motion.div variants={item} className="glass-card p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            Live Data Flow
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {["Source", "Customer", "Campaign", "Destination"].map((label) => (
              <div key={label} className="space-y-2">
                <label className="text-xs text-muted-foreground uppercase tracking-wider">
                  {label}
                </label>
                <div className="bg-muted/50 rounded-md p-3 text-sm text-muted-foreground min-h-[80px] flex items-center justify-center">
                  No matching {label.toLowerCase()}s.
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Action Cards */}
        <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-card p-6 group hover:border-primary/30 transition-colors">
            <h3 className="text-base font-semibold text-foreground mb-1">Ingest New Data</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Configure sources to start receiving leads from your vendors.
            </p>
            <Link to="/vendors">
              <Button variant="outline" size="sm" className="gap-1.5 group-hover:border-primary/50 group-hover:text-primary transition-colors">
                Manage Vendors <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
          <div className="glass-card p-6 group hover:border-primary/30 transition-colors">
            <h3 className="text-base font-semibold text-foreground mb-1">Route to Customers</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Define campaigns and outbound mapping to deliver leads to buyers.
            </p>
            <Link to="/customers">
              <Button variant="outline" size="sm" className="gap-1.5 group-hover:border-primary/50 group-hover:text-primary transition-colors">
                Manage Customers <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
