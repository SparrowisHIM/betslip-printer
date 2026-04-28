import { motion } from "framer-motion";
import PlaceBetButton from "./PlaceBetButton";
import type { BetStatus } from "../types";

type BettingPanelProps = {
  status: BetStatus;
  onPlaceBet: () => void;
};

export default function BettingPanel({
  status,
  onPlaceBet,
}: BettingPanelProps) {
  const locked = status !== "idle";

  return (
    <motion.section
      className="relative z-50 mx-auto w-full rounded-[8px] border border-cyan-100/10 bg-[#071821]/72 p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.28)] backdrop-blur-xl"
      initial={{ opacity: 0, y: 10 }}
      animate={{
        opacity: locked ? 0.72 : 0.92,
        y: 0,
        scale: locked ? 0.98 : 1,
      }}
      transition={{ delay: 0.08, duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Bet placement controls"
    >
      <PlaceBetButton
        status={status}
        onClick={onPlaceBet}
      />
    </motion.section>
  );
}
