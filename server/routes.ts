import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth } from "./auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Set up authentication (Passport session)
  setupAuth(app);

  // === DEALS ===
  app.get(api.deals.list.path, async (req, res) => {
    const deals = await storage.getDeals();
    
    // Logic: If user is not verified/logged in, hide discount codes
    if (!req.isAuthenticated() || req.user?.verificationStatus !== 'verified') {
      const sanitizedDeals = deals.map(d => ({
        ...d,
        discountCode: d.isLocked ? '***LOCKED***' : d.discountCode
      }));
      return res.json(sanitizedDeals);
    }
    
    res.json(deals);
  });

  app.get(api.deals.get.path, async (req, res) => {
    const deal = await storage.getDeal(Number(req.params.id));
    if (!deal) return res.status(404).json({ message: "Deal not found" });
    res.json(deal);
  });

  app.post(api.deals.create.path, async (req, res) => {
    // Basic Admin check (simplification)
    if (!req.isAuthenticated() || req.user?.role !== 'admin') {
      return res.status(403).json({ message: "Admin access required" });
    }

    try {
      const input = api.deals.create.input.parse(req.body);
      const deal = await storage.createDeal(input);
      res.status(201).json(deal);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // === CLAIMS ===
  app.get(api.claims.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const claims = await storage.getClaims(req.user.id);
    res.json(claims);
  });

  app.post(api.claims.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);

    try {
      const input = api.claims.create.input.parse(req.body);
      const claim = await storage.createClaim({
        ...input,
        userId: req.user.id
      });
      res.status(201).json(claim);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  return httpServer;
}

// Seed function to populate data
async function seedDatabase() {
  const deals = await storage.getDeals();
  if (deals.length === 0) {
    await storage.createDeal({
      title: "AWS Activate",
      description: "$5,000 in AWS Credits for 2 years.",
      provider: "Amazon Web Services",
      category: "software",
      discountValue: "$5,000 Credits",
      discountCode: "AWS-STARTUP-2024",
      isLocked: true,
      logoUrl: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg"
    });
    
    await storage.createDeal({
      title: "Notion for Startups",
      description: "6 months free of Notion Plus, including AI.",
      provider: "Notion",
      category: "software",
      discountValue: "6 Months Free",
      discountCode: "NOTION-START-UP",
      isLocked: true,
      logoUrl: "https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png"
    });

    await storage.createDeal({
      title: "Public Community",
      description: "Join the open community for founders.",
      provider: "Community",
      category: "community",
      discountValue: "Free Access",
      discountCode: "OPEN-ACCESS",
      isLocked: false, // Public deal
      logoUrl: null
    });
  }
}

// Run seed
seedDatabase().catch(console.error);
