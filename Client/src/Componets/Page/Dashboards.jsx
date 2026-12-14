
import {
  DollarSign,
  Users,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";

import StatCard from "../Dashboard/StatCard";
import RevenueChart from "../Dashboard/RevenueChart";
import RecentOrders from "../Dashboard/RecentOrders";
import RecentActivity from "../Dashboard/RecentActivity";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#20231f]">
          Good morning, Admin
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Here's what's happening with your business today.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value="$24,500"
          change="+12.5%"
          icon={DollarSign}
        />
        <StatCard
          title="Total Users"
          value="2,450"
          change="+8.2%"
          icon={Users}
        />
        <StatCard
          title="Total Orders"
          value="1,250"
          change="+5.4%"
          icon={ShoppingBag}
        />
        <StatCard
          title="Conversion Rate"
          value="3.65%"
          change="+2.1%"
          icon={TrendingUp}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>

        <RecentActivity />
      </div>

      <RecentOrders />
    </div>
  );
};

export default Dashboard;
