import { useEffect, useState } from "react";
import { Header } from "./components/Header/Header";
import { Footer } from "./components/Footer/Footer";
import { Home } from "./sections/Home/Home";

const translations = {
  uz: {
    nav: "Sahifalar",
    courses: "Kurslar",
    about: "Biz haqimizda",
    media: "Reels",
    contact: "Aloqa",
    footerText: "Matematika, dasturlash va xorijiy tillar kurslari.",
  },
  ru: {
    nav: "Разделы",
    courses: "Курсы",
    about: "О центре",
    media: "Reels",
    contact: "Контакты",
    footerText: "Курсы математики, программирования и иностранных языков.",
  },
};

const contacts = [{ label: "+998 33 432 55 55", href: "tel:+998334325555" }];

export function App() {
  const [language, setLanguage] = useState("uz");
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === "ru"
        ? "Intellect Academy | Учебный центр"
        : "Intellect Academy | O‘quv markazi";
  }, [language]);

  return (
    <>
      <Header t={t} language={language} onLanguageChange={setLanguage} />
      <Home language={language} />
      <Footer t={t} contacts={contacts} />
    </>
  );
}
