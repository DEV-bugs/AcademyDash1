import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { UserPlus, Check, Book, Award } from "lucide-react";

interface Activity {
  id: string;
  type: string;
  description: string;
  createdAt: string;
}

export default function RecentActivity() {
  const { data: activities, isLoading } = useQuery<Activity[]>({
    queryKey: ["/api/activities"],
  });

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "user_registered": return <UserPlus className="text-blue-600 text-xs" />;
      case "lesson_completed": return <Check className="text-green-600 text-xs" />;
      case "lesson_published": return <Book className="text-yellow-600 text-xs" />;
      case "certificate_issued": return <Award className="text-purple-600 text-xs" />;
      default: return <UserPlus className="text-blue-600 text-xs" />;
    }
  };

  const getActivityBgColor = (type: string) => {
    switch (type) {
      case "user_registered": return "bg-blue-100";
      case "lesson_completed": return "bg-green-100";
      case "lesson_published": return "bg-yellow-100";
      case "certificate_issued": return "bg-purple-100";
      default: return "bg-blue-100";
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes} minutes ago`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)} hours ago`;
    } else {
      return `${Math.floor(diffInMinutes / 1440)} days ago`;
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-start space-x-3 animate-pulse">
              <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Activity</h3>
      <div className="space-y-4">
        {activities?.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3">
            <div className={`w-8 h-8 ${getActivityBgColor(activity.type)} rounded-full flex items-center justify-center flex-shrink-0`}>
              {getActivityIcon(activity.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900">{activity.description}</p>
              <p className="text-xs text-gray-500">{formatTime(activity.createdAt)}</p>
            </div>
          </div>
        ))}
      </div>
      
      <Button variant="ghost" className="w-full mt-6 text-blue-600 hover:text-blue-700 text-sm font-medium">
        View all activities
      </Button>
    </div>
  );
}