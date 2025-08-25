import { Link } from "react-scroll";
import { useTranslation } from "react-i18next";
import { cn } from "../../lib/utils";
import { useThemeLang } from "./ThemeLanguageProvider";

export default function Navbar() {
  const { theme, lang, toggleTheme, toggleLang } = useThemeLang();
  const { t } = useTranslation();
  const sections = [
    { id: "home", label: t("navbar.home") },
    { id: "about", label: t("navbar.about") },
    { id: "portfolio", label: t("navbar.portfolio") },
    { id: "skills", label: t("navbar.skills") },
    { id: "contact", label: t("navbar.contact") },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur shadow">
      <ul className="flex justify-center gap-6 py-4 items-center">
        {sections.map((sec) => (
          <li key={sec.id}>
            <Link
              to={sec.id}
              smooth={true}
              duration={600}
              offset={-80} // يعوض ارتفاع النافبار
              className={cn(
                "cursor-pointer capitalize transition-colors",
                "text-gray-600 dark:text-gray-300 hover:text-purple-600"
              )}
            >
              {sec.label}
            </Link>
          </li>
        ))}

        {/* زرار اللغة */}
        <li>
          <button
            onClick={toggleLang}
            className="px-3 py-1 rounded-lg border text-sm hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            {lang === "en" ? "AR" : "EN"}
          </button>
        </li>

        {/* زرار الثيم */}
        <li>
          <button
            onClick={toggleTheme}
            className="px-3 py-1 rounded-lg border text-sm hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </li>
      </ul>
    </nav>
  );
}
