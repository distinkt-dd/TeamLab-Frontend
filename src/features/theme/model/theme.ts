export type Theme = 'light' | 'dark';

/**
 * Ключ хранения выбранной темы. Такой же ключ читает инлайн-скрипт в `index.html`,
 * который выставляет тему до загрузки бандла, чтобы не было вспышки светлой темы.
 */
export const THEME_STORAGE_KEY = 'teamlab-theme';

const DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';

const isTheme = (value: unknown): value is Theme =>
  value === 'light' || value === 'dark';

export const getSystemTheme = (): Theme =>
  window.matchMedia(DARK_SCHEME_QUERY).matches ? 'dark' : 'light';

export const readStoredTheme = (): Theme | null => {
  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

    return isTheme(storedTheme) ? storedTheme : null;
  } catch {
    return null;
  }
};

export const storeTheme = (theme: Theme): void => {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Приватный режим браузера может запрещать запись — тема просто не запомнится.
  }
};

export const getInitialTheme = (): Theme =>
  readStoredTheme() ?? getSystemTheme();

export const applyTheme = (theme: Theme): void => {
  document.documentElement.dataset.theme = theme;
};

export const watchSystemTheme = (
  onChange: (theme: Theme) => void
): (() => void) => {
  const mediaQuery = window.matchMedia(DARK_SCHEME_QUERY);
  const handleChange = (event: MediaQueryListEvent) => {
    if (readStoredTheme()) return;

    onChange(event.matches ? 'dark' : 'light');
  };

  mediaQuery.addEventListener('change', handleChange);

  return () => mediaQuery.removeEventListener('change', handleChange);
};
