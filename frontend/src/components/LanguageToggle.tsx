import React from "react";
import { useTranslation } from "react-i18next";

export default function LanguageToggle() {
  const { i18n } = useTranslation();
  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === "ar" ? "en" : "ar");
    document.dir = i18n.language === "ar" ? "rtl" : "ltr";
  };
  return (
    <button onClick={toggleLang} aria-label="Language Toggle">
      {i18n.language === "ar" ? "English" : "العربية"}
    </button>
  );
}