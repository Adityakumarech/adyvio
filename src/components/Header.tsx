"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();

  const isHindi = language === "hi";

  const toggleLanguage = () => {
    setLanguage(isHindi ? "en" : "hi");
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          Adyvio
        </Link>

        <nav className={`desktop-nav ${menuOpen ? "mobile-open" : ""}`}>
          <Link href="/">{isHindi ? "होम" : "Home"}</Link>

          <Link href="/academics">
            {isHindi ? "अकादमिक्स" : "Academics"}
          </Link>

          <Link href="/exams">
            {isHindi ? "परीक्षाएँ" : "Exams"}
          </Link>

          <Link href="/tools">
            {isHindi ? "टूल्स" : "Tools"}
          </Link>

          <Link href="/scholarships">
            {isHindi ? "छात्रवृत्तियाँ" : "Scholarships"}
          </Link>

          <Link href="/career">
            {isHindi ? "करियर" : "Career"}
          </Link>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="language-button"
            onClick={toggleLanguage}
            aria-label="Change language"
          >
            {isHindi ? "हिन्दी" : "English"}
          </button>

          <button
            type="button"
            className="menu-button"
            aria-label={isHindi ? "मेनू खोलें" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}