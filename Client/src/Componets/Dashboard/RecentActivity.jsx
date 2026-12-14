
import { ShoppingBag, UserPlus, CreditCard } from "lucide-react";

const activities = [
  {
    icon: ShoppingBag,
    title: "New order received",
    description: "Order #ORD-105 was placed",
    time: "10 minutes ago",
  },
  {
    icon: UserPlus,
    title: "New user registered",
    description: "A new customer joined",
    time: "35 minutes ago",
  },
  {
    icon: CreditCard,
    title: "Payment completed",
    description: "Payment of $240 was received",
    time: "1 hour ago",
  },
];

const RecentActivity = () => {
  return (
    <div className="rounded-xl border border-[#e8ebe6] bg-white p-5">
      <h3 className="font-semibold text-[#20231f]">Recent activity</h3>
      <p className="mt-1 text-xs text-gray-400">What's happening in your store</p>

      <div className="mt-6 space-y-6">
        {activities.map((activity, index) => {
          const Icon = activity.icon;

          return (
            <div key={index} className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf2ec] text-[#526b55]">
                <Icon size={18} />
              </div>

              <div className="min-w-0">
                <h4 className="text-sm font-semibold text-[#20231f]">
                  {activity.title}
                </h4>
                <p className="mt-1 text-xs text-gray-500">
                  {activity.description}
                </p>
                <p className="mt-2 text-[11px] text-gray-400">
                  {activity.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentActivity;
