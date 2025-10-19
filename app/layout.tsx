import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NutriPulse",
  description: "Adaptive nutrition insights and recommendations."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-blush to-white">
        <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 pb-12 pt-8">
          {children}
        </div>
      </body>
    </html>
  );
}
