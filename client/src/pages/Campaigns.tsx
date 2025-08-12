import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import CampaignCard from "@/components/CampaignCard";
import OnboardingModal from "@/components/OnboardingModal";
import { api } from "@/lib/api";
import { Campaign } from "@shared/schema";

export default function Campaigns() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("created");

  const userId = "user-1";

  const { data: campaigns, isLoading } = useQuery({
    queryKey: ["/api/campaigns", userId],
    queryFn: () => api.campaigns.getByUser(userId),
  });

  const { data: analytics } = useQuery({
    queryKey: ["/api/analytics", userId],
    queryFn: () => api.analytics.get(userId),
  });

  // Filter and sort campaigns
  const filteredCampaigns = campaigns?.filter((campaign: Campaign) => {
    const matchesStatus = filterStatus === "all" || campaign.status === filterStatus;
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.businessType.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  }) || [];

  const sortedCampaigns = [...filteredCampaigns].sort((a: Campaign, b: Campaign) => {
    switch (sortBy) {
      case "roas":
        return parseFloat(b.roas) - parseFloat(a.roas);
      case "spend":
        return parseFloat(b.spend) - parseFloat(a.spend);
      case "revenue":
        return parseFloat(b.revenue) - parseFloat(a.revenue);
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  const formatCurrency = (value: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(parseFloat(value));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "running": return "bg-crypto-green/20 text-crypto-green";
      case "paused": return "bg-crypto-amber/20 text-crypto-amber";
      case "completed": return "bg-gray-600/20 text-gray-400";
      default: return "bg-crypto-blue/20 text-crypto-blue";
    }
  };

  const getBusinessTypeIcon = (type: string) => {
    switch (type) {
      case "crypto-project": return "fab fa-bitcoin";
      case "nft": return "fas fa-image";
      case "defi": return "fas fa-coins";
      default: return "fas fa-shopping-cart";
    }
  };

  const campaignsByStatus = {
    running: campaigns?.filter((c: Campaign) => c.status === "running").length || 0,
    paused: campaigns?.filter((c: Campaign) => c.status === "paused").length || 0,
    draft: campaigns?.filter((c: Campaign) => c.status === "draft").length || 0,
    completed: campaigns?.filter((c: Campaign) => c.status === "completed").length || 0,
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
                <Link href="/analyzer"><a className="text-gray-300 hover:text-crypto-blue transition-colors">Analyzer</a></Link>
                <a href="#campaigns" className="text-crypto-blue font-medium">Campaigns</a>
                <Link href="/crypto-insights"><a className="text-gray-300 hover:text-crypto-purple transition-colors">Crypto Insights</a></Link>
                <Link href="/templates"><a className="text-gray-300 hover:text-crypto-green transition-colors">Templates</a></Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                onClick={() => setShowOnboarding(true)}
                className="bg-crypto-blue hover:bg-blue-600 text-white"
              >
                <i className="fas fa-plus mr-2"></i>New Campaign
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Campaign Management</h1>
            <p className="text-gray-400 mt-1">Monitor and optimize your marketing campaigns</p>
          </div>
        </div>

        {/* Campaign Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-dark-secondary border-gray-700 p-6">
            <div className="flex items-center space-x-3">
              <div className="bg-crypto-green/20 p-3 rounded-lg">
                <i className="fas fa-play text-crypto-green"></i>
              </div>
              <div>
                <p className="text-sm text-gray-400">Running</p>
                <p className="text-2xl font-bold">{campaignsByStatus.running}</p>
              </div>
            </div>
          </Card>

          <Card className="bg-dark-secondary border-gray-700 p-6">
            <div className="flex items-center space-x-3">
              <div className="bg-crypto-amber/20 p-3 rounded-lg">
                <i className="fas fa-pause text-crypto-amber"></i>
              </div>
              <div>
                <p className="text-sm text-gray-400">Paused</p>
                <p className="text-2xl font-bold">{campaignsByStatus.paused}</p>
              </div>
            </div>
          </Card>

          <Card className="bg-dark-secondary border-gray-700 p-6">
            <div className="flex items-center space-x-3">
              <div className="bg-crypto-blue/20 p-3 rounded-lg">
                <i className="fas fa-edit text-crypto-blue"></i>
              </div>
              <div>
                <p className="text-sm text-gray-400">Draft</p>
                <p className="text-2xl font-bold">{campaignsByStatus.draft}</p>
              </div>
            </div>
          </Card>

          <Card className="bg-dark-secondary border-gray-700 p-6">
            <div className="flex items-center space-x-3">
              <div className="bg-gray-600/20 p-3 rounded-lg">
                <i className="fas fa-check text-gray-400"></i>
              </div>
              <div>
                <p className="text-sm text-gray-400">Completed</p>
                <p className="text-2xl font-bold">{campaignsByStatus.completed}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters and Controls */}
        <Card className="bg-dark-secondary border-gray-700 p-6 mb-8">
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
            <div className="flex-1">
              <Input
                placeholder="Search campaigns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-dark border-gray-600"
              />
            </div>
            
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[180px] bg-dark border-gray-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="running">Running</SelectItem>
                <SelectItem value="paused">Paused</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px] bg-dark border-gray-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="created">Recently Created</SelectItem>
                <SelectItem value="roas">Highest ROAS</SelectItem>
                <SelectItem value="spend">Highest Spend</SelectItem>
                <SelectItem value="revenue">Highest Revenue</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Campaigns List */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="bg-dark-secondary border-gray-700 p-6">
                <div className="animate-pulse">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-gray-700 rounded"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-700 rounded mb-2"></div>
                      <div className="h-3 bg-gray-700 rounded w-2/3"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-700 rounded"></div>
                    <div className="h-3 bg-gray-700 rounded w-3/4"></div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : sortedCampaigns.length > 0 ? (
          <div className="space-y-6">
            {/* Featured Campaign */}
            {sortedCampaigns[0] && (
              <CampaignCard campaign={sortedCampaigns[0]} isFeatured={true} />
            )}

            {/* Campaign Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedCampaigns.slice(1).map((campaign) => (
                <Card key={campaign.id} className="bg-dark-secondary border-gray-700 p-6 hover:border-crypto-blue/50 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="bg-crypto-blue/20 p-2 rounded-lg">
                        <i className={`${getBusinessTypeIcon(campaign.businessType)} text-crypto-blue`}></i>
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">{campaign.name}</h3>
                        <p className="text-sm text-gray-400 capitalize">{campaign.businessType.replace('-', ' ')}</p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(campaign.status)}>
                      {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                    </Badge>
                  </div>

                  {campaign.imageUrl && (
                    <div className="mb-4">
                      <img 
                        src={campaign.imageUrl} 
                        alt={campaign.name}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center p-3 bg-dark/50 rounded-lg">
                      <p className="text-xs text-gray-400">ROAS</p>
                      <p className="text-lg font-semibold text-crypto-green">{campaign.roas}x</p>
                    </div>
                    <div className="text-center p-3 bg-dark/50 rounded-lg">
                      <p className="text-xs text-gray-400">Revenue</p>
                      <p className="text-lg font-semibold text-crypto-purple">{formatCurrency(campaign.revenue)}</p>
                    </div>
                  </div>

                  <div className="flex justify-between text-sm mb-4">
                    <span className="text-gray-400">
                      Spend: <span className="text-white">{formatCurrency(campaign.spend)}</span>
                    </span>
                    <span className="text-gray-400">
                      Platform: <span className="text-white capitalize">{campaign.platform}</span>
                    </span>
                  </div>

                  {campaign.adCopy && (
                    <div className="bg-dark/30 p-3 rounded-lg mb-4">
                      <p className="text-xs text-gray-400 mb-1">Ad Copy</p>
                      <p className="text-sm text-gray-300 line-clamp-2">{campaign.adCopy}</p>
                    </div>
                  )}

                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="flex-1 border-gray-600 text-gray-300 hover:border-crypto-blue hover:text-crypto-blue">
                      <i className="fas fa-chart-line mr-2"></i>
                      View Analytics
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 border-gray-600 text-gray-300 hover:border-crypto-green hover:text-crypto-green">
                      <i className="fas fa-edit mr-2"></i>
                      Edit
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          <Card className="bg-dark-secondary border-gray-700 p-12 text-center">
            <i className="fas fa-rocket text-6xl text-gray-600 mb-6"></i>
            <h3 className="text-xl font-semibold mb-4">No campaigns found</h3>
            <p className="text-gray-400 mb-6">
              {searchTerm || filterStatus !== "all" 
                ? "Try adjusting your filters or search terms"
                : "Create your first campaign to start analyzing your marketing performance"
              }
            </p>
            <Button 
              onClick={() => setShowOnboarding(true)}
              className="bg-crypto-blue hover:bg-blue-600 text-white"
            >
              <i className="fas fa-plus mr-2"></i>Create Your First Campaign
            </Button>
          </Card>
        )}
      </div>

      <OnboardingModal 
        open={showOnboarding} 
        onOpenChange={setShowOnboarding} 
      />
    </div>
  );
}