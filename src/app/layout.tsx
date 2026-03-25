import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adnan Qureshi — Technical Lead & Solutions Architect",
  description:
    "Technical Lead & Solutions Architect with 5+ years of experience. Reduced AWS costs by 53%, scaled systems to 200K+ users. Available for consulting.",
  keywords: [
    "Technical Lead",
    "Solutions Architect",
    "AWS",
    "Cloud Architecture",
    "Microservices",
    "DevOps",
    "Node.js",
    "Backend Engineer",
    "Consulting",
    "Cost Optimization",
  ],
  authors: [{ name: "Adnan Qureshi" }],
  openGraph: {
    title: "Adnan Qureshi — Technical Lead & Solutions Architect",
    description:
      "I cut AWS bills by 53%, scale systems to 200K+ users, and deploy production-grade solutions. Available for consulting.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
