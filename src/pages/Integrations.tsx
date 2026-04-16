import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Send, Webhook, Server, Settings, Zap } from "lucide-react";
import { motion } from "framer-motion";

const integrations = [
  { name: "eMercury", description: "Standard email delivery and list management.", icon: Mail, status: "available" },
  { name: "Ongage", description: "Scale your marketing and communications.", icon: Send, status: "available" },
  { name: "MailWizz", description: "Advanced multi-step subscriber upsert automation.", icon: Mail, status: "available" },
  { name: "Generic Webhook", description: "Standard HTTP delivery to any endpoint.", icon: Webhook, status: "available" },
];

const advancedIntegrations = [
  { name: "Custom Webhook", description: "Send lead events to any URL with full control over headers, method, and payload template.", icon: Settings },
  { name: "Internal Delivery", description: "Push events directly to your own internal servers or private VPC.", icon: Server, badge: "Enterprise Only" },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export default function Integrations() {
  return (
    <DashboardLayout>
      <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
        <motion.div variants={item}>
          <h1 className="text-2xl font-bold text-foreground">Marketplace & Integrations</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Connect your apps. Extend workflows by connecting FeedXO to your favorite platforms.
          </p>
        </motion.div>

        <motion.div variants={item} className="flex gap-2">
          <Button variant="default" size="sm">Marketplace</Button>
          <Button variant="outline" size="sm">My Connections</Button>
        </motion.div>

        <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {integrations.map((int) => (
            <div key={int.name} className="glass-card p-5 flex flex-col gap-3 group hover:border-primary/30 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <int.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">{int.name}</h3>
              <p className="text-xs text-muted-foreground flex-1">{int.description}</p>
              <Button variant="outline" size="sm" className="w-full mt-auto">Configure</Button>
            </div>
          ))}
        </motion.div>

        <motion.div variants={item}>
          <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary" />
            Advanced Options
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {advancedIntegrations.map((int) => (
              <div key={int.name} className="glass-card p-5 flex items-start gap-4 group hover:border-primary/30 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                  <int.icon className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-semibold text-foreground">{int.name}</h3>
                    {int.badge && <Badge variant="secondary" className="text-[10px]">{int.badge}</Badge>}
                  </div>
                  <p className="text-xs text-muted-foreground">{int.description}</p>
                </div>
                <Button variant="outline" size="sm" className="shrink-0">
                  Configure
                </Button>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
