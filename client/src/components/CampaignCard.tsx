import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Campaign } from "@shared/schema";

interface CampaignCardProps {
  campaign: Campaign;
  isFeatured?: boolean;
}

export default function CampaignCard({ campaign, isFeatured = false }: CampaignCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "running": return "bg-crypto-green/20 text-crypto-green";
      case "paused": return "bg-crypto-amber/20 text-crypto-amber";
      case "completed": return "bg-gray-600/20 text-gray-400";
      default: return "bg-crypto-blue/20 text-crypto-blue";
    }
  };

  const formatCurrency = (value: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(parseFloat(value));
  };

  if (isFeatured) {
    return (
      <Card className="bg-dark-secondary border-gray-700 overflow-hidden">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Top Performing Campaign</h2>
            <Badge className={getStatusColor(campaign.status)}>
              {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
            </Badge>
          </div>
          
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <img 
                src={campaign.imageUrl || "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"} 
                alt={campaign.name} 
                className="w-24 h-24 rounded-lg object-cover"
              />
            </div>
            
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-2">{campaign.name}</h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="text-center p-3 bg-dark/50 rounded-lg">
                  <p className="text-sm text-gray-400">ROAS</p>
                  <p className="text-lg font-semibold text-crypto-green">{campaign.roas}x</p>
                </div>
                <div className="text-center p-3 bg-dark/50 rounded-lg">
                  <p className="text-sm text-gray-400">Spend</p>
                  <p className="text-lg font-semibold text-crypto-blue">{formatCurrency(campaign.spend)}</p>
                </div>
                <div className="text-center p-3 bg-dark/50 rounded-lg">
                  <p className="text-sm text-gray-400">Revenue</p>
                  <p className="text-lg font-semibold text-crypto-purple">{formatCurrency(campaign.revenue)}</p>
                </div>
                <div className="text-center p-3 bg-dark/50 rounded-lg">
                  <p className="text-sm text-gray-400">CPA</p>
                  <p className="text-lg font-semibold text-crypto-amber">{formatCurrency(campaign.cpa)}</p>
                </div>
              </div>

              <div className="flex space-x-6 mb-4">
                <div className="text-sm">
                  <span className="text-gray-400">CTR:</span>
                  <span className="text-white font-medium ml-1">{campaign.ctr}%</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-400">CVR:</span>
                  <span className="text-white font-medium ml-1">{campaign.cvr}%</span>
                </div>
              </div>

              {campaign.adCopy && (
                <div className="crypto-gradient-bg p-4 rounded-lg border border-gray-600">
                  <h4 className="text-sm font-medium text-gray-300 mb-2">Ad Copy Snapshot</h4>
                  <p className="text-white font-medium">{campaign.adCopy}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    );
  }

  // Regular campaign card for grid view
  return (
    <Card className="border border-gray-600 p-4 hover:border-crypto-blue transition-colors cursor-pointer">
      <div className="flex items-center space-x-3 mb-3">
        <img 
          src={campaign.imageUrl || "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60"} 
          alt={campaign.name} 
          className="w-12 h-12 rounded object-cover"
        />
        <div>
          <h3 className="font-medium text-white">{campaign.name}</h3>
          <p className="text-sm text-gray-400">
            {Math.floor((Date.now() - new Date(campaign.createdAt).getTime()) / (1000 * 60 * 60 * 24))} days • {campaign.platform}
          </p>
        </div>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-400">
          ROAS: <span className="text-crypto-green">{campaign.roas}x</span>
        </span>
        <span className="text-gray-400">
          Spend: <span className="text-white">{formatCurrency(campaign.spend)}</span>
        </span>
      </div>
    </Card>
  );
}
