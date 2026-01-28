import { useClaims } from "@/hooks/use-deals";
import { DashboardLayout } from "@/components/ui-custom/DashboardLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, ExternalLink, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function ClaimsPage() {
  const { data: claims, isLoading } = useClaims();
  const { toast } = useToast();

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({ title: "Copied!", description: "Discount code copied to clipboard." });
  };

  if (isLoading) {
    return (
      <DashboardLayout>
         <div className="h-[70vh] flex items-center justify-center">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">My Claims</h1>
        <p className="text-muted-foreground">Manage your activated perks and subscriptions.</p>
      </div>

      <div className="grid gap-6">
        {claims?.length === 0 ? (
          <div className="text-center py-20 bg-card/50 rounded-2xl border border-white/5">
             <p className="text-muted-foreground text-lg mb-4">You haven't claimed any perks yet.</p>
             <Button asChild>
               <a href="/dashboard">Browse Perks</a>
             </Button>
          </div>
        ) : (
          claims?.map((claim) => (
            <div 
              key={claim.id} 
              className="flex flex-col md:flex-row items-center gap-6 p-6 bg-card border border-white/5 rounded-2xl shadow-lg hover:border-primary/20 transition-all"
            >
              <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center p-2 border border-white/10 shrink-0">
                 {/* Placeholder for Deal Logo */}
                 <span className="font-bold text-xl text-primary">{claim.deal.provider.charAt(0)}</span>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
                  <h3 className="text-lg font-bold">{claim.deal.title}</h3>
                  <Badge variant="outline" className="w-fit mx-auto md:mx-0 border-primary/30 text-primary bg-primary/5">
                    {claim.status}
                  </Badge>
                </div>
                <p className="text-muted-foreground text-sm">{claim.deal.provider} • Claimed on {new Date(claim.createdAt!).toLocaleDateString()}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <div className="flex items-center gap-2 bg-black/40 px-4 py-2 rounded-lg border border-white/10 flex-1 justify-between">
                  <code className="text-primary font-mono font-bold tracking-wider">
                    {claim.deal.discountCode || "PENDING"}
                  </code>
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => copyCode(claim.deal.discountCode || "")}>
                    <Copy className="w-3 h-3" />
                  </Button>
                </div>
                <Button variant="outline" className="gap-2 border-white/10 hover:bg-white/5">
                  <ExternalLink className="w-4 h-4" />
                  Redeem
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
}
