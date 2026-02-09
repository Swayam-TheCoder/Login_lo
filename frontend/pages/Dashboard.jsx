import { useLocation } from "react-router-dom";

export default function Dashboard() {
  const location = useLocation();
  const user = location.state?.user;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        {user ? (
          <p className="mt-4 text-gray-700">
            Welcome, <strong>{user.email}</strong>
          </p>
        ) : (
          <p className="mt-4 text-red-500">
            No user data found. Please login again.
          </p>
        )}
      </div>
    </div>
  );
}
