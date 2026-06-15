import type { Metadata, Viewport } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Prime Edge Interiors & Construction",
    template: "%s | Prime Edge Interiors & Construction"
  },
  description: "Prime Edge Interiors & Construction delivers premium interior design, residential construction, commercial construction, and renovation services. Building spaces that inspire.",
  keywords: ["Construction Company", "Interior Design Company", "Building Contractors", "Residential Construction", "Commercial Construction", "Interior Renovation", "Luxury Interior Design", "Prime Edge Interiors"],
  authors: [{ name: "Prime Edge Interiors & Construction" }],
  creator: "Prime Edge Interiors & Construction",
  publisher: "Prime Edge Interiors & Construction",
  metadataBase: new URL("https://primeedgeinteriors.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://primeedgeinteriors.com",
    title: "Prime Edge Interiors & Construction",
    description: "Prime Edge Interiors & Construction delivers premium interior design, residential construction, commercial construction, and renovation services. Building spaces that inspire.",
    siteName: "Prime Edge Interiors & Construction",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prime Edge Interiors & Construction",
    description: "Prime Edge Interiors & Construction delivers premium interior design, residential construction, commercial construction, and renovation services. Building spaces that inspire.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${inter.variable} antialiased bg-background text-text`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Prime Edge Interiors & Construction",
              "url": "https://primeedgeinteriors.com",
              "description": "Premium interior design, residential construction, commercial construction, and renovation services.",
              "email": "info@primeedgeinteriors.com",
              "telephone": "+1-510-753-2900",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "1420 Harbor Bay Parkway, Suite 300",
                "addressLocality": "Alameda",
                "addressRegion": "CA",
                "postalCode": "94502",
                "addressCountry": "US"
              },
              "sameAs": []
            })
          }}
        />
        <NavBar />
        <main className="min-h-screen w-full overflow-x-hidden pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
