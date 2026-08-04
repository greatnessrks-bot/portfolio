import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Greatness Ahamefule — Fullstack Developer",
  description:
    "I build fast, reliable web apps for clients who need real results.",
  metadataBase: new URL("https://greatnessrks-portfolio.vercel.app"),
  openGraph: {
    title: "Greatness Ahamefule — Fullstack Developer",
    description:
      "I build fast, reliable web apps for clients who need real results.",
    images: ["/og-image.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Greatness Ahamefule — Fullstack Developer",
    description:
      "I build fast, reliable web apps for clients who need real results.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}