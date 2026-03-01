import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Salvage Corner - Bid on Salvage & Insurance Vehicles from US Auctions",
  description:
    "Browse 15,000+ salvage and insurance vehicles from IAAI auctions. Proxy bidding, multi-currency payments, and delivery to West Africa and beyond.",
  keywords:
    "salvage cars, auto auction, IAAI, insurance vehicles, proxy bidding, salvage auction, West Africa, Orange Money, MTN Money",
  authors: [{ name: "Salvage Corner" }],
  openGraph: {
    title: "Salvage Corner - Bid on Salvage & Insurance Vehicles",
    description:
      "Browse 15,000+ salvage and insurance vehicles. Set your max bid and we handle the rest.",
    type: "website",
    url: "https://salvagecorner.com",
    siteName: "Salvage Corner",
  },
  twitter: {
    card: "summary_large_image",
    title: "Salvage Corner - Bid on Salvage & Insurance Vehicles",
    description:
      "Browse 15,000+ salvage and insurance vehicles. Proxy bidding, multi-currency payments.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
