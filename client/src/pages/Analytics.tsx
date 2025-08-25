import { useQuery } from "@tanstack/react-query";
import { TrendingUp, TrendingDown, Users, Package, DollarSign, Activity } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface AnalyticsData {
  totalUsers: number;
  totalItems: number;
  totalRevenue: number;
  totalOrders: number;
  userGrowth: number;
  itemGrowth: number;
  revenueGrowth: number;
  orderGrowth: number;
  recentActivity: Array<{
    id: number;
    type: string;
    description: string;
    timestamp: string;
  }>;
  topItems: Array<{
    id: number;
    name: string;
    sales: number;
    revenue: number;
  }>;
}

export function Analytics() {
  // Mock data for demonstration
  const { data: analytics, isLoading } = useQuery({
    queryKey: ["analytics"],
    queryFn: async (): Promise<AnalyticsData> => {
      // Simulate API call - replace with actual API endpoint
      await new Promise(resolve => setTimeout(resolve, 1000));
      return {
        totalUsers: 1250,
        totalItems: 89,
        totalRevenue: 45600,
        totalOrders: 324,
        userGrowth: 12.5,
        itemGrowth: 8.3,
        revenueGrowth: 15.7,
        orderGrowth: -2.4,
        recentActivity: [
          { id: 1, type: "user", description: "New user registration: john.doe@email.com", timestamp: "2 minutes ago" },
          { id: 2, type: "order", description: "Order #1234 completed ($250.00)", timestamp: "5 minutes ago" },
          { id: 3, type: "item", description: "New item added: Wireless Headphones", timestamp: "15 minutes ago" },
          { id: 4, type: "user", description: "User updated profile: jane.smith@email.com", timestamp: "30 minutes ago" },
          { id: 5, type: "order", description: "Order #1233 refunded ($89.99)", timestamp: "1 hour ago" },
        ],
        topItems: [
          { id: 1, name: "Wireless Headphones", sales: 45, revenue: 2250 },
          { id: 2, name: "Smartphone Case", sales: 38, revenue: 1140 },
          { id: 3, name: "Bluetooth Speaker", sales: 32, revenue: 1920 },
          { id: 4, name: "Laptop Stand", sales: 28, revenue: 1400 },
          { id: 5, name: "USB-C Cable", sales: 25, revenue: 500 },
        ]
      };
    }
  });

  const StatCard = ({ 
    title, 
    value, 
    change, 
    icon: Icon, 
    isLoading 
  }: { 
    title: string; 
    value: string; 
    change: number; 
    icon: LucideIcon; 
    isLoading: boolean;
  }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">
            <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
          </div>
        ) : (
          <>
            <div className="text-2xl font-bold">{value}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {change > 0 ? (
                <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              ) : (
                <TrendingDown className="h-3 w-3 mr-1 text-red-500" />
              )}
              <span className={change > 0 ? 'text-green-500' : 'text-red-500'}>
                {Math.abs(change)}%
              </span>
              <span className="ml-1">from last month</span>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );

  const ActivityIcon = ({ type }: { type: string }) => {
    switch (type) {
      case 'user':
        return <Users className="h-4 w-4 text-blue-500" />;
      case 'order':
        return <DollarSign className="h-4 w-4 text-green-500" />;
      case 'item':
        return <Package className="h-4 w-4 text-purple-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
        <p className="text-gray-600">Monitor your business performance and key metrics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={analytics?.totalUsers.toLocaleString() || "0"}
          change={analytics?.userGrowth || 0}
          icon={Users}
          isLoading={isLoading}
        />
        <StatCard
          title="Total Items"
          value={analytics?.totalItems.toString() || "0"}
          change={analytics?.itemGrowth || 0}
          icon={Package}
          isLoading={isLoading}
        />
        <StatCard
          title="Total Revenue"
          value={`$${analytics?.totalRevenue.toLocaleString() || "0"}`}
          change={analytics?.revenueGrowth || 0}
          icon={DollarSign}
          isLoading={isLoading}
        />
        <StatCard
          title="Total Orders"
          value={analytics?.totalOrders.toLocaleString() || "0"}
          change={analytics?.orderGrowth || 0}
          icon={Activity}
          isLoading={isLoading}
        />
      </div>

      {/* Charts and Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Selling Items */}
        <Card>
          <CardHeader>
            <CardTitle>Top Selling Items</CardTitle>
            <CardDescription>Best performing products this month</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between animate-pulse">
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                    <div className="h-4 bg-gray-200 rounded w-16"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {analytics?.topItems.map((item, index) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-500">{item.sales} sales</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${item.revenue.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest system activities and events</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-start space-x-3 animate-pulse">
                    <div className="w-6 h-6 bg-gray-200 rounded"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {analytics?.recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="mt-1">
                      <ActivityIcon type={activity.type} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">{activity.description}</p>
                      <p className="text-xs text-gray-500">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Performance Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Overview</CardTitle>
          <CardDescription>Key performance indicators for this month</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="text-center animate-pulse">
                  <div className="h-12 bg-gray-200 rounded w-16 mx-auto mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-20 mx-auto mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded w-16 mx-auto"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">98.5%</div>
                <div className="text-sm font-medium text-gray-900">System Uptime</div>
                <div className="text-xs text-gray-500">Last 30 days</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">4.8</div>
                <div className="text-sm font-medium text-gray-900">Customer Rating</div>
                <div className="text-xs text-gray-500">Average score</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">2.3s</div>
                <div className="text-sm font-medium text-gray-900">Response Time</div>
                <div className="text-xs text-gray-500">Average API response</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
