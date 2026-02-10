import Sidebar from "../Components/Sidebar";
import StatCard from "../Components/StatCard";
import Activity from "../Components/Activity";
import DashboardCharts from "../Components/DashboardCharts";
import DarkToggle from "../Components/DarkToggle";
import { useState } from "react";

export default function Dashboard() {

  const [collapsed, setCollapsed] = useState(false);

  return (

    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed}/>

      {/* Main */}
      <main className={`flex-1 transition-all duration-300 ${collapsed ? "ml-20" : "ml-64"}  p-6`}>
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Welcome back 👋</h1>
        <div className="flex justify-between items-center float-end">
          <DarkToggle />
        </div>
        <p className="text-gray-500 mt-1">Here's what's happening today</p>
        

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 ">
          <StatCard
            title="Total Users"
            value="1,248"
            color="bg-gradient-to-r from-indigo-500 to-purple-600"
          />
          <StatCard
            title="Revenue"
            value="₹82,400"
            color="bg-gradient-to-r from-green-500 to-emerald-600"
          />
          <StatCard
            title="Active Sessions"
            value="312"
            color="bg-gradient-to-r from-pink-500 to-red-500"
          />
        </div>

        <DashboardCharts />

        {/* Activity */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>

          <div className="space-y-4">
            <Activity text="New user registered" time="2 min ago" />
            <Activity text="Payment received ₹2,500" time="10 min ago" />
            <Activity text="User logged in" time="30 min ago" />
          </div>
        </div>
      </main>
    </div>
  );
}
