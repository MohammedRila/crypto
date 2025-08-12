import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Campaign } from "@shared/schema";

interface CampaignCardProps {
  campaign: Campaign;
  isFeatured?: boolean;
}

export default function CampaignCard({ campaign, isFeatured = false }: CampaignCardProps) {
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

  if (isFeatured) {
    return (
      <Card className="bg-gradient-to-r from-crypto-blue/10 to-crypto-purple/10 border-crypto-blue/50 p-8 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="bg-crypto-blue/20 p-3 rounded-lg">
              <i className={`${getBusinessTypeIcon(campaign.businessType)} text-crypto-blue text-xl`}></i>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{campaign.name}</h2>
              <p className="text-gray-400 capitalize">{campaign.businessType.replace('-', ' ')}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Badge className="text-lg px-3 py-1">⭐ Top Performer</Badge>
            <Badge className={`${getStatusColor(campaign.status)} text-lg px-3 py-1`}>
              {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
            </Badge>
          </div>
        </div>

        {campaign.imageUrl && (
          <div className="mb-6">
            <img 
              src={campaign.imageUrl} 
              alt={campaign.name}
              className="w-full h-48 object-cover rounded-lg"
            />
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          <div className="text-center p-4 bg-dark/30 rounded-lg">
            <p className="text-sm text-gray-400">ROAS</p>
            <p className="text-3xl font-bold text-crypto-green">{campaign.roas}x</p>
          </div>
          <div className="text-center p-4 bg-dark/30 rounded-lg">
            <p className="text-sm text-gray-400">Revenue</p>
            <p className="text-3xl font-bold text-crypto-purple">{formatCurrency(campaign.revenue)}</p>
          </div>
          <div className="text-center p-4 bg-dark/30 rounded-lg">
            <p className="text-sm text-gray-400">Spend</p>
            <p className="text-3xl font-bold text-crypto-blue">{formatCurrency(campaign.spend)}</p>
          </div>
          <div className="text-center p-4 bg-dark/30 rounded-lg">
            <p className="text-sm text-gray-400">CVR</p>
            <p className="text-3xl font-bold text-crypto-amber">{campaign.cvr}%</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          <Button className="flex-1 bg-crypto-blue hover:bg-blue-600 text-white">
            <i className="fas fa-chart-line mr-2"></i>
            View Detailed Analytics
          </Button>
          <Button variant="outline" className="flex-1 border-crypto-green text-crypto-green hover:bg-crypto-green hover:text-white">
            <i className="fas fa-rocket mr-2"></i>
            Scale Campaign
          </Button>
          <Button variant="outline" className="flex-1 border-crypto-purple text-crypto-purple hover:bg-crypto-purple hover:text-white">
            <i className="fas fa-copy mr-2"></i>
            Duplicate
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="bg-dark-secondary border-gray-700 p-6 hover:border-crypto-blue/50 transition-colors cursor-pointer">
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
          Analytics
        </Button>
        <Button size="sm" variant="outline" className="flex-1 border-gray-600 text-gray-300 hover:border-crypto-green hover:text-crypto-green">
          <i className="fas fa-edit mr-2"></i>
          Edit
        </Button>
      </div>
    </Card>
  );
}