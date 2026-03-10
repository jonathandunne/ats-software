import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "HireFlow ATS",
  description: "Simple ATS SaaS MVP for recruiters and candidates.",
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
