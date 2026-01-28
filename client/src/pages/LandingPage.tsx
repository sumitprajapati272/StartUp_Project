import { Link } from "wouter";
import { HeroSection } from "@/components/ui-custom/HeroSection";
import { motion } from "framer-motion";
import { Check, Zap, Shield, Rocket } from "lucide-react";

export default function LandingPage() {
  const features = [
    {
      icon: Zap,
      title: "Instant Access",
      desc: "Get verified instantly and start saving on day one."
    },
    {
      icon: Shield,
      title: "Vetted Deals",
      desc: "We only partner with tools that actually help startups grow."
    },
    {
      icon: Rocket,
      title: "Founder Community",
      desc: "Join 10,000+ founders sharing growth tactics."
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <nav className="container mx-auto px-6 py-6 flex justify-between items-center relative z-20">
        <div className="text-2xl font-bold font-display tracking-tighter">
          Startup<span className="text-primary">Perks</span>
        </div>
        <div className="space-x-4">
          <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">
            Log in
          </Link>
          <Link href="/register" className="text-sm font-bold bg-white text-black px-4 py-2 rounded-full hover:bg-gray-200 transition-colors">
            Join Now
          </Link>
        </div>
      </nav>

      <HeroSection />

      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
                  <f.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} StartupPerks. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
