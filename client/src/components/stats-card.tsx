import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: LucideIcon;
  iconBgColor?: string;
  isPositive?: boolean;
}

export default function StatsCard({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  iconBgColor = "bg-blue-100",
  isPositive = true 
}: StatsCardProps) {
  const iconColorMap: Record<string, string> = {
    "bg-blue-100": "text-blue-600",
    "bg-green-100": "text-green-600",
    "bg-yellow-100": "text-yellow-600",
    "bg-purple-100": "text-purple-600",
  };

  const iconColor = iconColorMap[iconBgColor] || "text-blue-600";

  return (
    <div className="stats-card">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <div className={`w-12 h-12 ${iconBgColor} rounded-lg flex items-center justify-center`}>
            <Icon className={`${iconColor} text-xl`} />
          </div>
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-2xl font-semibold text-gray-900">{value}</p>
          {change && (
            <p className={`text-xs flex items-center mt-1 ${
              isPositive ? 'text-green-600' : 'text-red-600'
            }`}>
              <i className={`fas fa-arrow-${isPositive ? 'up' : 'down'} mr-1`}></i>
              {change}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}