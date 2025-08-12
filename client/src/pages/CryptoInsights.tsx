import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CryptoInsights from "@/components/CryptoInsights";
import { api } from "@/lib/api";

export default function CryptoInsightsPage() {
  const { data: cryptoMetrics, isLoading: metricsLoading } = useQuery({
    queryKey: ["/api/crypto/metrics"],
    queryFn: () => api.crypto.getMetrics(),
  });

  const { data: defiMetrics } = useQuery({
    queryKey: ["/api/crypto/marketing/defi"],
    queryFn: () => api.crypto.getMarketingMetrics("defi"),
  });

  const { data: nftMetrics } = useQuery({
    queryKey: ["/api/crypto/marketing/nft"],
    queryFn: () => api.crypto.getMarketingMetrics("nft"),
  });

  const { data: cryptoProjectMetrics } = useQuery({
    queryKey: ["/api/crypto/marketing/crypto-project"],
    queryFn: () => api.crypto.getMarketingMetrics("crypto-project"),
  });

  const formatCurrency = (value: number) => {
    if (value >= 1e9) {
      return `$${(value / 1e9).toFixed(1)}B`;
    } else if (value >= 1e6) {
      return `$${(value / 1e6).toFixed(1)}M`;
    } else if (value >= 1e3) {
      return `$${(value / 1e3).toFixed(1)}K`;
    }
    return `$${value.toFixed(2)}`;
  };

  const formatPercentage = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "bullish": return "crypto-green";
      case "bearish": return "red-400";
      default: return "crypto-amber";
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case "bullish": return "fas fa-arrow-trend-up";
      case "bearish": return "fas fa-arrow-trend-down";
      default: return "fas fa-minus";
    }
  };

  const marketTrends = [
    { name: "DeFi TVL Growth", value: "+15.2%", period: "30 days", color: "crypto-green" },
    { name: "NFT Floor Prices", value: "+8.7%", period: "7 days", color: "crypto-purple" },
    { name: "Layer 2 Adoption", value: "+23.1%", period: "30 days", color: "crypto-blue" },
    { name: "Gaming Token Volume", value: "+12.4%", period: "24h", color: "crypto-amber" },
  ];

  const trendingProjects = [
    { name: "Arbitrum", category: "Layer 2", change: "+18.3%", icon: "fas fa-layer-group" },
    { name: "Uniswap V4", category: "DeFi", change: "+25.7%", icon: "fas fa-exchange-alt" },
    { name: "Pudgy Penguins", category: "NFT", change: "+42.1%", icon: "fas fa-image" },
    { name: "Axie Infinity", category: "Gaming", change: "+15.9%", icon: "fas fa-gamepad" },
  ];

  const upcomingEvents = [
    { date: "Aug 15", event: "Ethereum Upgrade", impact: "High", type: "Technical" },
    { date: "Aug 20", event: "Bitcoin Conference", impact: "Medium", type: "Industry" },
    { date: "Aug 25", event: "DeFi Summit", impact: "High", type: "DeFi" },
    { date: "Sep 1", event: "NFT.NYC", impact: "Medium", type: "NFT" },
  ];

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
                <Link href="/campaigns"><a className="text-gray-300 hover:text-crypto-blue transition-colors">Campaigns</a></Link>
                <a href="#crypto-insights" className="text-crypto-purple font-medium">Crypto Insights</a>
                <Link href="/templates"><a className="text-gray-300 hover:text-crypto-green transition-colors">Templates</a></Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" className="border-crypto-purple text-crypto-purple hover:bg-crypto-purple hover:text-white">
                <i className="fas fa-download mr-2"></i>Export Report
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <i className="fab fa-bitcoin text-3xl text-crypto-amber"></i>
              <h1 className="text-3xl font-bold">Crypto Market Insights</h1>
              <Badge className="bg-crypto-purple/20 text-crypto-purple">REAL-TIME</Badge>
            </div>
            <p className="text-gray-400">Live cryptocurrency market data and Web3 marketing analytics</p>
          </div>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-dark-secondary border-gray-700">
            <TabsTrigger value="overview" className="data-[state=active]:bg-crypto-blue">Market Overview</TabsTrigger>
            <TabsTrigger value="marketing" className="data-[state=active]:bg-crypto-purple">Marketing Metrics</TabsTrigger>
            <TabsTrigger value="trends" className="data-[state=active]:bg-crypto-green">Trending Projects</TabsTrigger>
            <TabsTrigger value="events" className="data-[state=active]:bg-crypto-amber">Upcoming Events</TabsTrigger>
          </TabsList>

          {/* Market Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Live Price Data */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-dark-secondary border-gray-700 p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <i className="fab fa-bitcoin text-crypto-amber text-xl"></i>
                    <span className="font-medium">Bitcoin</span>
                  </div>
                  <Badge className={`text-${cryptoMetrics?.btcChange24h >= 0 ? 'crypto-green' : 'red-400'}`}>
                    {formatPercentage(cryptoMetrics?.btcChange24h || 0)}
                  </Badge>
                </div>
                <p className="text-2xl font-bold">
                  {metricsLoading ? "Loading..." : formatCurrency(cryptoMetrics?.btcPrice || 0)}
                </p>
                <p className="text-sm text-gray-400">24h Volume: $23.4B</p>
              </Card>

              <Card className="bg-dark-secondary border-gray-700 p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <i className="fab fa-ethereum text-crypto-blue text-xl"></i>
                    <span className="font-medium">Ethereum</span>
                  </div>
                  <Badge className={`text-${cryptoMetrics?.ethChange24h >= 0 ? 'crypto-green' : 'red-400'}`}>
                    {formatPercentage(cryptoMetrics?.ethChange24h || 0)}
                  </Badge>
                </div>
                <p className="text-2xl font-bold">
                  {metricsLoading ? "Loading..." : formatCurrency(cryptoMetrics?.ethPrice || 0)}
                </p>
                <p className="text-sm text-gray-400">24h Volume: $12.8B</p>
              </Card>

              <Card className="bg-dark-secondary border-gray-700 p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-chart-pie text-crypto-purple text-xl"></i>
                    <span className="font-medium">Total Market Cap</span>
                  </div>
                  <Badge className="text-crypto-green">+2.1%</Badge>
                </div>
                <p className="text-2xl font-bold">$2.43T</p>
                <p className="text-sm text-gray-400">BTC Dominance: 54.2%</p>
              </Card>

              <Card className="bg-dark-secondary border-gray-700 p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-fire text-crypto-green text-xl"></i>
                    <span className="font-medium">Fear & Greed</span>
                  </div>
                  <Badge className="text-crypto-green">Greed</Badge>
                </div>
                <p className="text-2xl font-bold">74</p>
                <p className="text-sm text-gray-400">Extreme Greed Zone</p>
              </Card>
            </div>

            {/* Market Sentiment */}
            <Card className="bg-dark-secondary border-gray-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Market Sentiment Analysis</h2>
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 bg-${getSentimentColor(cryptoMetrics?.marketSentiment)} rounded-full animate-pulse`}></div>
                  <span className={`text-${getSentimentColor(cryptoMetrics?.marketSentiment)} font-medium capitalize`}>
                    {cryptoMetrics?.marketSentiment || "Neutral"}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {marketTrends.map((trend, index) => (
                  <Card key={index} className={`bg-dark/50 p-4 border border-${trend.color}/30`}>
                    <div className="text-center">
                      <p className="text-sm text-gray-400 mb-1">{trend.name}</p>
                      <p className={`text-xl font-bold text-${trend.color}`}>{trend.value}</p>
                      <p className="text-xs text-gray-500">{trend.period}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>

            {/* DeFi Metrics */}
            <Card className="bg-dark-secondary border-gray-700 p-6">
              <h2 className="text-xl font-semibold mb-6">DeFi Ecosystem</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-crypto-purple/10 rounded-lg border border-crypto-purple/30">
                  <i className="fas fa-coins text-crypto-purple text-2xl mb-2"></i>
                  <p className="text-sm text-gray-400">Total Value Locked</p>
                  <p className="text-2xl font-bold text-crypto-purple">$50.2B</p>
                  <p className="text-xs text-crypto-green">+3.2% this week</p>
                </div>
                <div className="text-center p-4 bg-crypto-green/10 rounded-lg border border-crypto-green/30">
                  <i className="fas fa-exchange-alt text-crypto-green text-2xl mb-2"></i>
                  <p className="text-sm text-gray-400">24h DEX Volume</p>
                  <p className="text-2xl font-bold text-crypto-green">$1.8B</p>
                  <p className="text-xs text-crypto-blue">Uniswap leads</p>
                </div>
                <div className="text-center p-4 bg-crypto-blue/10 rounded-lg border border-crypto-blue/30">
                  <i className="fas fa-percent text-crypto-blue text-2xl mb-2"></i>
                  <p className="text-sm text-gray-400">Avg Yield APY</p>
                  <p className="text-2xl font-bold text-crypto-blue">8.4%</p>
                  <p className="text-xs text-crypto-amber">Stable pools</p>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Marketing Metrics Tab */}
          <TabsContent value="marketing" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* DeFi Marketing */}
              <Card className="bg-dark-secondary border-crypto-purple/30 p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <i className="fas fa-coins text-crypto-purple text-xl"></i>
                  <h3 className="text-lg font-semibold">DeFi Projects</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Avg CAC</span>
                    <span className="font-bold text-crypto-purple">${defiMetrics?.avgCAC}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Avg CVR</span>
                    <span className="font-bold text-crypto-green">{defiMetrics?.avgCVR}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Avg ROAS</span>
                    <span className="font-bold text-crypto-blue">{defiMetrics?.avgROAS}x</span>
                  </div>
                  <div className="pt-3 border-t border-gray-700">
                    <p className="text-xs text-gray-500 mb-2">Trending Keywords:</p>
                    <div className="flex flex-wrap gap-1">
                      {defiMetrics?.trendingKeywords?.map((keyword: string, i: number) => (
                        <Badge key={i} variant="outline" className="text-xs border-crypto-purple/30 text-crypto-purple">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              {/* NFT Marketing */}
              <Card className="bg-dark-secondary border-crypto-green/30 p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <i className="fas fa-image text-crypto-green text-xl"></i>
                  <h3 className="text-lg font-semibold">NFT Collections</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Avg CAC</span>
                    <span className="font-bold text-crypto-purple">${nftMetrics?.avgCAC}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Avg CVR</span>
                    <span className="font-bold text-crypto-green">{nftMetrics?.avgCVR}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Avg ROAS</span>
                    <span className="font-bold text-crypto-blue">{nftMetrics?.avgROAS}x</span>
                  </div>
                  <div className="pt-3 border-t border-gray-700">
                    <p className="text-xs text-gray-500 mb-2">Trending Keywords:</p>
                    <div className="flex flex-wrap gap-1">
                      {nftMetrics?.trendingKeywords?.map((keyword: string, i: number) => (
                        <Badge key={i} variant="outline" className="text-xs border-crypto-green/30 text-crypto-green">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              {/* Crypto Project Marketing */}
              <Card className="bg-dark-secondary border-crypto-amber/30 p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <i className="fab fa-bitcoin text-crypto-amber text-xl"></i>
                  <h3 className="text-lg font-semibold">Token Launches</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Avg CAC</span>
                    <span className="font-bold text-crypto-purple">${cryptoProjectMetrics?.avgCAC}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Avg CVR</span>
                    <span className="font-bold text-crypto-green">{cryptoProjectMetrics?.avgCVR}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Avg ROAS</span>
                    <span className="font-bold text-crypto-blue">{cryptoProjectMetrics?.avgROAS}x</span>
                  </div>
                  <div className="pt-3 border-t border-gray-700">
                    <p className="text-xs text-gray-500 mb-2">Trending Keywords:</p>
                    <div className="flex flex-wrap gap-1">
                      {cryptoProjectMetrics?.trendingKeywords?.map((keyword: string, i: number) => (
                        <Badge key={i} variant="outline" className="text-xs border-crypto-amber/30 text-crypto-amber">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Trending Projects Tab */}
          <TabsContent value="trends" className="space-y-6">
            <Card className="bg-dark-secondary border-gray-700 p-6">
              <h2 className="text-xl font-semibold mb-6">Trending Projects & Tokens</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trendingProjects.map((project, index) => (
                  <Card key={index} className="bg-dark/50 p-4 border border-gray-700 hover:border-crypto-blue/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="bg-crypto-blue/20 p-2 rounded-lg">
                          <i className={`${project.icon} text-crypto-blue`}></i>
                        </div>
                        <div>
                          <h4 className="font-medium">{project.name}</h4>
                          <p className="text-sm text-gray-400">{project.category}</p>
                        </div>
                      </div>
                      <Badge className="bg-crypto-green/20 text-crypto-green">
                        {project.change}
                      </Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Upcoming Events Tab */}
          <TabsContent value="events" className="space-y-6">
            <Card className="bg-dark-secondary border-gray-700 p-6">
              <h2 className="text-xl font-semibold mb-6">Upcoming Crypto Events</h2>
              <div className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <Card key={index} className="bg-dark/50 p-4 border border-gray-700">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <p className="text-sm font-medium text-crypto-blue">{event.date}</p>
                          <p className="text-xs text-gray-400">2025</p>
                        </div>
                        <div>
                          <h4 className="font-medium">{event.event}</h4>
                          <p className="text-sm text-gray-400">{event.type}</p>
                        </div>
                      </div>
                      <Badge className={`${event.impact === 'High' ? 'bg-crypto-green/20 text-crypto-green' : 'bg-crypto-amber/20 text-crypto-amber'}`}>
                        {event.impact} Impact
                      </Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}