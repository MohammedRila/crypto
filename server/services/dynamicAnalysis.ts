interface AnalysisInput {
  businessType: string;
  monthlySpend: number;
  currentRevenue: number;
  industry?: string;
  targetAudience?: string;
  currentChallenges?: string[];
}

interface DynamicAnalysisResult {
  currentMetrics: {
    spend: number;
    revenue: number;
    roas: string;
    cac: string;
    conversionRate: string;
  };
  industryBenchmarks: {
    avgROAS: number;
    avgCAC: number;
    avgCVR: number;
    competitorSpend: string;
  };
  projections: {
    optimizedROAS: string;
    projectedRevenue: string;
    revenueIncrease: string;
    recommendedBudget: string;
  };
  recommendations: Array<{
    priority: 'high' | 'medium' | 'low';
    title: string;
    description: string;
    action: string;
    impact: string;
  }>;
  marketInsights: Array<{
    trend: string;
    growth: string;
    opportunity: string;
    relevance: string;
  }>;
}

export class DynamicAnalysisEngine {
  private industryBenchmarks = {
    'ecommerce': { avgROAS: 2.5, avgCTR: 1.2, avgCVR: 2.8, avgCPA: 25 },
    'outdoor-gear': { avgROAS: 2.8, avgCTR: 1.5, avgCVR: 3.2, avgCPA: 22 },
    'fashion': { avgROAS: 2.2, avgCTR: 1.1, avgCVR: 2.5, avgCPA: 28 },
    'tech': { avgROAS: 3.1, avgCTR: 0.9, avgCVR: 2.1, avgCPA: 45 },
    'health': { avgROAS: 3.4, avgCTR: 1.3, avgCVR: 3.8, avgCPA: 35 },
    'crypto-project': { avgROAS: 4.2, avgCTR: 0.8, avgCVR: 1.5, avgCPA: 85 },
    'nft': { avgROAS: 3.5, avgCTR: 1.1, avgCVR: 2.2, avgCPA: 45 },
    'defi': { avgROAS: 5.2, avgCTR: 0.9, avgCVR: 1.8, avgCPA: 95 },
    'gaming': { avgROAS: 2.9, avgCTR: 1.4, avgCVR: 2.6, avgCPA: 32 },
    'food': { avgROAS: 2.1, avgCTR: 1.6, avgCVR: 3.1, avgCPA: 18 },
    'beauty': { avgROAS: 2.7, avgCTR: 1.7, avgCVR: 3.4, avgCPA: 24 },
  };

  private challengeMultipliers = {
    'High customer acquisition cost': { roas: -0.3, cac: 1.4 },
    'Low conversion rates': { cvr: -0.4, roas: -0.2 },
    'Poor ROAS performance': { roas: -0.5 },
    'Seasonal demand fluctuations': { revenue: 0.2 },
    'Limited marketing budget': { efficiency: 1.2 },
    'Competition saturation': { cac: 1.3, ctr: -0.2 },
    'Brand awareness issues': { ctr: -0.3, cvr: -0.2 },
    'Customer retention problems': { ltv: -0.4 }
  };

