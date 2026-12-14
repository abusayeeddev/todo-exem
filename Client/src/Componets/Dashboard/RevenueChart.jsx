
const RevenueChart = () => {
  const data = [
    { month: "Jan", value: 45 },
    { month: "Feb", value: 65 },
    { month: "Mar", value: 52 },
    { month: "Apr", value: 80 },
    { month: "May", value: 60 },
    { month: "Jun", value: 90 },
    { month: "Jul", value: 72 },
    { month: "Aug", value: 95 },
    { month: "Sep", value: 68 },
    { month: "Oct", value: 85 },
    { month: "Nov", value: 75 },
    { month: "Dec", value: 100 },
  ];

  return (
    <div className="rounded-xl border border-[#e8ebe6] bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-[#20231f]">Revenue overview</h3>
          <p className="mt-1 text-xs text-gray-400">Monthly revenue performance</p>
        </div>

        <select className="rounded-lg border border-[#e8ebe6] bg-white px-3 py-2 text-xs outline-none">
          <option>This year</option>
          <option>Last year</option>
        </select>
      </div>

      <div className="mt-8 flex h-56 items-end gap-2 sm:gap-4">
        {data.map((item) => (
          <div key={item.month} className="flex h-full flex-1 flex-col justify-end gap-3">
            <div className="flex flex-1 items-end">
              <div
                className="w-full rounded-t-md bg-[#a9bca8] transition hover:bg-[#526b55]"
                style={{ height: `${item.value}%` }}
                title={`${item.value}%`}
              />
            </div>

            <span className="text-center text-[10px] text-gray-400 sm:text-xs">
              {item.month}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RevenueChart;
