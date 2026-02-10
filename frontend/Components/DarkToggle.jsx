import useDarkMode from "../hooks/useDarkMode";

export default function DarkToggle() {
  const [dark, setDark] = useDarkMode();

  return (
    <button
      onClick={() => setDark(!dark)}
      className="px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-800 text-sm font-semibold"
    >
      {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}
