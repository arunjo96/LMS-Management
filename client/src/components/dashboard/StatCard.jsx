import { TrendingUp } from "lucide-react";

const StatCard = ({
  title,
  value,
  change,
  icon: Icon,
  changeLabel = "from last month",
}) => {
  return (
    <div className="group relative overflow-hidden bg-white rounded-2xl border border-purple-100 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      {/* Purple top accent */}
      {/* <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#5928C9] to-[#8B65E8]" /> */}

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-500">{title}</p>

          <h3 className="mt-2 text-2xl font-bold text-gray-900">{value}</h3>

          <div className="flex items-center gap-1.5 mt-2">
            <TrendingUp size={13} className="text-green-600" />

            <span className="text-xs font-semibold text-green-600">
              {change}
            </span>

            <span className="text-xs text-gray-400">{changeLabel}</span>
          </div>
        </div>

        {/* Purple Icon */}
        <div className="shrink-0 w-11 h-11 rounded-xl bg-[#F2EDFC] text-[#5928C9] flex items-center justify-center group-hover:bg-[#5928C9] group-hover:text-white transition-colors duration-200">
          {Icon && <Icon size={21} strokeWidth={1.8} />}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
