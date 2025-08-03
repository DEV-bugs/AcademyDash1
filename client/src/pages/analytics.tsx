import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatsCard from "@/components/stats-card";
import { CheckCircle, Star, Clock, Heart, PieChart, TrendingUp } from "lucide-react";

export default function Analytics() {
  return (
    <div className="space-y-8">
      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Course Completion</p>
              <p className="text-3xl font-bold text-gray-900">87.5%</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="text-green-600 text-xl" />
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full" 
                style={{ width: "87.5%" }}
              ></div>
            </div>
          </div>
        </div>

        <StatsCard
          title="Average Score"
          value="92.3"
          change="+5.2% from last month"
          icon={Star}
          iconBgColor="bg-blue-100"
        />

        <StatsCard
          title="Time Spent"
          value="156h"
          icon={Clock}
          iconBgColor="bg-yellow-100"
        />

        <StatsCard
          title="Engagement Rate"
          value="94.2%"
          change="+8.1% from last month"
          icon={Heart}
          iconBgColor="bg-purple-100"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Student Progress Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <PieChart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Pie chart showing progress distribution</p>
                <p className="text-sm text-gray-400 mt-2">Chart implementation pending</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Performance Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Line chart showing monthly trends</p>
                <p className="text-sm text-gray-400 mt-2">Chart implementation pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Lessons</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { title: "React Fundamentals", completion: "94%", color: "bg-green-500" },
                { title: "Data Science Fundamentals", completion: "89%", color: "bg-blue-500" },
                { title: "Advanced JavaScript", completion: "82%", color: "bg-yellow-500" },
              ].map((lesson, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{lesson.title}</p>
                    <p className="text-xs text-gray-500">Completion rate</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">{lesson.completion}</p>
                    <div className="w-16 h-2 bg-gray-200 rounded-full mt-1">
                      <div 
                        className={`h-2 rounded-full ${lesson.color}`}
                        style={{ width: lesson.completion }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Student Engagement</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { metric: "Daily Active Users", value: "245", trend: "+12%" },
                { metric: "Session Duration", value: "42min", trend: "+8%" },
                { metric: "Course Views", value: "1,834", trend: "+15%" },
              ].map((metric, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{metric.metric}</p>
                    <p className="text-lg font-semibold text-gray-900">{metric.value}</p>
                  </div>
                  <span className="text-sm text-green-600">{metric.trend}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Learning Outcomes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { outcome: "Skills Acquired", count: "1,247", icon: "📚" },
                { outcome: "Certificates Earned", count: "432", icon: "🏆" },
                { outcome: "Skill Assessments", count: "892", icon: "📝" },
              ].map((outcome, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <span className="text-2xl">{outcome.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{outcome.outcome}</p>
                    <p className="text-lg font-semibold text-gray-900">{outcome.count}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
