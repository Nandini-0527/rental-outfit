import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rental Outfits",
  description: "Rent outfits from people near you",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
