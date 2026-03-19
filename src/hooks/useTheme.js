import { useThemeContext } from '../context/ThemeContext';

export function useTheme() {
  const { theme, toggleTheme, isDark } = useThemeContext();
  return { theme, toggleTheme, isDark };
}
