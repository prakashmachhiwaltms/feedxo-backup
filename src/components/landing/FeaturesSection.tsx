import { motion } from "framer-motion";
import { 
  Route, Users, Filter, BarChart3, Puzzle, Shield,
} from "lucide-react";

const features = [
  {
    icon: Route,
    title: "Smart Lead Routing",
    description: "Route leads to the right buyers based on geography, vertical, cap limits, and custom rules — all in real-time.",
  },
  {
    icon: Users,
    title: "Vendor Management",
    description: "Onboard unlimited vendors, track lead quality, monitor duplicates, and manage source-level performance.",
  },
  {
    icon: Filter,
    title: "Advanced Filtering",
    description: "Apply multi-layer filters, validation rules, and deduplication before leads ever reach your buyers.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description: "Monitor delivery rates, rejection reasons, and revenue per lead with live dashboards and exportable reports.",
  },
  {
    icon: Puzzle,
    title: "Marketplace Integrations",
    description: "Connect to eMercury, Ongage, MailWizz, webhooks, and custom endpoints — or build your own via API.",
  },
  {
    icon: Shield,
    title: "Compliance & Approvals",
    description: "Zero-trust destination approvals, field-level access control, and audit trails for every routing decision.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm text-primary font-medium mb-3 uppercase tracking-wider">Features</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Everything you need to route leads
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From ingestion to delivery, FeedXO gives you full control over your lead flow.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={item}
              className="glass-card p-6 group hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <f.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