  analyzeUserInput(input: AnalysisInput): DynamicAnalysisResult {
    const { businessType, monthlySpend, currentRevenue, industry, currentChallenges = [] } = input;
    
    // Calculate current metrics
    const currentROAS = currentRevenue / monthlySpend;
    const estimatedClicks = this.estimateClicks(monthlySpend, businessType);
    const estimatedConversions = currentRevenue / this.getAverageOrderValue(businessType);
    const currentCAC = monthlySpend / estimatedConversions;
    const currentCVR = (estimatedConversions / estimatedClicks) * 100;

    // Get industry benchmarks (dynamic based on business type and industry)
    const benchmarkKey = industry || businessType;
    const benchmarks = this.industryBenchmarks[benchmarkKey as keyof typeof this.industryBenchmarks] 
      || this.industryBenchmarks.ecommerce;

    // Apply challenge multipliers to current performance
    let adjustedBenchmarks = { ...benchmarks };
    currentChallenges.forEach(challenge => {
      const multiplier = this.challengeMultipliers[challenge as keyof typeof this.challengeMultipliers];
      if (multiplier) {
        if (multiplier.roas) adjustedBenchmarks.avgROAS *= (1 + multiplier.roas);
        if (multiplier.cac) adjustedBenchmarks.avgCPA *= multiplier.cac;
        if (multiplier.cvr) adjustedBenchmarks.avgCVR *= (1 + multiplier.cvr);
      }
    });

    // Calculate projections based on current vs benchmark performance
    const roasGap = adjustedBenchmarks.avgROAS / currentROAS;
    const optimizationPotential = Math.min(roasGap * 0.6, 1.5); // Cap at 50% improvement
    const optimizedROAS = currentROAS * (1 + optimizationPotential * 0.3);
    const projectedRevenue = monthlySpend * optimizedROAS;
    const revenueIncrease = ((projectedRevenue - currentRevenue) / currentRevenue) * 100;

    // Generate dynamic recommendations based on specific gaps
    const recommendations = this.generateDynamicRecommendations(
      input, currentROAS, adjustedBenchmarks, currentCAC, currentCVR
    );

    // Generate market insights based on business type and current trends
    const marketInsights = this.generateMarketInsights(businessType, industry);

    return {
      currentMetrics: {
        spend: monthlySpend,
        revenue: currentRevenue,
        roas: currentROAS.toFixed(2),
        cac: currentCAC.toFixed(0),
        conversionRate: currentCVR.toFixed(1),
      },
      industryBenchmarks: {
        avgROAS: adjustedBenchmarks.avgROAS,
        avgCAC: adjustedBenchmarks.avgCPA,
        avgCVR: adjustedBenchmarks.avgCVR,
        competitorSpend: this.estimateCompetitorSpend(businessType, monthlySpend),
      },
      projections: {
        optimizedROAS: optimizedROAS.toFixed(2),
        projectedRevenue: projectedRevenue.toFixed(0),
        revenueIncrease: revenueIncrease.toFixed(1),
        recommendedBudget: (monthlySpend * 1.2).toFixed(0),
      },
      recommendations,
      marketInsights,
    };
  }

  private generateDynamicRecommendations(
    input: AnalysisInput, 
    currentROAS: number, 
    benchmarks: any, 
    currentCAC: number, 
    currentCVR: number
  ) {
    const recommendations = [];
    const { businessType, currentChallenges = [] } = input;

    // ROAS-based recommendations
    if (currentROAS < benchmarks.avgROAS * 0.7) {
      recommendations.push({
        priority: 'high' as const,
        title: 'Critical ROAS Optimization Required',
        description: `Your ROAS (${currentROAS.toFixed(2)}x) is ${((benchmarks.avgROAS - currentROAS) / benchmarks.avgROAS * 100).toFixed(0)}% below industry average`,
        action: 'Immediately pause low-performing ad sets and focus budget on top 20% performers',
        impact: `Potential ${((benchmarks.avgROAS - currentROAS) * input.monthlySpend).toFixed(0)} monthly revenue increase`
      });
    } else if (currentROAS > benchmarks.avgROAS * 1.2) {
      recommendations.push({
        priority: 'medium' as const,
        title: 'Scale High-Performing Campaigns',
        description: `Your ROAS exceeds industry average - opportunity to scale`,
        action: 'Increase budget by 30-50% and create lookalike audiences',
        impact: `Potential ${(input.monthlySpend * 0.4 * currentROAS).toFixed(0)} additional monthly revenue`
      });
    }

    // CAC-based recommendations
    if (currentCAC > benchmarks.avgCPA * 1.3) {
      recommendations.push({
        priority: 'high' as const,
        title: 'Customer Acquisition Cost Too High',
        description: `Your CAC ($${currentCAC.toFixed(0)}) is ${((currentCAC - benchmarks.avgCPA) / benchmarks.avgCPA * 100).toFixed(0)}% above industry average`,
        action: 'Refine targeting to reach more qualified prospects and improve landing pages',
        impact: `Save $${((currentCAC - benchmarks.avgCPA) * (input.currentRevenue / currentCAC)).toFixed(0)} monthly on acquisition costs`
      });
    }

    // Business type specific recommendations
    if (businessType === 'crypto-project' || businessType === 'nft' || businessType === 'defi') {
      recommendations.push({
        priority: 'medium' as const,
        title: 'Crypto Market Timing Strategy',
        description: 'Leverage market sentiment and timing for optimal performance',
        action: 'Schedule campaigns during bullish periods and create community-focused content',
        impact: 'Up to 40% improvement in engagement and conversion rates'
      });
    }

    // Challenge-specific recommendations
    currentChallenges.forEach(challenge => {
      if (challenge === 'High customer acquisition cost') {
        recommendations.push({
          priority: 'high' as const,
          title: 'Optimize Targeting Precision',
          description: 'Current targeting may be too broad, leading to higher costs',
          action: 'Test narrow interests, custom audiences, and exclude non-converters',
          impact: '25-40% CAC reduction possible with precise targeting'
        });
      }
      
      if (challenge === 'Low conversion rates') {
        recommendations.push({
          priority: 'high' as const,
          title: 'Landing Page Conversion Optimization',
          description: 'Traffic quality is good but conversion funnel needs optimization',
          action: 'A/B test landing pages, simplify checkout, add social proof',
          impact: 'CVR improvements typically increase revenue by 15-30%'
        });
      }
    });

    return recommendations.slice(0, 4); // Return top 4 recommendations
  }

