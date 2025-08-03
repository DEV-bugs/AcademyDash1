import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";

export default function Topbar() {
  const [location] = useLocation();
  const { user } = useAuth();

  const getPageTitle = () => {
    switch (location) {
      case "/": return "Dashboard";
      case "/users": return "Users Management";
      case "/lessons": return "Lessons Management";
      case "/analytics": return "Analytics";
      case "/settings": return "Settings";
      default: return "Dashboard";
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <h1 className="ml-4 lg:ml-0 text-2xl font-semibold text-gray-900">
            {getPageTitle()}
          </h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            className="relative p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </Button>
          <div className="hidden sm:block w-px h-6 bg-gray-300"></div>
          <div className="flex items-center space-x-2">
            <span className="hidden sm:block text-sm text-gray-700">
              Welcome back, <span className="font-medium">{user?.firstName}</span>!
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}