import type { Metadata } from "next";
import { Playfair_Display, Source_Serif_4, Inter, Anton, UnifrakturCook, IM_Fell_English_SC, Old_Standard_TT } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  style: ["normal", "italic"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const fraktur = UnifrakturCook({ variable: "--font-unifraktur", subsets: ["latin"], weight: "700" });
const fell = IM_Fell_English_SC({ variable: "--font-fell-sc", subsets: ["latin"], weight: "400" });

const oldStd = Old_Standard_TT({ variable: "--font-oldstd-tt", subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"] });

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const title = "Deylore — A newspaper that is yours";
const description =
  "A personalised newspaper, written for you every morning. Read it online, or have it printed and delivered to your door.";

export const metadata: Metadata = {
  // Absolute base for the social-card image. Set NEXT_PUBLIC_SITE_URL to your real domain in production.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, siteName: "Deylore", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${sourceSerif.variable} ${inter.variable} ${anton.variable} ${fraktur.variable} ${fell.variable} ${oldStd.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
