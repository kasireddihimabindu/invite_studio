import { useTheme } from '../features/theme/ThemeContext';

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle light and dark theme"
      onClick={(e) => {
        e.stopPropagation();
        toggleTheme();
      }}
      className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#E4DDD2] bg-[#FAF8F5] px-3.5 py-2.5 text-left transition hover:bg-[#FCF9F4] dark:border-[#2D3748] dark:bg-[#1E2534] dark:hover:bg-[#263044]"
    >
      <span className="flex items-center gap-2.5">
        <span
          className="material-symbols-outlined text-[18px] text-[#57248A] dark:text-[#C4B5FD]"
          aria-hidden="true"
        >
          {isDark ? 'dark_mode' : 'light_mode'}
        </span>
        <span className="text-xs font-bold text-[#281B30] dark:text-[#F1F5F9]">
          {isDark ? 'Dark Mode' : 'Light Mode'}
        </span>
      </span>

      <span
        aria-hidden="true"
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
          isDark ? 'bg-[#7434B5]' : 'bg-[#D8CBB8]'
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform ${
            isDark ? 'translate-x-4.5' : 'translate-x-1'
          }`}
        />
      </span>
    </button>
  );
}