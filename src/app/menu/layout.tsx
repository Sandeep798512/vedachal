import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Interactive Menu | VEDACHAL™ Gwalior",
  description:
    "Explore Vedachal's pure vegetarian Vedic starters, royal kansa thalis, single-estate hammered brass espresso, molecular mocktails, and royal mithai.",
};

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