  private generateMarketInsights(businessType: string, industry?: string) {
    const insightMap: Record<string, Array<{trend: string, growth: string, opportunity: string, relevance: string}>> = {
      'ecommerce': [
        { trend: 'Mobile Commerce Growth', growth: '+23%', opportunity: 'Optimize for mobile-first experiences', relevance: 'High' },
        { trend: 'Personalization Demand', growth: '+31%', opportunity: 'Implement dynamic product recommendations', relevance: 'High' },
      ],
      'crypto-project': [
        { trend: 'DeFi Adoption Surge', growth: '+156%', opportunity: 'Position as utility-focused project', relevance: 'Very High' },
        { trend: 'Institutional Interest', growth: '+89%', opportunity: 'Target enterprise and professional investors', relevance: 'High' },
      ],
      'nft': [
        { trend: 'Utility-Focused Collections', growth: '+67%', opportunity: 'Emphasize real-world utility and rewards', relevance: 'Very High' },
        { trend: 'Community-Driven Projects', growth: '+45%', opportunity: 'Build strong Discord/social communities', relevance: 'High' },
      ],
      'defi': [
        { trend: 'Yield Aggregation', growth: '+78%', opportunity: 'Offer competitive yield strategies', relevance: 'High' },
        { trend: 'Cross-Chain Solutions', growth: '+134%', opportunity: 'Support multiple blockchain networks', relevance: 'Very High' },
      ]
    };

    return insightMap[businessType] || insightMap.ecommerce;
  }

  private estimateClicks(spend: number, businessType: string): number {
    const avgCPCMap: Record<string, number> = {
      'ecommerce': 0.8, 'crypto-project': 2.1, 'nft': 1.4, 'defi': 2.8,
      'fashion': 0.9, 'tech': 1.2, 'health': 1.1
    };
    const avgCPC = avgCPCMap[businessType] || 1.0;
    return spend / avgCPC;
  }

  private getAverageOrderValue(businessType: string): number {
    const aovMap: Record<string, number> = {
      'ecommerce': 65, 'crypto-project': 850, 'nft': 220, 'defi': 1200,
      'fashion': 85, 'tech': 150, 'health': 95
    };
    return aovMap[businessType] || 75;
  }

  private estimateCompetitorSpend(businessType: string, userSpend: number): string {
    const multipliers: Record<string, number> = {
      'crypto-project': 3.2, 'defi': 4.1, 'nft': 2.8, 'ecommerce': 1.8
    };
    const multiplier = multipliers[businessType] || 2.0;
    const competitorSpend = userSpend * multiplier;
    return `$${(competitorSpend / 1000).toFixed(0)}K+`;
  }
}

export const dynamicAnalysisEngine = new DynamicAnalysisEngine();