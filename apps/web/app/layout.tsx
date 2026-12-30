import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Momken Passwords",
  description: "A private, calm home for your digital credentials.",
  applicationName: "Momken Passwords",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
