import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const isiIndee = localFont({
  src: "./fonts/isiindee.ttf",
  variable: "--font-isi-indee",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Adareta Mathakayak — Live in Concert",
    template: "%s | Adareta Mathakayak",
  },
  description:
    "Adareta Mathakayak (ආදරේට මතකයක්) Live in Concert — Official concert website featuring date & time, live countdown, artist lineup, ticket prices on Tickets Ministry, and venue details.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${isiIndee.variable}`}>
      <body className="min-h-screen antialiased selection:bg-[#d9a756]/30 selection:text-[#f8e5b8]">
        {children}
      </body>
    </html>
  );
}
