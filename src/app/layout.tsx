import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mahesh Wagh | Portfolio",
  description: "B.Tech ENTC student passionate about AI, Embedded Systems, and Web Development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${syne.variable} antialiased bg-background text-foreground bg-grid-pattern min-h-screen relative font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
