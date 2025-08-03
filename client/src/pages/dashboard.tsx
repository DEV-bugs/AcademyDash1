import { useQuery } from "@tanstack/react-query";
import StatsCard from "@/components/stats-card";
import RecentActivity from "@/components/recent-activity";
import { Users, BookOpen, TrendingUp, Award, BarChart3 } from "lucide-react";

interface Stats {
  totalStudents: number;
  activeLessons: number;
  completionRate: string;
  certificates: number;
}

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 animate-pulse">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                <div className="ml-4 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-20"></div>
                  <div className="h-6 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Students"
          value={stats?.totalStudents || 0}
          change="+12% from last month"
          icon={Users}
          iconBgColor="bg-blue-100"
        />
        <StatsCard
          title="Active Lessons"
          value={stats?.activeLessons || 0}
          change="+8% from last month"
          icon={BookOpen}
          iconBgColor="bg-green-100"
        />
        <StatsCard
          title="Completion Rate"
          value={stats?.completionRate || "0%"}
          change="+3.2% from last month"
          icon={TrendingUp}
          iconBgColor="bg-yellow-100"
        />
        <StatsCard
          title="Certificates Issued"
          value={stats?.certificates || 0}
          change="+18% from last month"
          icon={Award}
          iconBgColor="bg-purple-100"
        />
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Area */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Student Enrollment Trends</h3>
            <select className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 3 months</option>
            </select>
          </div>
          {/* Chart placeholder */}
          <div className="h-80 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Chart visualization would be implemented here</p>
              <p className="text-sm text-gray-400 mt-2">Using Chart.js or similar library</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <RecentActivity />
      </div>
    </div>
  );
}
