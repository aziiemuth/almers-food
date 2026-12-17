import { create } from 'zustand';

const STORAGE_KEY = 'almers-theme';

const useThemeStore = create((set) => ({
  mode: 'light',
  toggleTheme: () =>
    set((state) => {
      const newMode = state.mode === 'light' ? 'dark' : 'light';
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, newMode);
      }
      return { mode: newMode };
    }),
  initTheme: () => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        set({ mode: saved });
      }
    }
  },
}));

export default useThemeStore;
