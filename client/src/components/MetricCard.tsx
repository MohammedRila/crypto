import { Card } from "@/components/ui/card";

interface MetricCardProps {
  label: string;
  value: string;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon: string;
  iconColor: string;
}

export default function MetricCard({ 
  label, 
  value, 
  change, 
  trend = "neutral", 
  icon, 
  iconColor 
}: MetricCardProps) {
  const getTrendColor = () => {
    switch (trend) {
      case "up": return "text-crypto-green";
      case "down": return "text-red-400";
      default: return "text-gray-400";
    }
  };

  const getTrendIcon = () => {
    switch (trend) {
      case "up": return "fas fa-arrow-up";
      case "down": return "fas fa-arrow-down";
      default: return "";
    }
  };

  return (
    <Card className="bg-dark-secondary p-6 border-gray-700">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm uppercase tracking-wider">{label}</p>
          <p className="text-2xl font-bold text-white mt-1">{value}</p>
          {change && (
            <p className={`text-sm mt-1 ${getTrendColor()}`}>
              {trend !== "neutral" && <i className={`${getTrendIcon()} mr-1`}></i>}
              {change}
            </p>
          )}
        </div>
        <div className={`${iconColor} p-3 rounded-lg`}>
          <i className={`${icon} text-xl`}></i>
        </div>
      </div>
    </Card>
  );
}
