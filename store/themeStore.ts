import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Theme = 'light' | 'dark';

interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

// Determine initial theme: prefer persisted value, otherwise system preference, otherwise 'dark'
const getInitialTheme = (): Theme => {
  try {
    const raw = localStorage.getItem('theme-storage');
    if (raw) {
      const parsed = JSON.parse(raw);
      const t = parsed?.state?.theme as Theme | undefined;
      if (t === 'light' || t === 'dark') return t;
    }
  } catch {
    // ignore parse errors
  }

  if (typeof window !== 'undefined' && window.matchMedia) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  return 'dark';
};

const initialTheme = getInitialTheme();
// ensure document has correct class on load
if (typeof document !== 'undefined') {
  document.documentElement.classList.toggle('dark', initialTheme === 'dark');
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: initialTheme,
      toggleTheme: () =>
        set((state) => {
          const newTheme = state.theme === 'light' ? 'dark' : 'light';
          if (typeof document !== 'undefined') {
            document.documentElement.classList.toggle('dark', newTheme === 'dark');
          }
          return { theme: newTheme };
        }),
      setTheme: (theme) => {
        if (typeof document !== 'undefined') {
          document.documentElement.classList.toggle('dark', theme === 'dark');
        }
        set({ theme });
      },
    }),
    {
      name: 'theme-storage',
    }
  )
);
