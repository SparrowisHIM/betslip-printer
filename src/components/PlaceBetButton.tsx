import { Loader2, Printer, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";
import type { BetStatus } from "../types";

type PlaceBetButtonProps = {
  status: BetStatus;
  onClick: () => void;
};

const labels: Record<BetStatus, string> = {
  idle: "Place Bet",
  processing: "Placing Bet",
  printing: "Issuing Ticket",
  accepted: "Replay",
};

export default function PlaceBetButton({ status, onClick }: PlaceBetButtonProps) {
  const busy = status === "processing" || status === "printing";
  const completed = status === "accepted";
  const disabled = busy;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`relative flex h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-[8px] px-5 text-base font-black transition ${
        completed
          ? "bg-white/10 text-white shadow-none ring-1 ring-white/10 hover:bg-white/14"
          : "bg-stake-cyan text-ink-950 shadow-[0_18px_44px_oklch(0.79_0.14_214_/_0.22),inset_0_1px_0_rgba(255,255,255,0.42)] hover:bg-cyan-300 disabled:cursor-wait disabled:bg-stake-cyan/55"
      }`}
      whileHover={disabled ? undefined : { y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.965 }}
      animate={busy ? { scale: 0.985 } : { scale: 1 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
    >
      {!completed ? (
        <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/55" />
      ) : null}
      {status === "processing" ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : status === "accepted" ? (
        <RotateCcw className="h-5 w-5" />
      ) : (
        <Printer className="h-5 w-5" />
      )}
      {labels[status]}
    </motion.button>
  );
}
