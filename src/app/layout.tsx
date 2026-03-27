import type { Metadata } from "next";
import "reactflow/dist/style.css";

import "./globals.css";

export const metadata: Metadata = {
  title: "ProcessPad",
  description: "Lightweight visual business process mapper.",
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
