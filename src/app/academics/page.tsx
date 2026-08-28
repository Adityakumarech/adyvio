"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function AcademicsPage() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  return (
    <main className="academics-page">
      {/* Hero */}
      <section className="academics-hero">
        <div className="container academics-hero-content">
          <span className="academics-badge">
            {isHindi ? "शैक्षणिक संसाधन" : "ACADEMIC RESOURCES"}
          </span>

          <h1>
            {isHindi ? (
              <>
                पढ़ाई से जुड़ी
                <span> हर चीज़ एक जगह</span>
              </>
            ) : (
              <>
                Academic resources,
                <span> made simple.</span>
              </>
            )}
          </h1>

          <p>
            {isHindi
              ? "विश्वविद्यालय, पाठ्यक्रम और पिछले वर्ष के प्रश्न पत्र आसानी से खोजें।"
              : "Find university resources, courses and previous-year question papers in one simple place."}
          </p>

          <Link href="#universities" className="academics-hero-button">
            {isHindi ? "विश्वविद्यालय देखें" : "Explore Universities"}
            <span>→</span>
          </Link>
        </div>
      </section>

      {/* Resources */}
      <section className="academics-resources">
        <div className="container">
          <div className="section-heading academics-heading">
            <span>
              {isHindi ? "EXPLORE ACADEMICS" : "EXPLORE ACADEMICS"}
            </span>

            <h2>
              {isHindi
                ? "अपनी पढ़ाई के लिए सही संसाधन खोजें।"
                : "Find the resources you need for your studies."}
            </h2>

            <p>
              {isHindi
                ? "Adyvio पर विश्वविद्यालय और शैक्षणिक संसाधनों को व्यवस्थित तरीके से खोजें।"
                : "Explore academic resources through a simple and organized experience."}
            </p>
          </div>

          <div className="academics-grid">
            <article
              id="universities"
              className="academic-card academic-card-active"
            >
              <div className="academic-card-icon">🎓</div>

              <h3>{isHindi ? "विश्वविद्यालय" : "Universities"}</h3>

              <p>
                {isHindi
                  ? "विश्वविद्यालय चुनें और उपलब्ध शैक्षणिक संसाधन देखें।"
                  : "Choose a university and explore its available academic resources."}
              </p>

              <Link href="/academics/universities">
                {isHindi ? "विश्वविद्यालय देखें →" : "Explore universities →"}
              </Link>
            </article>

            <article className="academic-card">
              <div className="academic-card-icon">📚</div>

              <h3>{isHindi ? "पाठ्यक्रम" : "Courses"}</h3>

              <p>
                {isHindi
                  ? "विभिन्न पाठ्यक्रमों और उनके शैक्षणिक संसाधनों को खोजें।"
                  : "Explore courses and their academic resources."}
              </p>

              <span className="academic-coming">
                {isHindi ? "जल्द आ रहा है" : "Coming soon"}
              </span>
            </article>

            <article className="academic-card">
              <div className="academic-card-icon">📄</div>

              <h3>
                {isHindi
                  ? "पिछले वर्ष के प्रश्न पत्र"
                  : "Previous-Year Papers"}
              </h3>

              <p>
                {isHindi
                  ? "परीक्षा की तैयारी के लिए पिछले वर्षों के प्रश्न पत्र खोजें।"
                  : "Find previous-year question papers to help prepare for exams."}
              </p>

              <span className="academic-coming">
                {isHindi ? "जल्द आ रहा है" : "Coming soon"}
              </span>
            </article>

            <article className="academic-card">
              <div className="academic-card-icon">🔎</div>

              <h3>{isHindi ? "शैक्षणिक खोज" : "Academic Search"}</h3>

              <p>
                {isHindi
                  ? "पेपर, कोर्स और विश्वविद्यालय से संबंधित जानकारी आसानी से खोजें।"
                  : "Search for papers, courses and university-related resources."}
              </p>

              <span className="academic-coming">
                {isHindi ? "जल्द आ रहा है" : "Coming soon"}
              </span>
            </article>
          </div>
        </div>
      </section>

      {/* Future Flow */}
      <section className="academic-flow">
        <div className="container">
          <div className="section-heading">
            <span>{isHindi ? "कैसे काम करेगा" : "HOW IT WILL WORK"}</span>

            <h2>
              {isHindi
                ? "आपका पेपर कुछ ही चरणों में।"
                : "Your paper, in just a few steps."}
            </h2>
          </div>

          <div className="flow-grid">
            <div className="flow-step">
              <strong>01</strong>
              <h3>{isHindi ? "विश्वविद्यालय" : "University"}</h3>
              <p>
                {isHindi
                  ? "अपना विश्वविद्यालय चुनें।"
                  : "Select your university."}
              </p>
            </div>

            <div className="flow-step">
              <strong>02</strong>
              <h3>{isHindi ? "पाठ्यक्रम" : "Course"}</h3>
              <p>
                {isHindi
                  ? "अपना पाठ्यक्रम या संबंधित श्रेणी चुनें।"
                  : "Select your course or applicable category."}
              </p>
            </div>

            <div className="flow-step">
              <strong>03</strong>
              <h3>{isHindi ? "सेमेस्टर और वर्ष" : "Semester & Year"}</h3>
              <p>
                {isHindi
                  ? "सेमेस्टर और परीक्षा वर्ष चुनें।"
                  : "Choose the semester and examination year."}
              </p>
            </div>

            <div className="flow-step">
              <strong>04</strong>
              <h3>{isHindi ? "प्रश्न पत्र" : "Question Paper"}</h3>
              <p>
                {isHindi
                  ? "अपना प्रश्न पत्र खोजें और डाउनलोड करें।"
                  : "Find and download your question paper."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="academic-cta">
        <div className="container">
          <div className="academic-cta-box">
            <div>
              <span className="section-label">
                {isHindi ? "ADYVIO ACADEMICS" : "ADYVIO ACADEMICS"}
              </span>

              <h2>
                {isHindi
                  ? "आपकी पढ़ाई। आसान खोज।"
                  : "Your studies. Easier search."}
              </h2>

              <p>
                {isHindi
                  ? "हम Adyvio Academics को छात्रों के लिए सरल और उपयोगी बना रहे हैं।"
                  : "We're building Adyvio Academics to make finding study resources simpler for students."}
              </p>
            </div>

            <Link href="/" className="academic-cta-button">
              {isHindi ? "होम पर जाएँ" : "Back to Home"}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}