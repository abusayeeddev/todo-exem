
import { TrendingUp, Users, ShoppingBag, DollarSign } from "lucide-react";
import StatCard from "../Dashboard/StatCard";
import RevenueChart from "../Dashboard/RevenueChart";

const Analytics = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#20231f]">Analytics</h1>
        <p className="mt-1 text-sm text-gray-500">
          Track your business performance and growth.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Revenue" value="$24,500" change="+12.5%" icon={DollarSign} />
        <StatCard title="Visitors" value="18,420" change="+9.3%" icon={Users} />
        <StatCard title="Orders" value="1,250" change="+5.4%" icon={ShoppingBag} />
        <StatCard title="Growth Rate" value="18.6%" change="+4.2%" icon={TrendingUp} />
      </div>

      <RevenueChart />

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#e8ebe6] bg-white p-6">
          <h3 className="font-semibold text-[#20231f]">Customer retention</h3>
          <p className="mt-4 text-3xl font-bold text-[#526b55]">76.8%</p>
          <p className="mt-2 text-sm text-gray-500">
            Percentage of customers who returned.
          </p>
        </div>

        <div className="rounded-xl border border-[#e8ebe6] bg-white p-6">
          <h3 className="font-semibold text-[#20231f]">Average order value</h3>
          <p className="mt-4 text-3xl font-bold text-[#526b55]">$196.00</p>
          <p className="mt-2 text-sm text-gray-500">
            Average amount spent per order.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
