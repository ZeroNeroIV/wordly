import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wordly",
  description: "A word guessing game",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
