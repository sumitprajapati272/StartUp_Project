import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import type { InsertDeal, InsertClaim } from "@shared/schema";

// === DEALS ===

export function useDeals() {
  return useQuery({
    queryKey: [api.deals.list.path],
    queryFn: async () => {
      const res = await fetch(api.deals.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch deals");
      return api.deals.list.responses[200].parse(await res.json());
    },
  });
}

export function useDeal(id: number) {
  return useQuery({
    queryKey: [api.deals.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.deals.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch deal");
      return api.deals.get.responses[200].parse(await res.json());
    },
  });
}

export function useCreateDeal() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertDeal) => {
      const res = await fetch(api.deals.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 403) throw new Error("Unauthorized: Admin only");
        throw new Error("Failed to create deal");
      }
      return api.deals.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.deals.list.path] });
      toast({ title: "Success", description: "Deal created successfully" });
    },
    onError: (err) => {
      toast({ 
        title: "Error", 
        description: err instanceof Error ? err.message : "Failed to create deal",
        variant: "destructive"
      });
    },
  });
}

// === CLAIMS ===

export function useClaims() {
  return useQuery({
    queryKey: [api.claims.list.path],
    queryFn: async () => {
      const res = await fetch(api.claims.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch claims");
      return api.claims.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateClaim() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertClaim) => {
      const res = await fetch(api.claims.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.claims.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to claim deal");
      }
      return api.claims.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.claims.list.path] });
      // Also invalidate deals list if we want to update locked state based on claims (if logic existed)
      toast({ title: "Deal Claimed!", description: "Your claim has been submitted." });
    },
    onError: (err) => {
      toast({ 
        title: "Claim Failed", 
        description: err instanceof Error ? err.message : "Could not claim deal",
        variant: "destructive"
      });
    },
  });
}
