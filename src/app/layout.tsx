import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Adareta Mathakayak — Live in Concert",
    template: "%s | Adareta Mathakayak",
  },
  description:
    "Adareta Mathakayak Live in Concert — Discover the artist lineup, concert schedule, ticket tiers, and unforgettable musical moments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen antialiased selection:bg-[#d9a756]/30 selection:text-[#f8e5b8]">
        {children}
      </body>
    </html>
  );
}
