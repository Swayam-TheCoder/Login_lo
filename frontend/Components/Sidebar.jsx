import { Home, User, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="h-screen w-64 bg-gray-900 text-white p-6 fixed">
      <h1 className="text-2xl font-bold text-indigo-400 mb-10">
        SUPER <span className="text-indigo-100">WEB</span>
      </h1>

      <nav className="space-y-6">
        <div className="flex items-center gap-3 hover:text-indigo-400 cursor-pointer">
          <Home /> Dashboard
        </div>
        <div className="flex items-center gap-3 hover:text-indigo-400 cursor-pointer">
          <User /> Profile
        </div>
        <div className="flex items-center gap-3 hover:text-indigo-400 cursor-pointer">
          <Settings /> Settings
        </div>
      </nav>
    </div>
  );
}
