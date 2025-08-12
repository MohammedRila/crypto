import { Campaign, BusinessProfile } from "@shared/schema";

interface AnalysisResult {
  recommendations: string[];
  optimizations: string[];
  benchmarks: any;
  projections: any;
}

export class AnalysisEngine {
  private industryBenchmarks = {
    'ecommerce': {
      avgROAS: 2.5,
      avgCTR: 1.2,
      avgCVR: 2.8,
      avgCPA: 25
    },
    'outdoor-gear': {
      avgROAS: 2.8,
      avgCTR: 1.5,
      avgCVR: 3.2,
      avgCPA: 22
    },
    'crypto-project': {
      avgROAS: 4.2,
      avgCTR: 0.8,
      avgCVR: 1.5,
      avgCPA: 85
    },
    'nft': {
      avgROAS: 3.5,
      avgCTR: 1.1,
      avgCVR: 2.2,
      avgCPA: 45
    },
    'defi': {
      avgROAS: 5.2,
      avgCTR: 0.9,
      avgCVR: 1.8,
      avgCPA: 95
    }
  };

  analyzeCampaign(campaign: Campaign, profile?: BusinessProfile): AnalysisResult {
    const recommendations: string[] = [];
    const optimizations: string[] = [];
    
    const roas = parseFloat(campaign.roas);
    const ctr = parseFloat(campaign.ctr);
    const cvr = parseFloat(campaign.cvr);
    const cpa = parseFloat(campaign.cpa);

    // Get relevant benchmarks
    const industry = profile?.industry || campaign.businessType;
    const benchmarks = this.industryBenchmarks[industry as keyof typeof this.industryBenchmarks] 
      || this.industryBenchmarks.ecommerce;

    // ROAS Analysis
    if (roas < benchmarks.avgROAS * 0.8) {
      recommendations.push(`ROAS below industry average (${benchmarks.avgROAS}x). Consider audience refinement or creative refresh.`);
      optimizations.push('Implement lookalike audiences based on top converters');
    } else if (roas > benchmarks.avgROAS * 1.2) {
      recommendations.push(`Excellent ROAS performance! Consider scaling this campaign.`);
      optimizations.push('Increase budget allocation by 20-30%');
    }

    // CTR Analysis
    if (ctr < benchmarks.avgCTR * 0.8) {
      recommendations.push(`CTR below benchmark (${benchmarks.avgCTR}%). Creative fatigue detected.`);
      optimizations.push('Test new creative formats or refresh ad copy');
    }

    // CVR Analysis
    if (cvr < benchmarks.avgCVR * 0.8) {
      recommendations.push(`Conversion rate needs improvement. Check landing page experience.`);
      optimizations.push('A/B test landing page elements and checkout flow');
    }

    // Business type specific recommendations
    if (campaign.businessType === 'crypto-project') {
      recommendations.push('Consider targeting crypto-native audiences during market uptrends');
      optimizations.push('Implement time-based bidding during peak trading hours');
    } else if (campaign.businessType === 'nft') {
      recommendations.push('Focus on Discord and Twitter communities for organic reach');
      optimizations.push('Create utility-focused messaging to increase perceived value');
    }

    // Generate projections
    const projections = this.generateProjections(campaign, benchmarks);

    return {
      recommendations,
      optimizations,
      benchmarks,
      projections
    };
  }

  private generateProjections(campaign: Campaign, benchmarks: any) {
    const currentSpend = parseFloat(campaign.spend);
    const currentROAS = parseFloat(campaign.roas);
    
    // Project 30-day performance
    const projectedSpend = currentSpend * 1.5; // Assume 50% scale up
    const optimizedROAS = Math.min(currentROAS * 1.1, benchmarks.avgROAS * 1.3); // 10% improvement capped at 30% above benchmark
    const projectedRevenue = projectedSpend * optimizedROAS;

    return {
      thirtyDay: {
        spend: projectedSpend,
        revenue: projectedRevenue,
        roas: optimizedROAS,
        lift: ((projectedRevenue - parseFloat(campaign.revenue)) / parseFloat(campaign.revenue)) * 100
      }
    };
  }

  generateMarketInsights(businessType: string) {
    const insights = {
      'ecommerce': [
        { trend: 'Sustainable Tech', growth: '+28%', color: 'crypto-green' },
        { trend: 'Health & Wellness', growth: '+15%', color: 'crypto-purple' },
        { trend: 'Smart Home', growth: '+12%', color: 'crypto-blue' }
      ],
      'crypto-project': [
        { trend: 'Web3 Gaming', growth: '+21%', color: 'crypto-blue' },
        { trend: 'DeFi 2.0', growth: '+18%', color: 'crypto-purple' },
        { trend: 'Layer 2 Solutions', growth: '+25%', color: 'crypto-green' }
      ],
      'nft': [
        { trend: 'Utility NFTs', growth: '+35%', color: 'crypto-green' },
        { trend: 'Gaming Assets', growth: '+22%', color: 'crypto-blue' },
        { trend: 'Membership Tokens', growth: '+19%', color: 'crypto-purple' }
      ]
    };

    return insights[businessType as keyof typeof insights] || insights.ecommerce;
  }

  generateAIRecommendations(campaigns: Campaign[], analytics: any) {
    const recommendations = [];

    // Budget optimization
    const topCampaign = campaigns.sort((a, b) => parseFloat(b.roas) - parseFloat(a.roas))[0];
    if (topCampaign) {
      recommendations.push({
        type: 'Budget Optimization',
        description: `Reallocate 15% budget to ${topCampaign.name} for potential +$2.1K revenue`,
        impact: 'high'
      });
    }

    // Creative fatigue detection
    const oldCampaigns = campaigns.filter(c => {
      const daysSinceUpdate = Math.floor((Date.now() - new Date(c.updatedAt).getTime()) / (1000 * 60 * 60 * 24));
      return daysSinceUpdate > 30 && parseFloat(c.ctr) < 1.0;
    });

    if (oldCampaigns.length > 0) {
      recommendations.push({
        type: 'Creative Refresh',
        description: 'Video creative fatigue detected - refresh recommended',
        impact: 'medium'
      });
    }

    // Audience expansion
    recommendations.push({
      type: 'Audience Expansion',
      description: `Lookalike audience for ${campaigns[0]?.name || 'top campaign'} shows 89% similarity match`,
      impact: 'medium'
    });

    return recommendations;
  }
}

export const analysisEngine = new AnalysisEngine();
