import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://adyvioo.web.app"),

  title: {
    default: "Adyvio — Student Resources, PYQs, Exams & More",
    template: "%s | Adyvio",
  },

  description:
    "Adyvio helps students find previous year question papers, academic resources, exams, tools, scholarships and career opportunities.",

  keywords: [
    "Adyvio",
    "student resources",
    "previous year question papers",
    "PYQ",
    "question papers",
    "DU PYQ",
    "DU question papers",
    "Delhi University PYQ",
    "college question papers",
    "academic resources",
  ],

  authors: [{ name: "Adyvio" }],
  creator: "Adyvio",
  publisher: "Adyvio",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://adyvioo.web.app",
    siteName: "Adyvio",
    title: "Adyvio — Student Resources, PYQs, Exams & More",
    description:
      "Find previous year question papers, academic resources, exams, tools, scholarships and career opportunities on Adyvio.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Adyvio — Student Resources, PYQs, Exams & More",
    description:
      "A student platform for PYQs, academic resources, exams, tools, scholarships and career opportunities.",
  },

  alternates: {
    canonical: "https://adyvioo.web.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <Header />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}