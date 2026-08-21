import { ArrowRight, BookOpen, Settings, Users } from "lucide-react";

const QuickActions = () => {
  const actions = [
    {
      title: "Manage Users",
      description: "View and manage users",
      icon: Users,
    },
    {
      title: "Manage Courses",
      description: "Add or update courses",
      icon: BookOpen,
    },
    {
      title: "Settings",
      description: "Configure your portal",
      icon: Settings,
    },
  ];

  return (
    <section className="bg-white rounded-2xl border border-purple-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-purple-100">
        <h3 className="text-base font-semibold text-gray-900">Quick Actions</h3>

        <p className="text-xs text-gray-400 mt-1">Manage your LMS quickly</p>
      </div>

      {/* Actions */}
      <div className="p-5 space-y-3">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
              type="button"
              className="group w-full flex items-center gap-3 p-3.5 rounded-xl border border-gray-100 hover:border-[#5928C9]/30 hover:bg-[#F2EDFC] transition-all duration-200 text-left"
            >
              <div className="shrink-0 w-10 h-10 rounded-xl bg-[#F2EDFC] text-[#5928C9] flex items-center justify-center group-hover:bg-[#5928C9] group-hover:text-white transition-colors">
                <Icon size={19} />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800">
                  {action.title}
                </p>

                <p className="text-xs text-gray-400 mt-0.5">
                  {action.description}
                </p>
              </div>

              <ArrowRight
                size={16}
                className="text-gray-300 group-hover:text-[#5928C9] group-hover:translate-x-1 transition-all"
              />
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default QuickActions;
