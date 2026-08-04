import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SavedProvider } from "@/context/SavedContext";
import { OpportunityProvider } from "@/context/OpportunityContext";
import ThemeProvider from "@/components/providers/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "KaarYab Afghanistan",
  description:
    "A modern opportunity finder platform for Afghan youth to discover jobs, internships, scholarships, courses, and remote work.",
  keywords: [
    "Afghanistan",
    "Jobs",
    "Scholarships",
    "Internships",
    "Remote Work",
    "Next.js",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white transition-colors duration-300`}
      >
        <ThemeProvider>
  <OpportunityProvider>
    <SavedProvider>
      <Navbar />

      <main className="min-h-screen">
        {children}
      </main>

      <Footer />
    </SavedProvider>
  </OpportunityProvider>
</ThemeProvider>
      </body>
    </html>
  );
}