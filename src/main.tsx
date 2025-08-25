import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import "./i18n";
import { ThemeLanguageProvider } from "./components/layout/ThemeLanguageProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <ThemeLanguageProvider>
    <StrictMode>
      <App />
    </StrictMode>
  </ThemeLanguageProvider>
);
