export default function StatCard({ title, value, color }) {
  return (
    <div
      className={`rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition ${color}`}
    >
      <p className="text-sm opacity-80">{title}</p>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>
    </div>
  );
}
