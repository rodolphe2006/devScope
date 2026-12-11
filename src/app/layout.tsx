import type { Metadata } from "next";
import { Comfortaa, Inter } from "next/font/google";
import Navbar from "@/components/Navbar/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DevScope | GitHub Profile Analytics",
    template: "%s | DevScope",
  },
  icons: {
    icon: "./icon.png",
  },
  description:
    "Explore GitHub profiles, repositories, contributions, and developer activity with DevScope.",

  keywords: [
    "GitHub",
    "developer analytics",
    "repositories",
    "open source",
    "developers",
  ],

  authors: [
    {
      name: "Rodolphe Bahati",
    },
  ],

  openGraph: {
    title: "DevScope | GitHub Profile Analytics",
    description:
      "Analyze GitHub profiles, repositories, and developer activity.",
    type: "website",
    siteName: "DevScope",
  },

  twitter: {
    card: "summary_large_image",
    title: "DevScope | GitHub Profile Analytics",
    description: "Explore GitHub developers and repositories.",
  },
};

const lato = Comfortaa({
  subsets: ["latin"],
  variable: "--main-font",
  weight: ["400", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--second-font",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${lato.variable} ${inter.variable}`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
