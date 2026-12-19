"use client";

import dynamic from "next/dynamic";
import { MotionConfig } from "framer-motion";
import { useVedachal } from "@/context/VedachalContext";

const LiquidSilkCanvas = dynamic(
  () =>
    import("@/components/ui/LiquidSilkCanvas").then(
      (mod) => mod.LiquidSilkCanvas
    ),
  { ssr: false }
);

const ReservationModal = dynamic(
  () =>
    import("@/components/layout/ReservationModal").then(
      (mod) => mod.ReservationModal
    ),
  { ssr: false }
);

const WaitlistModal = dynamic(
  () =>
    import("@/components/layout/WaitlistModal").then(
      (mod) => mod.WaitlistModal
    ),
  { ssr: false }
);

export function ClientProvidersShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const { reservationOpen, waitlistOpen } = useVedachal();

  return (
    <MotionConfig reducedMotion="user">
      <LiquidSilkCanvas />
      {children}
      {reservationOpen ? <ReservationModal /> : null}
      {waitlistOpen ? <WaitlistModal /> : null}
    </MotionConfig>
  );
}
