import type { Metadata } from "next";
import "./compiled-tailwind.css";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "LegalEase Solutions | A Legal Solutions Provider Combining AI & Attorney Oversight",
  description:
    "LegalEase Solutions handles high-volume, time-intensive legal work across the contract lifecycle, legal operations, litigation, and legal technology implementation. Combining AI with attorney oversight.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col font-sans text-slate-900 bg-white selection:bg-[#f7941d] selection:text-white">
        <AnnouncementBar />
        <Navbar />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
