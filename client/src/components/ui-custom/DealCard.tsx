import { motion } from "framer-motion";
import { Deal } from "@shared/schema";
import { Lock, Unlock, ArrowRight, ExternalLink, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface DealCardProps {
  deal: Deal;
  isClaimed: boolean;
  onClaim: () => void;
  isClaiming: boolean;
}

export function DealCard({ deal, isClaimed, onClaim, isClaiming }: DealCardProps) {
  const isLocked = deal.isLocked && !isClaimed;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col glass-card rounded-2xl p-6 h-full overflow-hidden"
    >
      {/* Background Gradient Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-6">
          <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden p-2">
             {/* Fallback to text logo if no image */}
             {deal.logoUrl ? (
                <img src={deal.logoUrl} alt={deal.provider} className="w-full h-full object-contain" />
             ) : (
                <span className="text-xl font-bold text-primary">{deal.provider.charAt(0)}</span>
             )}
          </div>
          <Badge variant={isLocked ? "secondary" : "default"} className={`
            px-3 py-1 text-xs font-semibold uppercase tracking-wider
            ${isLocked ? 'bg-secondary/20 text-secondary' : 'bg-primary/20 text-primary'}
          `}>
            {deal.category}
          </Badge>
        </div>

        <h3 className="text-xl font-bold mb-1">{deal.title}</h3>
        <p className="text-sm font-medium text-primary mb-3">{deal.provider}</p>
        <p className="text-muted-foreground text-sm mb-6 line-clamp-2 flex-grow">
          {deal.description}
        </p>

        <div className="mt-auto space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-black/20 border border-white/5">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Value</span>
            <span className="font-bold text-white">{deal.discountValue}</span>
          </div>

          {isClaimed ? (
            <div className="space-y-2">
              <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg text-center">
                <span className="block text-xs text-primary mb-1">Your Code:</span>
                <code className="font-mono text-lg font-bold text-white tracking-widest selection:bg-primary/30">
                  {deal.discountCode || "ACTIVATED"}
                </code>
              </div>
              <Button variant="ghost" className="w-full text-xs text-muted-foreground hover:text-primary">
                <ExternalLink className="w-3 h-3 mr-1" /> Redeem on site
              </Button>
            </div>
          ) : (
            <Button 
              onClick={onClaim} 
              disabled={isClaiming || !deal.isLocked} // If unlocked by default, it might be auto-visible, but schema says deals default locked
              className={`w-full h-12 rounded-xl font-semibold shadow-lg transition-all
                ${isLocked 
                  ? 'bg-secondary hover:bg-secondary/90 text-white shadow-secondary/25' 
                  : 'bg-primary hover:bg-primary/90 text-primary-foreground shadow-primary/25'
                }
              `}
            >
              {isClaiming ? "Unlocking..." : (
                <>
                  {isLocked ? <Lock className="w-4 h-4 mr-2" /> : <Unlock className="w-4 h-4 mr-2" />}
                  {isLocked ? "Unlock Deal" : "Claim Now"}
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
