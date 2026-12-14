
import { useState } from "react";
import { Search } from "lucide-react";

const orderData = [
  { id: "#ORD-001", customer: "James Wilson", date: "Nov 12, 2026", amount: "$240.00", status: "Completed" },
  { id: "#ORD-002", customer: "Sarah Miller", date: "Nov 13, 2026", amount: "$180.00", status: "Pending" },
  { id: "#ORD-003", customer: "David Brown", date: "Nov 14, 2026", amount: "$320.00", status: "Completed" },
  { id: "#ORD-004", customer: "Emma Davis", date: "Nov 15, 2026", amount: "$125.00", status: "Cancelled" },
  { id: "#ORD-005", customer: "Michael Smith", date: "Nov 16, 2026", amount: "$450.00", status: "Pending" },
];

const Orders = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredOrders = orderData.filter((order) => {
    const matchesSearch =
      `${order.id} ${order.customer}`.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = status === "All" || order.status === status;

    return matchesSearch && matchesStatus;
  });

  const statusStyle = {
    Completed: "bg-green-50 text-green-700",
    Pending: "bg-yellow-50 text-yellow-700",
    Cancelled: "bg-red-50 text-red-600",
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#20231f]">Orders</h1>
        <p className="mt-1 text-sm text-gray-500">
          View and manage all customer orders.
        </p>
      </div>

      <div className="rounded-xl border border-[#e8ebe6] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e8ebe6] p-5">
          <div className="flex items-center gap-2 rounded-lg border border-[#e8ebe6] px-3">
            <Search size={17} className="text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search orders..."
              className="h-10 w-48 text-sm outline-none"
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="h-10 rounded-lg border border-[#e8ebe6] bg-white px-3 text-sm outline-none"
          >
            <option>All</option>
            <option>Completed</option>
            <option>Pending</option>
            <option>Cancelled</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-162.5 text-left text-sm">
            <thead className="bg-[#f8f9f7] text-xs text-gray-400">
              <tr>
                <th className="px-5 py-4 font-medium">Order ID</th>
                <th className="px-5 py-4 font-medium">Customer</th>
                <th className="px-5 py-4 font-medium">Date</th>
                <th className="px-5 py-4 font-medium">Amount</th>
                <th className="px-5 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border-t border-[#f0f1ee]">
                  <td className="px-5 py-4 font-semibold text-[#526b55]">{order.id}</td>
                  <td className="px-5 py-4">{order.customer}</td>
                  <td className="px-5 py-4 text-gray-500">{order.date}</td>
                  <td className="px-5 py-4 font-medium">{order.amount}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs ${statusStyle[order.status]}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-5 py-10 text-center text-gray-400">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;
