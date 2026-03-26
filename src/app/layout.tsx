import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wipe — Clear Your Mind, Reset Your Thoughts",
  description:
    "Wipe is an AI mental reset app. Dump your thoughts, process emotions, and regain clarity. Whenever you feel overwhelmed, stressed, or stuck — Wipe helps you think clearly and move forward.",
  keywords: ["mental reset", "AI", "clear your mind", "overthinking", "stress relief", "thought organizer", "mental clarity", "emotional processing", "decision making", "brain dump"],
  openGraph: {
    title: "Wipe — Clear Your Mind, Reset Your Thoughts",
    description:
      "Your mind gets full. Wipe clears it. Dump your thoughts, process emotions, and regain mental clarity with AI.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wipe — Clear Your Mind, Reset Your Thoughts",
    description:
      "Your mind gets full. Wipe clears it. An AI mental reset app for when you feel overwhelmed, stressed, or stuck thinking.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
