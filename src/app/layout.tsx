import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  title: {
    default: "Adyvio — Everything Students Need",
    template: "%s | Adyvio",
  },
  description:
    "Adyvio is a student platform for academic resources, exams, tools, scholarships and career opportunities.",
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