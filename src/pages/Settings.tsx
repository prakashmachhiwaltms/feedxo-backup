import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { User, Shield, LogOut, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Manage your account settings and preferences.</p>
        </div>

        <div className="flex gap-2">
          <Button variant="default" size="sm" className="gap-1.5">
            <User className="w-3.5 h-3.5" /> Profile
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Shield className="w-3.5 h-3.5" /> Security
          </Button>
        </div>

        <div className="glass-card p-6 space-y-5">
          <div>
            <h2 className="text-base font-semibold text-foreground">Personal Information</h2>
            <p className="text-sm text-muted-foreground">Update your personal details and how others see you on the platform.</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input defaultValue="Prakash" />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input defaultValue="prakashmachhiwaltms@gmail.com" disabled />
              <p className="text-xs text-muted-foreground">Email cannot be changed.</p>
            </div>
          </div>

          <Button size="sm">Save Changes</Button>
        </div>

        <div className="glass-card p-6 border-destructive/30">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-destructive" />
            <h2 className="text-base font-semibold text-foreground">Danger Zone</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-4">Actions here are permanent and cannot be undone.</p>

          <div className="flex items-center justify-between p-3 rounded-md bg-destructive/5 border border-destructive/20">
            <div>
              <p className="text-sm font-medium text-foreground">Sign out of all devices</p>
              <p className="text-xs text-muted-foreground">This will invalidate all active sessions.</p>
            </div>
            <Button variant="destructive" size="sm" className="gap-1.5">
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </Button>
          </div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
