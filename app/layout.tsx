import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mudasir Murtaza | AI Project Manager & Technical Operations",
  description:
    "Technical Operations & ITPM for the AI Era. CS graduate and Microsoft Gold Ambassador specializing in scaling AI-SaaS operations, Agile leadership, and cross-functional team management.",
  keywords:
    "AI Project Management, SaaS Operations, ITPM, Agile, Scrum, Microsoft Gold Student Ambassador, Technical Operations, Karachi",
  openGraph: {
    title: "Mudasir Murtaza | AI PM & Technical Operations",
    description:
      "CS Graduate & Microsoft Gold Ambassador. Specializing in AI-SaaS operations and technical project management.",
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
      <body
        className={`${inter.variable} ${geistMono.variable} antialiased bg-stone-50`}
        suppressHydrationWarning
      >
        <NextTopLoader color="#b45309" showSpinner={false} height={2} />
        {children}
      </body>
    </html>
  );
}
