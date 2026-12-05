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

// Social platforms need an absolute image URL. Use the real domain when it is known: NEXT_PUBLIC_SITE_URL wins,
// then Vercel's own production/preview hostnames, and only then localhost (local development).
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

const title = "Deylore - A newspaper that is yours";
const description =
  "A personalised newspaper, written for you every morning. Read it online, or have it printed and delivered to your door.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
