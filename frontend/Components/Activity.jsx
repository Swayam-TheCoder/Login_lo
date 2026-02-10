export default function Activity({ text, time }) {
  return (
    <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow">
      <p className="text-gray-700">{text}</p>
      <span className="text-sm text-gray-400">{time}</span>
    </div>
  );
}
