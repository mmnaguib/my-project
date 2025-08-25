import {
  createContext,
  useState,
  useContext,
  useEffect,
  type ReactNode,
} from "react";
import i18n from "../../i18n";

type ThemeLangContextType = {
  theme: "light" | "dark";
  lang: "en" | "ar";
  toggleTheme: () => void;
  toggleLang: () => void;
};

const ThemeLangContext = createContext<ThemeLangContextType | undefined>(
  undefined
);

type ThemeLanguageProviderProps = {
  children: ReactNode;
};

export function ThemeLanguageProvider({
  children,
}: ThemeLanguageProviderProps) {
  // 🌓 lazy init => يجيب من localStorage أو يخلي default
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return (localStorage.getItem("theme") as "light" | "dark") || "light";
  });

  const [lang, setLang] = useState<"en" | "ar">(() => {
    return (localStorage.getItem("lang") as "en" | "ar") || "en";
  });

  // update DOM + localStorage عند تغير الثيم
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  // update localStorage + i18n عند تغير اللغة
  useEffect(() => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  }, [lang]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const toggleLang = () => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  };
  // update localStorage + i18n عند تغير اللغة
  useEffect(() => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);

    // ✅ إضافة اتجاه وكلاس
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.setAttribute("dir", dir);
    document.documentElement.setAttribute("lang", lang);

    document.documentElement.classList.remove("rtl", "ltr");
    document.documentElement.classList.add(dir);
  }, [lang]);

  return (
    <ThemeLangContext.Provider value={{ theme, lang, toggleTheme, toggleLang }}>
      {children}
    </ThemeLangContext.Provider>
  );
}

export function useThemeLang() {
  const context = useContext(ThemeLangContext);
  if (!context) {
    throw new Error("useThemeLang must be used within ThemeLanguageProvider");
  }
  return context;
}
