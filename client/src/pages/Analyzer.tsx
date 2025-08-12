import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import { Link } from "wouter";

interface AnalysisForm {
  businessType: string;
  monthlySpend: string;
  currentRevenue: string;
  industry: string;
  targetAudience: string;
  currentChallenges: string[];
}

export default function Analyzer() {
  const [formData, setFormData] = useState<AnalysisForm>({
    businessType: "",
    monthlySpend: "",
    currentRevenue: "",
    industry: "",
    targetAudience: "",
    currentChallenges: [],
  });

  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const businessTypes = [
    { value: "ecommerce", label: "E-commerce Store", icon: "fas fa-shopping-cart" },
    { value: "crypto-project", label: "Crypto Project", icon: "fab fa-bitcoin" },
    { value: "nft", label: "NFT Collection", icon: "fas fa-image" },
    { value: "defi", label: "DeFi Platform", icon: "fas fa-coins" },
  ];

  const industries = [
    "outdoor-gear", "fashion", "tech", "health", "crypto", "gaming",
    "food", "beauty", "automotive", "finance", "education", "real-estate"
  ];

  const commonChallenges = [
    "High customer acquisition cost",
    "Low conversion rates",
    "Poor ROAS performance",
    "Seasonal demand fluctuations",
    "Limited marketing budget",
    "Competition saturation",
    "Brand awareness issues",
    "Customer retention problems"
  ];

  const handleAnalyze = async () => {
    if (!formData.businessType || !formData.monthlySpend || !formData.currentRevenue) {
      toast({
        title: "Missing Information",
        description: "Please fill in business type, monthly spend, and current revenue",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);

    try {
      // Simulate analysis using rule-based logic
      const spend = parseFloat(formData.monthlySpend);
      const revenue = parseFloat(formData.currentRevenue);
      const currentROAS = revenue / spend;

      // Get industry benchmarks
      const insights = await api.insights.getMarket(formData.businessType);
      const cryptoMetrics = formData.businessType.includes('crypto') || formData.businessType === 'nft' || formData.businessType === 'defi' 
        ? await api.crypto.getMarketingMetrics(formData.businessType)
        : null;

      // Calculate projections and recommendations
      const industryAvgROAS = cryptoMetrics ? cryptoMetrics.avgROAS : 2.5;
      const potentialROAS = Math.min(currentROAS * 1.3, industryAvgROAS * 1.2);
      const projectedRevenue = spend * potentialROAS;
      const revenueIncrease = ((projectedRevenue - revenue) / revenue * 100).toFixed(1);

      const analysis = {
        currentMetrics: {
          spend,
          revenue,
          roas: currentROAS.toFixed(2),
        },
        industryBenchmarks: {
          avgROAS: industryAvgROAS,
          avgCAC: cryptoMetrics?.avgCAC || 25,
          avgCVR: cryptoMetrics?.avgCVR || 2.8,
        },
        projections: {
          optimizedROAS: potentialROAS.toFixed(2),
          projectedRevenue: projectedRevenue.toFixed(0),
          revenueIncrease: revenueIncrease,
        },
        recommendations: generateRecommendations(formData, currentROAS, industryAvgROAS),
        marketInsights: insights,
        cryptoInsights: cryptoMetrics
      };

      setAnalysisResult(analysis);
      
      toast({
        title: "Analysis Complete",
        description: `Found potential for ${revenueIncrease}% revenue increase`
      });

    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Unable to complete analysis. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const generateRecommendations = (data: AnalysisForm, currentROAS: number, benchmarkROAS: number) => {
    const recommendations = [];

    if (currentROAS < benchmarkROAS * 0.8) {
      recommendations.push({
        priority: "high",
        title: "ROAS Optimization Critical",
        description: "Your ROAS is significantly below industry average. Focus on audience refinement and creative optimization.",
        action: "Implement lookalike audiences and A/B test ad creatives"
      });
    }

    if (data.currentChallenges.includes("High customer acquisition cost")) {
      recommendations.push({
        priority: "medium",
        title: "CAC Reduction Strategy",
        description: "Optimize targeting to reduce customer acquisition costs",
        action: "Test narrow audiences and improve landing page conversion"
      });
    }

    if (data.businessType.includes('crypto') || data.businessType === 'nft') {
      recommendations.push({
        priority: "medium",
        title: "Crypto Market Timing",
        description: "Leverage market sentiment for optimal campaign timing",
        action: "Schedule campaigns during bullish market periods"
      });
    }

    recommendations.push({
      priority: "low",
      title: "Creative Refresh Schedule",
      description: "Prevent ad fatigue with regular creative updates",
      action: "Rotate creatives every 2-3 weeks based on CTR performance"
    });

    return recommendations;
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'medium': return 'bg-crypto-amber/20 text-crypto-amber border-crypto-amber/30';
      case 'low': return 'bg-crypto-blue/20 text-crypto-blue border-crypto-blue/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-dark">
      {/* Navigation */}
      <nav className="bg-dark-secondary border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <i className="fas fa-chart-line text-2xl text-crypto-blue"></i>
                <span className="text-xl font-bold">MarketIQ Pro</span>
              </Link>
              <div className="hidden md:flex space-x-6 ml-8">
                <Link href="/"><a className="text-gray-300 hover:text-crypto-blue transition-colors">Dashboard</a></Link>
                <a href="#analyzer" className="text-crypto-blue font-medium">Analyzer</a>
                <Link href="/campaigns"><a className="text-gray-300 hover:text-crypto-blue transition-colors">Campaigns</a></Link>
                <Link href="/crypto-insights"><a className="text-gray-300 hover:text-crypto-purple transition-colors">Crypto Insights</a></Link>
                <Link href="/templates"><a className="text-gray-300 hover:text-crypto-green transition-colors">Templates</a></Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="outline" className="border-gray-600 text-gray-300 hover:border-gray-500">
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Analysis Form */}
          <Card className="bg-dark-secondary border-gray-700 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <i className="fas fa-chart-bar text-2xl text-crypto-blue"></i>
              <h1 className="text-2xl font-bold">Marketing Analyzer</h1>
            </div>

            <div className="space-y-6">
              {/* Business Type */}
              <div>
                <Label htmlFor="businessType">Business Type</Label>
                <Select onValueChange={(value) => setFormData({ ...formData, businessType: value })}>
                  <SelectTrigger className="bg-dark border-gray-600">
                    <SelectValue placeholder="Select your business type" />
                  </SelectTrigger>
                  <SelectContent>
                    {businessTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        <div className="flex items-center space-x-2">
                          <i className={`${type.icon} text-crypto-blue`}></i>
                          <span>{type.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Monthly Spend */}
              <div>
                <Label htmlFor="monthlySpend">How much do you spend on ads per month?</Label>
                <Input
                  id="monthlySpend"
                  type="number"
                  value={formData.monthlySpend}
                  onChange={(e) => setFormData({ ...formData, monthlySpend: e.target.value })}
                  placeholder="e.g., 10000"
                  className="bg-dark border-gray-600"
                />
              </div>

              {/* Current Revenue */}
              <div>
                <Label htmlFor="currentRevenue">Your current monthly revenue</Label>
                <Input
                  id="currentRevenue"
                  type="number"
                  value={formData.currentRevenue}
                  onChange={(e) => setFormData({ ...formData, currentRevenue: e.target.value })}
                  placeholder="e.g., 50000"
                  className="bg-dark border-gray-600"
                />
              </div>

              {/* Industry */}
              <div>
                <Label htmlFor="industry">Industry</Label>
                <Select onValueChange={(value) => setFormData({ ...formData, industry: value })}>
                  <SelectTrigger className="bg-dark border-gray-600">
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {industries.map((industry) => (
                      <SelectItem key={industry} value={industry}>
                        {industry.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Target Audience */}
              <div>
                <Label htmlFor="targetAudience">Target Audience</Label>
                <Input
                  id="targetAudience"
                  value={formData.targetAudience}
                  onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                  placeholder="e.g., outdoor enthusiasts, ages 25-45"
                  className="bg-dark border-gray-600"
                />
              </div>

              {/* Current Challenges */}
              <div>
                <Label>Current Marketing Challenges</Label>
                <div className="grid grid-cols-1 gap-2 mt-2">
                  {commonChallenges.map((challenge) => (
                    <Label key={challenge} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.currentChallenges.includes(challenge)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFormData({ 
                              ...formData, 
                              currentChallenges: [...formData.currentChallenges, challenge] 
                            });
                          } else {
                            setFormData({ 
                              ...formData, 
                              currentChallenges: formData.currentChallenges.filter(c => c !== challenge) 
                            });
                          }
                        }}
                        className="rounded border-gray-600"
                      />
                      <span className="text-sm">{challenge}</span>
                    </Label>
                  ))}
                </div>
              </div>

              <Button 
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-full bg-crypto-blue hover:bg-blue-600 text-white"
              >
                {isAnalyzing ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <i className="fas fa-chart-line mr-2"></i>
                    Analyze Marketing Potential
                  </>
                )}
              </Button>
            </div>
          </Card>

          {/* Analysis Results */}
          <div className="space-y-6">
            {analysisResult ? (
              <>
                {/* Current vs Projected Metrics */}
                <Card className="bg-dark-secondary border-gray-700 p-6">
                  <h2 className="text-xl font-semibold mb-4">Marketing Potential Analysis</h2>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-dark/50 rounded-lg">
                      <p className="text-sm text-gray-400">Current ROAS</p>
                      <p className="text-2xl font-bold text-white">{analysisResult.currentMetrics.roas}x</p>
                    </div>
                    <div className="text-center p-4 bg-crypto-green/20 rounded-lg border border-crypto-green/30">
                      <p className="text-sm text-crypto-green">Projected ROAS</p>
                      <p className="text-2xl font-bold text-crypto-green">{analysisResult.projections.optimizedROAS}x</p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-crypto-purple/10 to-crypto-blue/10 p-4 rounded-lg border border-crypto-purple/30">
                    <div className="text-center">
                      <p className="text-sm text-gray-300">Projected Monthly Revenue</p>
                      <p className="text-3xl font-bold text-crypto-purple">
                        {formatCurrency(parseFloat(analysisResult.projections.projectedRevenue))}
                      </p>
                      <p className="text-sm text-crypto-green">
                        +{analysisResult.projections.revenueIncrease}% increase
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Recommendations */}
                <Card className="bg-dark-secondary border-gray-700 p-6">
                  <h3 className="text-lg font-semibold mb-4">AI-Generated Recommendations</h3>
                  <div className="space-y-4">
                    {analysisResult.recommendations.map((rec: any, index: number) => (
                      <Card key={index} className={`p-4 border ${getPriorityColor(rec.priority)}`}>
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium">{rec.title}</h4>
                          <Badge className={getPriorityColor(rec.priority)}>
                            {rec.priority.toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-300 mb-2">{rec.description}</p>
                        <div className="flex items-center space-x-2 text-xs">
                          <i className="fas fa-lightbulb text-crypto-amber"></i>
                          <span className="text-crypto-amber">{rec.action}</span>
                        </div>
                      </Card>
                    ))}
                  </div>
                </Card>

                {/* Industry Benchmarks */}
                <Card className="bg-dark-secondary border-gray-700 p-6">
                  <h3 className="text-lg font-semibold mb-4">Industry Benchmarks</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-dark/50 rounded-lg">
                      <p className="text-sm text-gray-400">Avg ROAS</p>
                      <p className="text-lg font-semibold text-crypto-blue">
                        {analysisResult.industryBenchmarks.avgROAS}x
                      </p>
                    </div>
                    <div className="text-center p-3 bg-dark/50 rounded-lg">
                      <p className="text-sm text-gray-400">Avg CAC</p>
                      <p className="text-lg font-semibold text-crypto-purple">
                        ${analysisResult.industryBenchmarks.avgCAC}
                      </p>
                    </div>
                    <div className="text-center p-3 bg-dark/50 rounded-lg">
                      <p className="text-sm text-gray-400">Avg CVR</p>
                      <p className="text-lg font-semibold text-crypto-green">
                        {analysisResult.industryBenchmarks.avgCVR}%
                      </p>
                    </div>
                  </div>
                </Card>
              </>
            ) : (
              <Card className="bg-dark-secondary border-gray-700 p-8 text-center">
                <i className="fas fa-chart-bar text-4xl text-gray-600 mb-4"></i>
                <h3 className="text-lg font-semibold text-gray-400 mb-2">
                  Ready to Analyze Your Marketing Potential
                </h3>
                <p className="text-sm text-gray-500">
                  Fill out the form to get personalized insights and optimization recommendations
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}