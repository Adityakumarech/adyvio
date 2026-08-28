"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

type ComingSoonProps = {
  title: string;
  titleHindi: string;
  description: string;
  descriptionHindi: string;
};

export default function ComingSoon({
  title,
  titleHindi,
  description,
  descriptionHindi,
}: ComingSoonProps) {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  return (
    <main className="coming-soon-page">
      <div className="container coming-soon-container">
        <div className="coming-soon-icon">🚧</div>

        <span className="coming-soon-label">
          {isHindi ? "जल्द आ रहा है" : "COMING SOON"}
        </span>

        <h1>{isHindi ? titleHindi : title}</h1>

        <p>{isHindi ? descriptionHindi : description}</p>

        <Link href="/" className="coming-soon-button">
          {isHindi ? "होम पर जाएँ" : "Back to Home"}
        </Link>
      </div>
    </main>
  );
}