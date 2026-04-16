import { motion } from "framer-motion";

const steps = [
  { step: "01", title: "Ingest", description: "Connect vendor sources via API, webhook, or file upload. Leads flow in automatically." },
  { step: "02", title: "Validate", description: "Apply filters, dedup rules, and field validation. Bad data gets rejected instantly." },
  { step: "03", title: "Route", description: "Smart routing sends qualified leads to the right buyer based on your campaign rules." },
  { step: "04", title: "Deliver", description: "Real-time delivery with retry logic, response tracking, and revenue attribution." },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm text-primary font-medium mb-3 uppercase tracking-wider">How It Works</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Four steps to lead revenue
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-gradient-to-r from-primary/40 to-transparent" />
              )}
              <div className="glass-card p-6 text-center relative">
                <span className="text-4xl font-bold text-primary/20 mb-3 block">{s.step}</span>
                <h3 className="text-lg font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
