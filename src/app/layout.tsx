import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { AudioPlayer } from "@/components/ui/AudioPlayer";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anton",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const title = "Nurielle Creatives | Brand Strategy, Social Media & Content";
const description =
  "Nurielle Creatives helps brands clarify their message, manage their social media, and create content people want to follow.";

export const metadata: Metadata = {
  metadataBase: new URL("https://kimberly-chege.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "Nurielle Creatives",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen bg-bg text-text font-body overflow-x-hidden">
        <CustomCursor />
        <AudioPlayer />
        {children}
      </body>
    </html>
  );
}
