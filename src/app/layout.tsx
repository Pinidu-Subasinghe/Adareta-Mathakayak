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
    <html lang="en" data-scroll-behavior="smooth" className={isiIndee.variable}>
      <body className="min-h-screen bg-[#fff9fb] text-[#321220] antialiased selection:bg-[#f9a8d4]/45 selection:text-[#6d1130]">
        {children}
      </body>
    </html>
  );
}
