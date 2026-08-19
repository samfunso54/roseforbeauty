import React, { createContext, useContext, useEffect, useState } from 'react';

export type Theme = 'dark' | 'light-blue' | 'grey';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const savedTheme = localStorage.getItem('biarose_theme') as Theme | null;
      if (savedTheme === 'dark' || savedTheme === 'light-blue' || savedTheme === 'grey') {
        return savedTheme;
      }
      if (savedTheme === ('light' as any)) {
        return 'light-blue';
      }
      return 'dark'; // default luxury dark theme
    } catch {
      return 'dark';
    }
  });

  const applyTheme = (newTheme: Theme) => {
    const root = document.documentElement;
    const body = document.body;
    
    // Clean prior theme classes
    root.classList.remove('dark', 'light', 'theme-dark', 'theme-light-blue', 'theme-grey');
    body.classList.remove('dark', 'light', 'theme-dark', 'theme-light-blue', 'theme-grey');

    root.setAttribute('data-theme', newTheme);
    body.setAttribute('data-theme', newTheme);

    if (newTheme === 'dark') {
      root.classList.add('dark', 'theme-dark');
      body.classList.add('dark', 'theme-dark');
    } else if (newTheme === 'light-blue') {
      root.classList.add('light', 'theme-light-blue');
      body.classList.add('light', 'theme-light-blue');
    } else if (newTheme === 'grey') {
      root.classList.add('dark', 'theme-grey');
      body.classList.add('dark', 'theme-grey');
    }
  };

  useEffect(() => {
    applyTheme(theme);
    try {
      localStorage.setItem('biarose_theme', theme);
    } catch (e) {
      console.warn('Could not save theme preference', e);
    }
  }, [theme]);

  const toggleTheme = () => {
    setThemeState((prev) => {
      if (prev === 'dark') return 'light-blue';
      if (prev === 'light-blue') return 'grey';
      return 'dark';
    });
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
