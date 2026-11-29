import { useEffect, type ReactNode } from "react";

/**
 * The site is permanently in dark mode. This provider simply ensures the
 * `dark` class is applied to the document root and the stored light-mode
 * preference (if any) is cleared so nothing accidentally flips it back.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light");
    root.classList.add("dark");
    try {
      window.localStorage.removeItem("ravish-theme");
    } catch {
      /* ignore */
    }
  }, []);

  return <>{children}</>;
}
