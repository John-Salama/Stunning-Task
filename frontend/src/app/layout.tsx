import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Stunning - Transform Your Website Ideas",
  description:
    "Turn your rough website idea into a clear, actionable prompt. AI-powered prompt enhancement for building better websites.",
  keywords: [
    "website builder",
    "AI",
    "prompt enhancement",
    "web design",
    "idea to website",
  ],
  authors: [{ name: "Stunning" }],
  openGraph: {
    title: "Stunning - Transform Your Website Ideas",
    description:
      "Turn your rough website idea into a clear, actionable prompt.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
