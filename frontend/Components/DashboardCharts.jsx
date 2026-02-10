import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const lineData = [
  { name: "Mon", users: 200 },
  { name: "Tue", users: 400 },
  { name: "Wed", users: 300 },
  { name: "Thu", users: 500 },
  { name: "Fri", users: 700 }
];

const barData = [
  { name: "Jan", revenue: 40000 },
  { name: "Feb", revenue: 52000 },
  { name: "Mar", revenue: 68000 }
];

const pieData = [
  { name: "Active", value: 65 },
  { name: "Inactive", value: 35 }
];

const COLORS = ["#6366f1", "#f43f5e"];

export default function DashboardCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
      
      {/* Line Chart */}
      <div className="bg-white text-gray-800 p-6 rounded-2xl shadow">
        <h3 className="font-semibold mb-4">User Growth</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={lineData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="users"
              stroke="#6366f1"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div className="bg-white text-gray-800 p-6 rounded-2xl shadow">
        <h3 className="font-semibold mb-4">Revenue</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={barData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#22c55e" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="bg-white text-gray-800 p-6 rounded-2xl shadow">
        <h3 className="font-semibold mb-4">User Status</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {pieData.map((_, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
