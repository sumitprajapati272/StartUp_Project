import { pgTable, text, serial, integer, boolean, timestamp, varchar, pgEnum } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === ENUMS ===
export const roleEnum = pgEnum("role", ["user", "admin"]);
export const verificationStatusEnum = pgEnum("verification_status", ["unverified", "pending", "verified", "rejected"]);
export const dealTypeEnum = pgEnum("deal_type", ["software", "service", "community", "other"]);
export const claimStatusEnum = pgEnum("claim_status", ["pending", "approved", "rejected"]);

// === USERS ===
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: roleEnum("role").default("user").notNull(),
  verificationStatus: verificationStatusEnum("verification_status").default("unverified").notNull(),
  companyName: text("company_name"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === DEALS ===
export const deals = pgTable("deals", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  provider: text("provider").notNull(),
  category: dealTypeEnum("category").default("software").notNull(),
  discountCode: text("discount_code"), // Hidden if locked
  discountValue: text("discount_value").notNull(), // e.g. "50% OFF" or "$1000 Credit"
  logoUrl: text("logo_url"),
  isLocked: boolean("is_locked").default(true).notNull(), // Requires verification
  createdAt: timestamp("created_at").defaultNow(),
});

// === CLAIMS ===
export const claims = pgTable("claims", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  dealId: integer("deal_id").notNull().references(() => deals.id),
  status: claimStatusEnum("status").default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// === RELATIONS ===
export const usersRelations = relations(users, ({ many }) => ({
  claims: many(claims),
}));

export const dealsRelations = relations(deals, ({ many }) => ({
  claims: many(claims),
}));

export const claimsRelations = relations(claims, ({ one }) => ({
  user: one(users, {
    fields: [claims.userId],
    references: [users.id],
  }),
  deal: one(deals, {
    fields: [claims.dealId],
    references: [deals.id],
  }),
}));

// === SCHEMAS & TYPES ===
export const insertUserSchema = createInsertSchema(users).omit({ 
  id: true, 
  createdAt: true, 
  verificationStatus: true,
  role: true 
});

export const insertDealSchema = createInsertSchema(deals).omit({ 
  id: true, 
  createdAt: true 
});

export const insertClaimSchema = createInsertSchema(claims).omit({ 
  id: true, 
  createdAt: true,
  status: true,
  userId: true // Derived from session
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Deal = typeof deals.$inferSelect;
export type InsertDeal = z.infer<typeof insertDealSchema>;
export type Claim = typeof claims.$inferSelect;
export type InsertClaim = z.infer<typeof insertClaimSchema>;
