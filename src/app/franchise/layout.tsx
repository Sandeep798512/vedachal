import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Franchise Partnership Enquiry | VEDACHAL™",
  description:
    "Partner with Vedachal™ to bring India's premier Vedic pure-vegetarian culinary sanctuary, artisanal coffee pavilion, and molecular bar to your city.",
};

export default function FranchiseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
