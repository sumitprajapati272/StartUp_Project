import { db } from "./db";
import { users, deals, claims, type User, type InsertUser, type Deal, type InsertDeal, type Claim, type InsertClaim } from "@shared/schema";
import { eq } from "drizzle-orm";

import session from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  sessionStore: session.Store;
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Deals
  getDeals(): Promise<Deal[]>;
  getDeal(id: number): Promise<Deal | undefined>;
  createDeal(deal: InsertDeal): Promise<Deal>;

  // Claims
  getClaims(userId: number): Promise<(Claim & { deal: Deal })[]>;
  createClaim(claim: InsertClaim & { userId: number }): Promise<Claim>;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    this.sessionStore = new PostgresSessionStore({
      pool,
      createTableIfMissing: true,
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getDeals(): Promise<Deal[]> {
    return await db.select().from(deals).orderBy(deals.id);
  }

  async getDeal(id: number): Promise<Deal | undefined> {
    const [deal] = await db.select().from(deals).where(eq(deals.id, id));
    return deal;
  }

  async createDeal(insertDeal: InsertDeal): Promise<Deal> {
    const [deal] = await db.insert(deals).values(insertDeal).returning();
    return deal;
  }

  async getClaims(userId: number): Promise<(Claim & { deal: Deal })[]> {
    const result = await db
      .select({
        claim: claims,
        deal: deals
      })
      .from(claims)
      .innerJoin(deals, eq(claims.dealId, deals.id))
      .where(eq(claims.userId, userId));
    
    return result.map(r => ({ ...r.claim, deal: r.deal }));
  }

  async createClaim(insertClaim: InsertClaim & { userId: number }): Promise<Claim> {
    const [claim] = await db.insert(claims).values(insertClaim).returning();
    return claim;
  }
}

export const storage = new DatabaseStorage();
