import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeContext";
import type { Metadata } from "next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "IZPE | Institute for Zero-Point Energy",
  description: "The official academic database of the Institute for Zero-Point Energy (IZPE). Explore the physics of quantum vacuum fluctuations, the Casimir Effect, and the scientific realities behind zero-point energy claims.",
  keywords: [
    "Zero-Point Energy",
    "ZPE",
    "IZPE",
    "Quantum Vacuum Fluctuations",
    "Casimir Effect",
    "Quantum Electrodynamics",
    "Alternative Energy Physics",
    "Thermodynamics",
    "Quantum Field Theory",
    "Academic Energy Vetting"
  ],
  authors: [{ name: "Institute for Zero-Point Energy (IZPE)", url: "https://izpe.com" }],
  creator: "Institute for Zero-Point Energy (IZPE)",
  publisher: "Institute for Zero-Point Energy (IZPE)",
  metadataBase: new URL("https://izpe.com"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon-quantum.jpg", type: "image/jpeg" }
    ],
    shortcut: "/favicon-quantum.jpg",
    apple: "/favicon-quantum.jpg"
  },
  openGraph: {
    title: "IZPE | Institute for Zero-Point Energy",
    description: "The official educational resource of the Institute for Zero-Point Energy (IZPE). Explore real quantum vacuum fluctuations, Casimir force calculations, and rigorous scientific vetting of free-energy myths.",
    url: "https://izpe.com",
    siteName: "IZPE Portal",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "IZPE - Institute for Zero-Point Energy Quantum Field Analysis",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IZPE | Institute for Zero-Point Energy",
    description: "Discover the physical constants, vacuum mechanics, and academic research behind quantum field dynamics with the Institute for Zero-Point Energy (IZPE).",
    images: ["/og-image.jpg"],
    creator: "@izpe_org",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
      style={{ colorScheme: "dark" }}
    >
      <body className="bg-slate-950 text-slate-100 min-h-screen antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
