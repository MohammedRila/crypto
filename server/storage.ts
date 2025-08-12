import { type User, type InsertUser, type Campaign, type InsertCampaign, type BusinessProfile, type InsertBusinessProfile, type Analytics, type InsertAnalytics } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Campaigns
  getCampaign(id: string): Promise<Campaign | undefined>;
  getCampaignsByUserId(userId: string): Promise<Campaign[]>;
  createCampaign(campaign: InsertCampaign): Promise<Campaign>;
  updateCampaign(id: string, updates: Partial<Campaign>): Promise<Campaign | undefined>;

  // Business Profiles
  getBusinessProfile(userId: string): Promise<BusinessProfile | undefined>;
  createBusinessProfile(profile: InsertBusinessProfile): Promise<BusinessProfile>;
  updateBusinessProfile(userId: string, updates: Partial<BusinessProfile>): Promise<BusinessProfile | undefined>;

  // Analytics
  getAnalytics(userId: string): Promise<Analytics | undefined>;
  createOrUpdateAnalytics(analytics: InsertAnalytics & { userId: string }): Promise<Analytics>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private campaigns: Map<string, Campaign> = new Map();
  private businessProfiles: Map<string, BusinessProfile> = new Map();
  private analytics: Map<string, Analytics> = new Map();

  constructor() {
    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Create sample user
    const sampleUser: User = {
      id: "user-1",
      username: "demo@marketiq.com",
      password: "password123"
    };
    this.users.set(sampleUser.id, sampleUser);

    // Create sample campaigns
    const sampleCampaigns: Campaign[] = [
      {
        id: "campaign-1",
        userId: "user-1",
        name: "TrailPack 35L",
        businessType: "ecommerce",
        status: "running",
        spend: "9900.00",
        revenue: "21790.00",
        roas: "2.20",
        ctr: "1.8",
        cvr: "2.7",
        cpa: "23.00",
        adCopy: "Your weekend adventure-proof, ultra-light, waterproof companion.",
        imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        platform: "facebook",
        targetAudience: ["outdoor enthusiasts", "hikers", "adventure travelers"],
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: "campaign-2",
        userId: "user-1",
        name: "Alpine Boots Pro",
        businessType: "ecommerce",
        status: "running",
        spend: "4200.00",
        revenue: "13440.00",
        roas: "3.20",
        ctr: "2.1",
        cvr: "3.2",
        cpa: "18.50",
        adCopy: "Professional hiking boots for extreme conditions.",
        imageUrl: "https://pixabay.com/get/ge91bdbcda4b3e4330ffe839794015dbaea69a91471aec7c2afbbe0cddf665cdf12aff668c06ad581eceb3c47168963b89d848a97f13bea4e1820462d375893f2_1280.jpg",
        platform: "instagram",
        targetAudience: ["hikers", "mountaineers"],
        createdAt: new Date(Date.now() - 105 * 24 * 60 * 60 * 1000),
        updatedAt: new Date()
      },
      {
        id: "campaign-3",
        userId: "user-1",
        name: "EcoTent Series",
        businessType: "ecommerce",
        status: "running",
        spend: "7800.00",
        revenue: "21840.00",
        roas: "2.80",
        ctr: "1.9",
        cvr: "2.5",
        cpa: "25.20",
        adCopy: "Sustainable camping gear for eco-conscious adventurers.",
        imageUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
        platform: "facebook",
        targetAudience: ["eco-conscious consumers", "campers"],
        createdAt: new Date(Date.now() - 164 * 24 * 60 * 60 * 1000),
        updatedAt: new Date()
      }
    ];

    sampleCampaigns.forEach(campaign => {
      this.campaigns.set(campaign.id, campaign);
    });

    // Create sample analytics
    const sampleAnalytics: Analytics = {
      id: "analytics-1",
      userId: "user-1",
      totalSpend: "12030.00",
      totalRevenue: "127517.00",
      avgRoas: "2.33",
      activeCampaigns: 24,
      cryptoMetrics: {
        defiCAC: 89,
        nftCVR: 4.2,
        tokenROAS: 5.8,
        marketSentiment: "bullish"
      },
      lastUpdated: new Date()
    };
    this.analytics.set("user-1", sampleAnalytics);

    // Create sample business profile
    const sampleProfile: BusinessProfile = {
      id: "profile-1",
      userId: "user-1",
      businessType: "ecommerce",
      industry: "outdoor-gear",
      monthlyRevenue: "45000.00",
      targetMarket: "outdoor enthusiasts",
      currentChallenges: ["customer acquisition cost", "seasonal demand"],
      goals: ["increase ROAS", "expand market share"],
      createdAt: new Date()
    };
    this.businessProfiles.set("user-1", sampleProfile);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCampaign(id: string): Promise<Campaign | undefined> {
    return this.campaigns.get(id);
  }

  async getCampaignsByUserId(userId: string): Promise<Campaign[]> {
    return Array.from(this.campaigns.values()).filter(campaign => campaign.userId === userId);
  }

  async createCampaign(insertCampaign: InsertCampaign): Promise<Campaign> {
    const id = randomUUID();
    const campaign: Campaign = {
      ...insertCampaign,
      id,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.campaigns.set(id, campaign);
    return campaign;
  }

  async updateCampaign(id: string, updates: Partial<Campaign>): Promise<Campaign | undefined> {
    const campaign = this.campaigns.get(id);
    if (!campaign) return undefined;

    const updatedCampaign = { ...campaign, ...updates, updatedAt: new Date() };
    this.campaigns.set(id, updatedCampaign);
    return updatedCampaign;
  }

  async getBusinessProfile(userId: string): Promise<BusinessProfile | undefined> {
    return this.businessProfiles.get(userId);
  }

  async createBusinessProfile(insertProfile: InsertBusinessProfile): Promise<BusinessProfile> {
    const id = randomUUID();
    const profile: BusinessProfile = {
      ...insertProfile,
      id,
      createdAt: new Date()
    };
    this.businessProfiles.set(insertProfile.userId, profile);
    return profile;
  }

  async updateBusinessProfile(userId: string, updates: Partial<BusinessProfile>): Promise<BusinessProfile | undefined> {
    const profile = this.businessProfiles.get(userId);
    if (!profile) return undefined;

    const updatedProfile = { ...profile, ...updates };
    this.businessProfiles.set(userId, updatedProfile);
    return updatedProfile;
  }

  async getAnalytics(userId: string): Promise<Analytics | undefined> {
    return this.analytics.get(userId);
  }

  async createOrUpdateAnalytics(analyticsData: InsertAnalytics & { userId: string }): Promise<Analytics> {
    const existing = this.analytics.get(analyticsData.userId);
    const id = existing?.id || randomUUID();
    
    const analytics: Analytics = {
      ...analyticsData,
      id,
      lastUpdated: new Date()
    };
    
    this.analytics.set(analyticsData.userId, analytics);
    return analytics;
  }
}

export const storage = new MemStorage();
