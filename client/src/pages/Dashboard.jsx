import { ArrowUpRight, BookOpen, Clock3, Users } from "lucide-react";
import { useState } from "react";

import Header from "../components/dashboard/Header";
import QuickActions from "../components/dashboard/QuickActions";
import RecentUsers from "../components/dashboard/RecentUsers";
import Sidebar from "../components/dashboard/Sidebar";
import StatCard from "../components/dashboard/StatCard";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const stats = [
    {
      title: "Total Users",
      value: "1,250",
      change: "+12.5%",
      icon: Users,
    },
    {
      title: "Total Courses",
      value: "48",
      change: "+8.2%",
      icon: BookOpen,
    },
    {
      title: "Active Learners",
      value: "856",
      change: "+15.4%",
      icon: Users,
    },
    {
      title: "Completion Rate",
      value: "78.6%",
      change: "+5.8%",
      icon: Clock3,
    },
  ];



  return (
    <div className="min-h-screen bg-[#F7F5FC]">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="min-h-screen lg:ml-[250px]">
        <Header onMenuClick={() => setSidebarOpen(true)} />

        <main className="p-4 sm:p-6 lg:p-8">
          {/* ==============================
              WELCOME
          ============================== */}

          <section className="relative mb-7 overflow-hidden rounded-2xl bg-gradient-to-r from-[#5928C9] to-[#7445D4] px-6 py-7 shadow-lg shadow-purple-200 sm:px-8">
            <div className="absolute -right-16 -top-20 h-48 w-48 rounded-full bg-white/10" />

            <div className="absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-white/10" />

            <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="mb-2 text-sm font-medium text-purple-100">
                  Welcome back 👋
                </p>

                <h1 className="text-2xl font-bold text-white sm:text-3xl">
                  Admin Dashboard
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-purple-100">
                  Manage your LMS, monitor users and keep track of your platform
                  activity.
                </p>
              </div>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#5928C9] shadow-sm transition hover:bg-purple-50 sm:self-auto"
              >
                View Reports
                <ArrowUpRight size={16} />
              </button>
            </div>
          </section>

          {/* ==============================
              OVERVIEW
          ============================== */}

          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900">Overview</h2>

            <p className="mt-1 text-sm text-gray-500">
              Here's an overview of your LMS platform.
            </p>
          </div>

          {/* ==============================
              STAT CARDS
          ============================== */}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.title} {...stat} />
            ))}
          </div>

          {/* ==============================
              ACTIVITY + QUICK ACTIONS
          ============================== */}

          <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
            {/* Activity */}

            <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm xl:col-span-2">
              <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                <div>
                  <h2 className="text-base font-semibold text-gray-900">
                    Recent Activity
                  </h2>

                  <p className="mt-1 text-xs text-gray-400">
                    Latest activities from your platform
                  </p>
                </div>

                <button
                  type="button"
                  className="text-xs font-semibold text-[#5928C9] transition hover:underline"
                >
                  View All
                </button>
              </div>

              {/* Activity Content */}

              <div className="p-5">
                <div className="flex h-[260px] items-center justify-center rounded-xl bg-[#F7F3FF]">
                  <div className="text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#5928C9] shadow-sm">
                      <Clock3 size={24} strokeWidth={1.8} />
                    </div>

                    <h3 className="mt-4 text-sm font-semibold text-gray-800">
                      Activity Overview
                    </h3>

                    <p className="mt-1 text-xs text-gray-400">
                      Analytics will appear here
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Actions */}

            <QuickActions />
          </div>

          {/* ==============================
              RECENT USERS
          ============================== */}

          <section className="mt-6">
            <RecentUsers
           
              onViewAll={() => console.log("View all users")}
            />
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
