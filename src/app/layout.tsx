import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { HeaderDock } from "@/components/layout/HeaderDock";
import { ReservationModal } from "@/components/layout/ReservationModal";
import { SplashGate } from "@/components/layout/SplashGate";
import { WaitlistModal } from "@/components/layout/WaitlistModal";
import { VedachalProvider } from "@/context/VedachalContext";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "VEDACHAL™ — Premium Vegetarian Cuisine | Gwalior",
  description:
    "A culinary journey inspired by our roots. Pure vegetarian heritage dining, artisanal brass-cup coffee, and molecular craft mocktails in Gwalior.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${cinzel.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#070506] text-[#f4ece1]">
        <VedachalProvider>
          <SplashGate />
          <HeaderDock />
          <main className="flex-1">{children}</main>
          <Footer />
          <ReservationModal />
          <WaitlistModal />
        </VedachalProvider>
      </body>
    </html>
  );
}
