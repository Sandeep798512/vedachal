import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VIP Launch Waitlist — Gwalior | VEDACHAL™",
  description:
    "Claim your VIP priority pass for Vedachal Gwalior's inaugural opening, private tasting previews, and founding patron seating.",
};

export default function WaitlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
