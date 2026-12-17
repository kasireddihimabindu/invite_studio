import { useTheme } from '../features/theme/ThemeContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#D8CBB8] bg-white px-3 py-1.5 text-xs font-bold text-[#3B1E32] shadow-xs transition hover:bg-[#FCF9F4] dark:border-[#4A323C] dark:bg-[#2B1B22] dark:text-[#F5EAE0] dark:hover:bg-[#38232C]"
    >
      <span aria-hidden="true">{isDark ? '☀️' : '🌙'}</span>
      <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
    </button>
  );
}