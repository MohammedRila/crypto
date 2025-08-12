import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCampaignSchema, insertBusinessProfileSchema } from "@shared/schema";
import { cryptoApiService } from "./services/cryptoApi";
import { analysisEngine } from "./services/analysisEngine";
import { dynamicAnalysisEngine } from "./services/dynamicAnalysis";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get user analytics
  app.get("/api/analytics/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const analytics = await storage.getAnalytics(userId);
      
      if (!analytics) {
        return res.status(404).json({ message: "Analytics not found" });
      }

      res.json(analytics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  // Get user campaigns
  app.get("/api/campaigns/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const campaigns = await storage.getCampaignsByUserId(userId);
      res.json(campaigns);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch campaigns" });
    }
  });

  // Create new campaign
  app.post("/api/campaigns", async (req, res) => {
    try {
      const validatedData = insertCampaignSchema.parse(req.body);
      const campaign = await storage.createCampaign(validatedData);
      res.status(201).json(campaign);
    } catch (error) {
      res.status(400).json({ message: "Invalid campaign data" });
    }
  });

  // Get business profile
  app.get("/api/profile/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const profile = await storage.getBusinessProfile(userId);
      
      if (!profile) {
        return res.status(404).json({ message: "Profile not found" });
      }

      res.json(profile);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch profile" });
    }
  });

  // Create business profile
  app.post("/api/profile", async (req, res) => {
    try {
      const validatedData = insertBusinessProfileSchema.parse(req.body);
      const profile = await storage.createBusinessProfile(validatedData);
      res.status(201).json(profile);
    } catch (error) {
      res.status(400).json({ message: "Invalid profile data" });
    }
  });

  // Get crypto metrics
  app.get("/api/crypto/metrics", async (req, res) => {
    try {
      const metrics = await cryptoApiService.getCryptoMetrics();
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch crypto metrics" });
    }
  });

  // Get crypto marketing metrics by business type
  app.get("/api/crypto/marketing/:businessType", async (req, res) => {
    try {
      const { businessType } = req.params;
      const metrics = await cryptoApiService.getCryptoMarketingMetrics(businessType);
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch crypto marketing metrics" });
    }
  });

  // Get campaign analysis
  app.get("/api/analysis/campaign/:campaignId", async (req, res) => {
    try {
      const { campaignId } = req.params;
      const campaign = await storage.getCampaign(campaignId);
      
      if (!campaign) {
        return res.status(404).json({ message: "Campaign not found" });
      }

      const profile = await storage.getBusinessProfile(campaign.userId);
      const analysis = analysisEngine.analyzeCampaign(campaign, profile);
      
      res.json(analysis);
    } catch (error) {
      res.status(500).json({ message: "Failed to analyze campaign" });
    }
  });

  // Get market insights
  app.get("/api/insights/:businessType", async (req, res) => {
    try {
      const { businessType } = req.params;
      const insights = analysisEngine.generateMarketInsights(businessType);
      res.json(insights);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch market insights" });
    }
  });

  // Get AI recommendations
  app.get("/api/recommendations/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const campaigns = await storage.getCampaignsByUserId(userId);
      const analytics = await storage.getAnalytics(userId);
      
      const recommendations = analysisEngine.generateAIRecommendations(campaigns, analytics);
      res.json(recommendations);
    } catch (error) {
      res.status(500).json({ message: "Failed to generate recommendations" });
    }
  });

  // Dynamic analysis endpoint
  app.post("/api/analyze", async (req, res) => {
    try {
      const { businessType, monthlySpend, currentRevenue, industry, targetAudience, currentChallenges } = req.body;
      
      if (!businessType || !monthlySpend || !currentRevenue) {
        return res.status(400).json({ message: "Missing required fields" });
      }
      
      const analysis = dynamicAnalysisEngine.analyzeUserInput({
        businessType,
        monthlySpend: parseFloat(monthlySpend),
        currentRevenue: parseFloat(currentRevenue),
        industry,
        targetAudience,
        currentChallenges: currentChallenges || []
      });
      
      res.json(analysis);
    } catch (error) {
      console.error("Analysis error:", error);
      res.status(500).json({ message: "Analysis failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
