'use client';
import { useTheme } from './ThemeProvider';
export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button onClick={toggle}
      className="border border-gray-200/70 dark:border-white/10 rounded-full px-3 py-1 text-sm hover:bg-gray-50 dark:hover:bg-white/10 transition"
      aria-label="Alternar tema">
      {theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
    </button>
  );
}
