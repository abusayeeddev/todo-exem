
const orders = [
  { id: "#ORD-001", customer: "James Wilson", date: "Nov 12, 2026", amount: "$240.00", status: "Completed" },
  { id: "#ORD-002", customer: "Sarah Miller", date: "Nov 13, 2026", amount: "$180.00", status: "Pending" },
  { id: "#ORD-003", customer: "David Brown", date: "Nov 14, 2026", amount: "$320.00", status: "Completed" },
  { id: "#ORD-004", customer: "Emma Davis", date: "Nov 15, 2026", amount: "$125.00", status: "Cancelled" },
];

const RecentOrders = () => {
  const statusStyle = {
    Completed: "bg-green-50 text-green-700",
    Pending: "bg-yellow-50 text-yellow-700",
    Cancelled: "bg-red-50 text-red-600",
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[#e8ebe6] bg-white">
      <div className="flex items-center justify-between p-5">
        <div>
          <h3 className="font-semibold text-[#20231f]">Recent orders</h3>
          <p className="mt-1 text-xs text-gray-400">Latest customer transactions</p>
        </div>
        <span className="text-xs font-semibold text-[#526b55]">View all</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-150 text-left text-sm">
          <thead className="bg-[#f8f9f7] text-xs text-gray-400">
            <tr>
              <th className="px-5 py-3 font-medium">Order ID</th>
              <th className="px-5 py-3 font-medium">Customer</th>
              <th className="px-5 py-3 font-medium">Date</th>
              <th className="px-5 py-3 font-medium">Amount</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t border-[#f0f1ee]">
                <td className="px-5 py-4 font-medium text-[#526b55]">{order.id}</td>
                <td className="px-5 py-4 text-[#20231f]">{order.customer}</td>
                <td className="px-5 py-4 text-gray-500">{order.date}</td>
                <td className="px-5 py-4 font-medium">{order.amount}</td>
                <td className="px-5 py-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle[order.status]}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrders;
