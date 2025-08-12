import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import MetricCard from "@/components/MetricCard";
import CampaignCard from "@/components/CampaignCard";
import CryptoInsights from "@/components/CryptoInsights";
import OnboardingModal from "@/components/OnboardingModal";
import { api } from "@/lib/api";

export default function Dashboard() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const userId = "user-1"; // In a real app, this would come from auth

  const { data: analytics, isLoading: analyticsLoading } = useQuery({
    queryKey: ["/api/analytics", userId],
    queryFn: () => api.analytics.get(userId),
  });

  const { data: campaigns, isLoading: campaignsLoading } = useQuery({
    queryKey: ["/api/campaigns", userId],
    queryFn: () => api.campaigns.getByUser(userId),
  });

  const { data: insights } = useQuery({
    queryKey: ["/api/insights/ecommerce"],
    queryFn: () => api.insights.getMarket("ecommerce"),
  });

  const { data: recommendations } = useQuery({
    queryKey: ["/api/recommendations", userId],
    queryFn: () => api.recommendations.get(userId),
  });

  const featuredCampaign = campaigns?.[0];
  const recentCampaigns = campaigns?.slice(1, 3) || [];

  const formatCurrency = (value: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(parseFloat(value));
  };

  return (
    <div className="min-h-screen bg-dark">
      {/* Navigation */}
      <nav className="bg-dark-secondary border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <i className="fas fa-chart-line text-2xl text-crypto-blue"></i>
                <span className="text-xl font-bold">MarketIQ Pro</span>
              </div>
              <div className="hidden md:flex space-x-6 ml-8">
                <Link href="/" className="text-crypto-blue font-medium">Dashboard</Link>
                <Link href="/analyzer" className="text-gray-300 hover:text-crypto-blue transition-colors">Analyzer</Link>
                <Link href="/campaigns" className="text-gray-300 hover:text-crypto-blue transition-colors">Campaigns</Link>
                <Link href="/crypto-insights" className="text-gray-300 hover:text-crypto-purple transition-colors">Crypto Insights</Link>
                <Link href="/templates" className="text-gray-300 hover:text-crypto-green transition-colors">Templates</Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                onClick={() => setShowOnboarding(true)}
                className="bg-crypto-blue hover:bg-blue-600 text-white"
              >
                <i className="fas fa-plus mr-2"></i>New Campaign
              </Button>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40" 
                  alt="User avatar" 
                  className="w-8 h-8 rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            label="Average Ad Spend"
            value={analyticsLoading ? "Loading..." : formatCurrency(analytics?.totalSpend || "0")}
            change="0.6% vs last week"
            trend="down"
            icon="fas fa-dollar-sign"
            iconColor="bg-crypto-blue/20"
          />
          <MetricCard
            label="Average ROAS"
            value={analyticsLoading ? "Loading..." : `${analytics?.avgRoas || "0"}x`}
            change="Improving trend"
            trend="up"
            icon="fas fa-chart-line"
            iconColor="bg-crypto-green/20"
          />
          <MetricCard
            label="Total Revenue"
            value={analyticsLoading ? "Loading..." : formatCurrency(analytics?.totalRevenue || "0")}
            change="Based on last 8 weeks"
            trend="neutral"
            icon="fas fa-coins"
            iconColor="bg-crypto-purple/20"
          />
          <MetricCard
            label="Active Campaigns"
            value={analyticsLoading ? "Loading..." : `${analytics?.activeCampaigns || 0}`}
            change="12 running now"
            trend="up"
            icon="fas fa-rocket"
            iconColor="bg-crypto-amber/20"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Campaign Performance Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Featured Campaign */}
            {featuredCampaign && (
              <CampaignCard campaign={featuredCampaign} isFeatured={true} />
            )}

            {/* Recent Campaigns Grid */}
            <Card className="bg-dark-secondary border-gray-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Recent Campaign Performance</h2>
                <Select defaultValue="7days">
                  <SelectTrigger className="w-[180px] bg-dark border-gray-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7days">Last 7 days</SelectItem>
                    <SelectItem value="30days">Last 30 days</SelectItem>
                    <SelectItem value="90days">Last 90 days</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recentCampaigns.map((campaign) => (
                  <CampaignCard key={campaign.id} campaign={campaign} />
                ))}
              </div>
            </Card>

            {/* Crypto Trading Analytics Section */}
            <CryptoInsights />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="bg-dark-secondary border-gray-700 p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button 
                  onClick={() => setShowOnboarding(true)}
                  className="w-full bg-crypto-blue hover:bg-blue-600 text-white p-3 text-left justify-start"
                >
                  <i className="fas fa-plus mr-3"></i>Create New Campaign
                </Button>
                <Link href="/templates">
                  <Button 
                    variant="outline"
                    className="w-full border-gray-600 hover:border-crypto-green text-gray-300 hover:text-crypto-green p-3 text-left justify-start"
                  >
                    <i className="fas fa-magic mr-3"></i>Generate Ad Creatives
                  </Button>
                </Link>
                <Link href="/crypto-insights">
                  <Button 
                    variant="outline"
                    className="w-full border-gray-600 hover:border-crypto-purple text-gray-300 hover:text-crypto-purple p-3 text-left justify-start"
                  >
                    <i className="fab fa-bitcoin mr-3"></i>Crypto Market Analysis
                  </Button>
                </Link>
                <Link href="/analyzer">
                  <Button 
                    variant="outline"
                    className="w-full border-gray-600 hover:border-crypto-amber text-gray-300 hover:text-crypto-amber p-3 text-left justify-start"
                  >
                    <i className="fas fa-download mr-3"></i>Export Analytics Report
                  </Button>
                </Link>
              </div>
            </Card>

            {/* Market Insights */}
            <Card className="bg-dark-secondary border-gray-700 p-6">
              <h3 className="text-lg font-semibold mb-4">Market Insights</h3>
              <div className="space-y-4">
                {insights?.map((insight: any, index: number) => (
                  <div key={index} className={`flex items-center justify-between p-3 bg-${insight.color}/10 rounded-lg border border-${insight.color}/30`}>
                    <div className="flex items-center space-x-3">
                      <i className={`fas fa-fire text-${insight.color}`}></i>
                      <span className="text-sm font-medium">{insight.trend}</span>
                    </div>
                    <span className={`text-xs text-${insight.color}`}>{insight.growth}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* AI Recommendations */}
            <Card className="bg-gradient-to-br from-crypto-amber/10 to-crypto-green/10 border-crypto-amber/30 p-6">
              <div className="flex items-center space-x-2 mb-4">
                <i className="fas fa-robot text-crypto-amber"></i>
                <h3 className="text-lg font-semibold">AI Recommendations</h3>
              </div>
              
              <div className="space-y-3">
                {recommendations?.map((rec: any, index: number) => (
                  <Card key={index} className="bg-dark/50 p-3">
                    <p className="text-sm text-gray-300 mb-1">{rec.type}</p>
                    <p className="text-xs text-gray-400">{rec.description}</p>
                  </Card>
                ))}
              </div>

              <Button className="w-full mt-4 bg-crypto-amber hover:bg-amber-600 text-dark font-medium">
                View All Recommendations
              </Button>
            </Card>
          </div>
        </div>
      </div>

      <OnboardingModal 
        open={showOnboarding} 
        onOpenChange={setShowOnboarding} 
      />
    </div>
  );
}
