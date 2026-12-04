import { Host_Grotesk, DM_Mono, Special_Elite } from "next/font/google";
import Script from "next/script";

import ClientLayout from "@/client-layout";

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
  title: "Dootsie's | Greenville, SC ",
  description: "Dootsie's",
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${hostGrotesk.variable} ${dmMono.variable} ${specialElite.variable}`}
      >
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
