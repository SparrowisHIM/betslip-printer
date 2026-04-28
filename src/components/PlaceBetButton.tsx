import { Loader2, Printer, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";
import type { BetStatus } from "../types";

type PlaceBetButtonProps = {
  status: BetStatus;
  onClick: () => void;
};

const labels: Record<BetStatus, string> = {
  idle: "Place Bet",
  processing: "Processing",
  accepted: "Processing",
  printing: "Issuing Slip",
  complete: "REBET",
};

export default function PlaceBetButton({ status, onClick }: PlaceBetButtonProps) {
  const busy =
    status === "processing" || status === "accepted" || status === "printing";
  const completed = status === "complete";
  const disabled = busy;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`relative flex h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-[7px] px-3 text-[12px] font-black uppercase tracking-[0.08em] transition ${
        disabled
          ? "cursor-wait border border-cyan-100/8 bg-[#102a35]/72 text-[#84a8b4] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
          : completed
            ? "border border-white/10 bg-white/8 text-white/82 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:bg-white/12"
            : "border border-cyan-100/16 bg-[#163948] text-[#9eddeb] shadow-[0_10px_24px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.12)] hover:bg-[#1b4658]"
      }`}
      whileHover={disabled ? undefined : { y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.94, y: 1 }}
      animate={busy ? { scale: 0.975 } : { scale: 1 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
    >
      {!disabled ? (
        <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/20" />
      ) : null}
      {status === "processing" ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : status === "complete" ? (
        <RotateCcw className="h-4 w-4" />
      ) : (
        <Printer className="h-4 w-4" />
      )}
      <span className="truncate">{labels[status]}</span>
    </motion.button>
  );
}
