import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaxAppeal — Property Tax Assessment Appeal Toolkit",
  description: "35% of property assessments have errors. Free analysis + professional appeal letters with state-specific legal citations. Save $1,000-$3,000/year on property taxes.",
  openGraph: {
    title: "TaxAppeal — Stop Overpaying Property Taxes",
    description: "Free assessment analysis. Professional appeal letters for $14.99 (lawyers charge $300+). All 50 states covered.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
