"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function Home() {
  const { language } = useLanguage();

  const isHindi = language === "hi";

  return (
    <main>
      {/* Hero */}
      <section className="hero-section">
        <div className="container hero-content">
          <span className="hero-badge">
            {isHindi ? "छात्र प्लेटफ़ॉर्म" : "Student Platform"}
          </span>

          <h1>
            {isHindi ? (
              <>
                छात्रों के लिए सब कुछ,
                <br />
                <span>एक ही जगह।</span>
              </>
            ) : (
              <>
                Everything students need,
                <br />
                <span>in one place.</span>
              </>
            )}
          </h1>

          <p>
            {isHindi
              ? "अकादमिक संसाधन, परीक्षाएँ, टूल्स, छात्रवृत्तियाँ और करियर अवसर — सब एक ही प्लेटफ़ॉर्म पर।"
              : "Discover academic resources, exams, tools, scholarships and career opportunities — all in one platform."}
          </p>

          <div className="home-search">
            <input
              type="search"
              placeholder={
                isHindi
                  ? "पेपर, कोर्स, परीक्षा खोजें..."
                  : "Search for papers, courses, exams..."
              }
              aria-label={isHindi ? "Adyvio खोजें" : "Search Adyvio"}
            />

            <button type="button">
              {isHindi ? "खोजें" : "Search"}
            </button>
          </div>

          <div className="popular-searches">
            <span>{isHindi ? "लोकप्रिय:" : "Popular:"}</span>
            <span>DU PYQ</span>
            <span>BA Papers</span>
            <span>{isHindi ? "सेमेस्टर पेपर" : "Semester Papers"}</span>
          </div>
        </div>
      </section>

      {/* Sections */}
      <section className="sections-section">
        <div className="container">
          <div className="section-heading">
            <span>
              {isHindi ? "ADYVIO एक्सप्लोर करें" : "EXPLORE ADYVIO"}
            </span>

            <h2>
              {isHindi
                ? "आप क्या खोज रहे हैं?"
                : "What are you looking for?"}
            </h2>

            <p>
              {isHindi
                ? "अकादमिक्स से शुरुआत करें या Adyvio पर आने वाली सुविधाओं को देखें।"
                : "Start with academics or explore what is coming next on Adyvio."}
            </p>
          </div>

          <div className="section-grid">
            <Link href="/academics" className="feature-card active-card">
              <div className="card-icon">🎓</div>

              <div>
                <h3>{isHindi ? "अकादमिक्स" : "Academics"}</h3>

                <p>
                  {isHindi
                    ? "विश्वविद्यालय संसाधन, प्रश्न पत्र और अध्ययन सामग्री खोजें।"
                    : "Find university resources, question papers and study materials."}
                </p>
              </div>

              <span className="card-link">
                {isHindi ? "अकादमिक्स देखें →" : "Explore Academics →"}
              </span>
            </Link>

            <Link href="/exams" className="feature-card">
              <div className="card-icon">📝</div>

              <div>
                <h3>{isHindi ? "परीक्षाएँ" : "Exams"}</h3>

                <p>
                  {isHindi
                    ? "प्रतियोगी और प्रोफेशनल परीक्षा संसाधन जल्द उपलब्ध होंगे।"
                    : "Competitive and professional exam resources are coming soon."}
                </p>
              </div>

              <span className="coming-badge">
                {isHindi ? "जल्द आ रहा है" : "Coming Soon"}
              </span>
            </Link>

            <Link href="/tools" className="feature-card">
              <div className="card-icon">🧮</div>

              <div>
                <h3>{isHindi ? "टूल्स" : "Tools"}</h3>

                <p>
                  {isHindi
                    ? "उपयोगी कैलकुलेटर और छात्र टूल्स जल्द उपलब्ध होंगे।"
                    : "Useful calculators and student tools will be available here."}
                </p>
              </div>

              <span className="coming-badge">
                {isHindi ? "जल्द आ रहा है" : "Coming Soon"}
              </span>
            </Link>

            <Link href="/scholarships" className="feature-card">
              <div className="card-icon">🎓</div>

              <div>
                <h3>{isHindi ? "छात्रवृत्तियाँ" : "Scholarships"}</h3>

                <p>
                  {isHindi
                    ? "छात्रवृत्ति के अवसर जल्द उपलब्ध होंगे।"
                    : "Discover scholarship opportunities for students."}
                </p>
              </div>

              <span className="coming-badge">
                {isHindi ? "जल्द आ रहा है" : "Coming Soon"}
              </span>
            </Link>

            <Link href="/career" className="feature-card">
              <div className="card-icon">💼</div>

              <div>
                <h3>{isHindi ? "करियर" : "Career"}</h3>

                <p>
                  {isHindi
                    ? "करियर संसाधन और अवसर जल्द उपलब्ध होंगे।"
                    : "Career resources and opportunities will come soon."}
                </p>
              </div>

              <span className="coming-badge">
                {isHindi ? "जल्द आ रहा है" : "Coming Soon"}
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Adyvio */}
      <section className="why-section">
        <div className="container why-content">
          <div>
            <span className="section-label">
              {isHindi ? "क्यों ADYVIO?" : "WHY ADYVIO?"}
            </span>

            <h2>
              {isHindi ? (
                <>
                  छात्रों को ध्यान में रखकर
                  <br />
                  बनाया गया।
                </>
              ) : (
                <>
                  Built around
                  <br />
                  students.
                </>
              )}
            </h2>

            <p>
              {isHindi
                ? "Adyvio एक ऐसा प्लेटफ़ॉर्म है जहाँ छात्र अकादमिक संसाधन खोज सकते हैं और भविष्य में टूल्स, परीक्षाएँ, छात्रवृत्तियाँ और करियर संसाधन भी एक ही जगह पा सकेंगे।"
                : "Adyvio is being built as a single platform where students can discover academic resources and, over time, access tools, exams, scholarships and career resources."}
            </p>
          </div>

          <div className="why-points">
            <div>
              <strong>01</strong>
              <span>
                {isHindi ? "आसानी से खोजें" : "Easy to discover"}
              </span>
            </div>

            <div>
              <strong>02</strong>
              <span>
                {isHindi ? "मोबाइल फ्रेंडली" : "Mobile friendly"}
              </span>
            </div>

            <div>
              <strong>03</strong>
              <span>
                {isHindi ? "छात्रों के लिए बनाया गया" : "Built for students"}
              </span>
            </div>

            <div>
              <strong>04</strong>
              <span>
                {isHindi ? "और संसाधन जल्द" : "More resources coming"}
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}