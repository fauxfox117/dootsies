import { Host_Grotesk, DM_Mono, Special_Elite } from "next/font/google";
import Script from "next/script";

import ClientLayout from "@/client-layout";
import { pageMetadata, RESTAURANT, SITE_URL } from "@/lib/site";

import "./globals.css";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host-grotesk",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
});

const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-special-elite",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: "Dootsie's | Italian Restaurant in Greenville, SC",
    description:
      "Dootsie's is an Italian restaurant in West Greenville, SC, serving pasta, appetizers, and sweets.",
    path: "/",
    image: "/home/home-1.jpg",
  }),
  robots: process.env.SITE_ENV === "staging"
    ? { index: false, follow: true }
    : { index: true, follow: true },
  icons: { icon: "/favicon.png" },
};

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: RESTAURANT.name,
  url: SITE_URL,
  telephone: RESTAURANT.telephone,
  servesCuisine: "Italian",
  address: {
    "@type": "PostalAddress",
    ...RESTAURANT.address,
  },
  openingHoursSpecification: RESTAURANT.hours.map(({ days, opens, closes }) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: days.map((day) => `https://schema.org/${day}`),
    opens,
    closes,
  })),
  hasMenu: `${SITE_URL}/menu`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${hostGrotesk.variable} ${dmMono.variable} ${specialElite.variable}`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(restaurantSchema).replace(/</g, "\\u003c"),
          }}
        />
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-MZGEKKV2ZJ"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-MZGEKKV2ZJ');
          `}
        </Script>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
