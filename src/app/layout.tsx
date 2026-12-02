import type { Metadata } from "next";
import "./compiled-tailwind.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "M&K Seed Global | Professional Expertise. Global Delivery.",
  description:
    "A global delivery partner providing specialised legal and business support services with a focus on quality, efficiency and scale.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col font-sans text-[#032635] bg-[#f4efe2] selection:bg-[#b4dff7] selection:text-[#032635]">
        <Navbar />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
