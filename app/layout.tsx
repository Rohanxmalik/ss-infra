import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SS Infra Developers | Premium Real Estate in Lucknow",
  description:
    "SS Infra Developers — Lucknow's trusted name in premium residential and commercial real estate. Building dreams, creating legacies since 2009.",
  keywords: "real estate Lucknow, property Lucknow, SS Infra, apartments Gomti Nagar, villas Lucknow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
