import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Apex Global School | The Pinnacle of Modern Academic Luxury",
  description: "Experience excellence at Apex Global School. A high-end, cinematic educational portal offering world-class facilities, 360° virtual tours, and visionary leadership programs.",
  keywords: ["Apex Global School", "luxury education", "boarding school", "virtual tour", "academic excellence"],
  openGraph: {
    title: "Apex Global School | Modern Academic Luxury",
    description: "Nurturing Visionaries, Crafting Legacies.",
    url: "https://apexglobal.edu",
    siteName: "Apex Global",
    images: [{ url: "/og-image.jpg" }],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
