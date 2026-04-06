import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SAT Prep — Learn, Practice, Succeed",
  description:
    "The most effective way to prepare for the Digital SAT. Structured lessons, adaptive practice, full timed tests, and AI-powered tutoring.",
  openGraph: {
    title: "SAT Prep — Learn, Practice, Succeed",
    description:
      "Structured lessons, adaptive practice, full timed tests, and AI-powered tutoring.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased bg-gray-50`}>
        {children}
      </body>
    </html>
  );
}
