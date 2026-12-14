
const StatCard = ({ title, value, change, icon: Icon, positive = true }) => {
  return (
    <div className="rounded-xl border border-[#e8ebe6] bg-white p-5">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>

        <div className="rounded-lg bg-[#edf2ec] p-2.5 text-[#526b55]">
          {Icon && <Icon size={19} />}
        </div>
      </div>

      <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#20231f]">
        {value}
      </h3>

      <p className={`mt-2 text-xs font-medium ${positive ? "text-green-600" : "text-red-500"}`}>
        {change} <span className="font-normal text-gray-400">vs last month</span>
      </p>
    </div>
  );
};

export default StatCard;
