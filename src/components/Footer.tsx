import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            Adyvio
          </Link>

          <p>
            Everything students need, in one place.
          </p>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>

          <Link href="/">Home</Link>
          <Link href="/academics">Academics</Link>
          <Link href="/exams">Exams</Link>
          <Link href="/tools">Tools</Link>
        </div>

        <div className="footer-column">
          <h3>Coming Soon</h3>

          <Link href="/scholarships">Scholarships</Link>
          <Link href="/career">Career</Link>
        </div>

        <div className="footer-column">
          <h3>Connect</h3>

          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube
          </a>

          <a
            href="https://www.whatsapp.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>

          <a
            href="https://www.instagram.com/adityaydv073/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Adyvio. All rights reserved.</p>

        <a
          href="https://www.instagram.com/adityaydv073/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Designed &amp; Built by Aditya Kumar
        </a>
      </div>
    </footer>
  );
}