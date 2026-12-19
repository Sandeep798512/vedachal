import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Space — Gwalior Flagship | VEDACHAL™",
  description:
    "Step inside Vedachal Gwalior: carved Maa Annapurna sandstone reliefs, the copper & brass coffee pavilion, grand dining colonnade, and backlit onyx molecular bar.",
};

export default function OurSpaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
