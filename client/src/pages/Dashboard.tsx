import { useState } from "react";
import { useDeals, useCreateClaim, useClaims } from "@/hooks/use-deals";
import { DashboardLayout } from "@/components/ui-custom/DashboardLayout";
import { DealCard } from "@/components/ui-custom/DealCard";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { data: deals, isLoading: dealsLoading } = useDeals();
  const { data: claims, isLoading: claimsLoading } = useClaims();
  const createClaim = useCreateClaim();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const isLoading = dealsLoading || claimsLoading;

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="h-[70vh] flex items-center justify-center">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  // Filter deals
  const filteredDeals = deals?.filter(deal => {
    const matchesSearch = deal.title.toLowerCase().includes(search.toLowerCase()) || 
                          deal.provider.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filter === "all" || deal.category === filter;
    return matchesSearch && matchesCategory;
  });

  const handleClaim = (dealId: number) => {
    createClaim.mutate({ dealId });
  };

  const categories = ["all", "software", "service", "community", "other"];

  return (
    <DashboardLayout>
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">Available Perks</h1>
        <p className="text-muted-foreground">Browse exclusive deals for your startup.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input 
            placeholder="Search deals..." 
            className="pl-10 h-12 bg-card border-white/5 focus:border-primary/50"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
          {categories.map(cat => (
            <Button
              key={cat}
              variant={filter === cat ? "default" : "outline"}
              onClick={() => setFilter(cat)}
              className={`capitalize rounded-full ${filter === cat ? 'bg-primary text-primary-foreground' : 'border-white/10 hover:bg-white/5'}`}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {filteredDeals?.length === 0 ? (
        <div className="text-center py-20 bg-card/50 rounded-2xl border border-white/5">
          <p className="text-muted-foreground text-lg">No deals found matching your criteria.</p>
          <Button variant="link" onClick={() => {setSearch(""); setFilter("all")}} className="mt-2 text-primary">
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredDeals?.map((deal) => {
            const isClaimed = claims?.some(c => c.dealId === deal.id) ?? false;
            return (
              <DealCard
                key={deal.id}
                deal={deal}
                isClaimed={isClaimed}
                onClaim={() => handleClaim(deal.id)}
                isClaiming={createClaim.isPending && createClaim.variables?.dealId === deal.id}
              />
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
}
