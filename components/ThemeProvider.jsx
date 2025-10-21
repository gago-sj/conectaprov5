'use client';
import { createContext, useContext, useEffect, useState } from 'react';
const ThemeCtx = createContext({ theme: 'light', toggle: () => {} });
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('theme') : null;
    const initial = stored || 'light';
    setTheme(initial);
    if (initial === 'dark') document.documentElement.classList.add('dark');
  }, []);
  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    if (typeof window !== 'undefined') localStorage.setItem('theme', theme);
  }, [theme]);
  const toggle = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  return <ThemeCtx.Provider value={{ theme, toggle }}>{children}</ThemeCtx.Provider>;
}
export const useTheme = () => useContext(ThemeCtx);
