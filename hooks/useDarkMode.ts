// FIX: Import React to use its type namespace (e.g., React.Dispatch).
import React, { useEffect, useState } from 'react';

type ReturnType = [boolean, React.Dispatch<React.SetStateAction<boolean>>];

export const useDarkMode = (): ReturnType => {
  const [isDarkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
        return localStorage.theme === 'dark' || 
               (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  return [isDarkMode, setDarkMode];
};