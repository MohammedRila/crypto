import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const campaigns = pgTable("campaigns", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  name: text("name").notNull(),
  businessType: text("business_type").notNull(), // ecommerce, crypto-project, nft, defi
  status: text("status").notNull().default("draft"), // draft, running, paused, completed
  spend: decimal("spend", { precision: 10, scale: 2 }).notNull().default("0"),
  revenue: decimal("revenue", { precision: 10, scale: 2 }).notNull().default("0"),
  roas: decimal("roas", { precision: 4, scale: 2 }).notNull().default("0"),
  ctr: decimal("ctr", { precision: 4, scale: 2 }).notNull().default("0"),
  cvr: decimal("cvr", { precision: 4, scale: 2 }).notNull().default("0"),
  cpa: decimal("cpa", { precision: 10, scale: 2 }).notNull().default("0"),
  adCopy: text("ad_copy"),
  imageUrl: text("image_url"),
  platform: text("platform").notNull().default("facebook"),
  targetAudience: json("target_audience"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const analytics = pgTable("analytics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  totalSpend: decimal("total_spend", { precision: 12, scale: 2 }).notNull().default("0"),
  totalRevenue: decimal("total_revenue", { precision: 12, scale: 2 }).notNull().default("0"),
  avgRoas: decimal("avg_roas", { precision: 4, scale: 2 }).notNull().default("0"),
  activeCampaigns: integer("active_campaigns").notNull().default(0),
  cryptoMetrics: json("crypto_metrics"), // DeFi CAC, NFT CVR, Token ROAS
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
});

export const businessProfiles = pgTable("business_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  businessType: text("business_type").notNull(),
  industry: text("industry"),
  monthlyRevenue: decimal("monthly_revenue", { precision: 12, scale: 2 }),
  targetMarket: text("target_market"),
  currentChallenges: json("current_challenges"),
  goals: json("goals"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertCampaignSchema = createInsertSchema(campaigns).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertBusinessProfileSchema = createInsertSchema(businessProfiles).omit({
  id: true,
  createdAt: true,
});

export const insertAnalyticsSchema = createInsertSchema(analytics).omit({
  id: true,
  lastUpdated: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertCampaign = z.infer<typeof insertCampaignSchema>;
export type Campaign = typeof campaigns.$inferSelect;
export type InsertBusinessProfile = z.infer<typeof insertBusinessProfileSchema>;
export type BusinessProfile = typeof businessProfiles.$inferSelect;
export type InsertAnalytics = z.infer<typeof insertAnalyticsSchema>;
export type Analytics = typeof analytics.$inferSelect;
