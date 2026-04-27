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
      className="relative z-50 mx-auto w-full rounded-[8px] border border-white/8 bg-ink-900/62 p-2 shadow-panel backdrop-blur-xl"
      initial={{ opacity: 0, y: 18 }}
      animate={{
        opacity: locked ? 0.82 : 1,
        y: 0,
        scale: locked ? 0.985 : 1,
      }}
      transition={{ delay: 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Bet placement controls"
    >
      <PlaceBetButton
        status={status}
        onClick={onPlaceBet}
      />
    </motion.section>
  );
}
