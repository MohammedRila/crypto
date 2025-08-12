import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export default function CryptoInsights() {
  const { data: cryptoMetrics, isLoading } = useQuery({
    queryKey: ["/api/crypto/metrics"],
    queryFn: () => api.crypto.getMetrics(),
  });

  const { data: cryptoMarketing } = useQuery({
    queryKey: ["/api/crypto/marketing/defi"],
    queryFn: () => api.crypto.getMarketingMetrics("defi"),
  });

  if (isLoading) {
    return (
      <Card className="crypto-gradient-bg border-crypto-purple/30 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-700 rounded mb-4"></div>
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </Card>
    );
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "bullish": return "crypto-green";
      case "bearish": return "red-400";
      default: return "crypto-amber";
    }
  };

  return (
    <Card className="crypto-gradient-bg border-crypto-purple/30 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <i className="fab fa-bitcoin text-crypto-amber text-2xl"></i>
          <h2 className="text-xl font-semibold">Crypto Marketing Insights</h2>
          <Badge className="bg-crypto-purple/20 text-crypto-purple">BETA</Badge>
        </div>
        <Button 
          variant="outline" 
          size="sm"
          className="border-crypto-purple text-crypto-purple hover:bg-crypto-purple hover:text-white"
        >
          <i className="fas fa-sync-alt mr-2"></i>
          Refresh Data
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-dark/50 p-4 border-crypto-purple/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">DeFi Project CAC</span>
            <i className="fab fa-ethereum text-crypto-blue"></i>
          </div>
          <p className="text-xl font-bold text-white">
            ${cryptoMarketing?.avgCAC || 89}
          </p>
          <p className="text-xs text-crypto-green">-12% vs last month</p>
        </Card>

        <Card className="bg-dark/50 p-4 border-crypto-blue/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">NFT Launch CVR</span>
            <i className="fas fa-image text-crypto-purple"></i>
          </div>
          <p className="text-xl font-bold text-white">
            {cryptoMarketing?.avgCVR || 4.2}%
          </p>
          <p className="text-xs text-crypto-blue">Above avg: 3.1%</p>
        </Card>

        <Card className="bg-dark/50 p-4 border-crypto-green/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Token ROAS</span>
            <i className="fas fa-coins text-crypto-amber"></i>
          </div>
          <p className="text-xl font-bold text-white">
            {cryptoMarketing?.avgROAS || 5.8}x
          </p>
          <p className="text-xs text-crypto-green">High performer</p>
        </Card>
      </div>

      <Card className="bg-dark/30 p-4">
        <h4 className="text-sm font-medium text-gray-300 mb-3">Current Market Sentiment</h4>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 bg-${getSentimentColor(cryptoMetrics?.marketSentiment)} rounded-full animate-pulse`}></div>
            <span className={`text-sm text-${getSentimentColor(cryptoMetrics?.marketSentiment)}`}>
              {cryptoMetrics?.marketSentiment === "bullish" ? "Bullish on DeFi" : "Market consolidating"}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-crypto-amber rounded-full"></div>
            <span className="text-sm text-crypto-amber">NFT market stabilizing</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-crypto-blue rounded-full"></div>
            <span className="text-sm text-crypto-blue">Gaming tokens trending</span>
          </div>
        </div>
      </Card>
    </Card>
  );
}
