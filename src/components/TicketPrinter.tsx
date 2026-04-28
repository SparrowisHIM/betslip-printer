import { AnimatePresence, motion } from "framer-motion";
import BettingPanel from "./BettingPanel";
import PrintedTicket from "./PrintedTicket";
import type { BetSlip, BetStatus } from "../types";

type TicketPrinterProps = {
  bet: BetSlip;
  status: BetStatus;
  onPlaceBet: () => void;
};

const ticketRevealHeight = 860;

const ledLabels: Record<BetStatus, string> = {
  idle: "READY",
  processing: "PROCESSING",
  accepted: "ACCEPTED",
  printing: "PRINTING",
  complete: "COMPLETE",
};

export default function TicketPrinter({
  bet,
  status,
  onPlaceBet,
}: TicketPrinterProps) {
  const active = status !== "idle";
  const processing = status === "processing";
  const printing = status === "printing";
  const accepted = status === "accepted";
  const complete = status === "complete";
  const ticketVisible = printing || complete;
  const ledLabel = ledLabels[status];

  return (
    <section className="relative mx-auto flex h-[min(860px,calc(100svh-0.75rem))] min-h-[760px] items-start justify-center overflow-visible pt-0 max-[760px]:min-h-[720px]">
      <motion.div
        className="pointer-events-none absolute left-1/2 top-16 h-28 w-[22rem] -translate-x-1/2 rounded-full bg-stake-cyan/8 blur-3xl"
        animate={{
          opacity: printing ? 0.5 : active ? 0.34 : 0.18,
          scale: printing ? 1.02 : 1,
          x: "-50%",
        }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />

      <div className="relative w-full max-w-[440px] origin-top scale-[1.12] max-[760px]:scale-[0.96]">
        <motion.div
          className="pointer-events-none absolute left-1/2 top-[88px] z-0 h-10 w-[58%] -translate-x-1/2 rounded-full bg-black/28 blur-xl"
          initial={false}
          animate={{
            opacity: ticketVisible ? (printing ? 0.26 : 0.18) : 0,
            x: "-50%",
            y: ticketVisible ? [0, 74, 168, 286] : 0,
            scaleX: ticketVisible ? [0.58, 0.76, 0.94, 1.06] : 0.58,
            scaleY: ticketVisible ? [0.42, 0.58, 0.76, 0.9] : 0.42,
          }}
          transition={
            ticketVisible
              ? { duration: printing ? 4.15 : 0.52, ease: [0.33, 1, 0.68, 1] }
              : { duration: 0.2 }
          }
        />

        <motion.div
          className="relative z-30 mx-auto h-[112px] w-[102%] overflow-visible"
          animate={{
            y: printing ? [0, -1, 1, 0] : 0,
            scaleX: printing ? [1, 1.002, 0.999, 1] : 1,
          }}
          transition={{
            y: { duration: 0.74, repeat: printing ? 4 : 0, ease: "easeInOut" },
            scaleX: { duration: 0.74, repeat: printing ? 4 : 0, ease: "easeInOut" },
          }}
          aria-label="Ticket printer module"
        >
          <div className="absolute inset-x-0 top-0 z-10 h-[98px] rounded-[15px] border border-white/10 bg-[linear-gradient(180deg,#315363_0%,#173342_48%,#081821_100%)] shadow-[0_22px_56px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-13px_24px_rgba(0,0,0,0.36)]" />
          <div className="absolute inset-x-9 top-1 z-20 h-px bg-white/10" />

          <div className="absolute inset-x-8 top-[19px] z-20 flex items-center justify-between">
            <div className="h-1.5 w-14 rounded-full bg-white/8 shadow-inner" />
            <motion.div
              className="absolute left-1/2 top-[-7px] flex h-[25px] w-[140px] -translate-x-1/2 items-center justify-center overflow-hidden rounded-[6px] border border-cyan-100/10 bg-[#02080d] shadow-[inset_0_2px_7px_rgba(0,0,0,0.9),inset_0_-1px_0_rgba(255,255,255,0.05)]"
              animate={{
                borderColor: accepted || complete
                  ? "rgba(132, 220, 184, 0.18)"
                  : active
                    ? "rgba(103, 232, 249, 0.13)"
                    : "rgba(186, 230, 253, 0.1)",
                boxShadow: active
                  ? "inset 0 2px 7px rgba(0,0,0,0.9), inset 0 -1px 0 rgba(255,255,255,0.05), 0 0 8px rgba(34,211,238,0.06)"
                  : "inset 0 2px 7px rgba(0,0,0,0.9), inset 0 -1px 0 rgba(255,255,255,0.05), 0 0 0 rgba(0,0,0,0)",
              }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
              aria-label={`Printer display: ${ledLabel}`}
            >
              <div className="pointer-events-none absolute inset-x-1 top-0 h-px bg-white/12" />
              <motion.span
                key={ledLabel}
                className="relative text-[9.5px] font-black uppercase leading-none tracking-[0.2em] [font-family:'Courier_New',monospace]"
                initial={{ opacity: 0, y: 2 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  color: accepted || complete
                    ? "rgb(137, 211, 177)"
                    : active
                      ? "rgb(106, 198, 212)"
                      : "rgb(125, 162, 174)",
                  textShadow: active
                    ? "0 0 5px rgba(34,211,238,0.22)"
                    : "0 0 4px rgba(125,162,174,0.16)",
                }}
                exit={{ opacity: 0, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                {ledLabel}
              </motion.span>
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent_42%,rgba(0,0,0,0.24)),repeating-linear-gradient(180deg,transparent_0,transparent_2px,rgba(255,255,255,0.025)_3px)]" />
            </motion.div>
            <motion.div
              className="h-2.5 w-2.5 rounded-full"
              animate={{
                backgroundColor:
                  processing || printing || accepted || complete
                    ? "oklch(0.79 0.14 214)"
                    : "rgba(255,255,255,0.2)",
                boxShadow:
                  processing || printing
                    ? "0 0 15px oklch(0.79 0.14 214 / 0.5)"
                    : "0 0 0 rgba(0,0,0,0)",
              }}
              transition={{ duration: 0.35 }}
            />
          </div>

          <div className="absolute inset-x-8 top-[47px] z-20 h-[37px] rounded-[10px] border border-black/50 bg-[linear-gradient(180deg,#010508_0%,#02080c_46%,#071922_100%)] shadow-[inset_0_6px_16px_rgba(0,0,0,0.96),inset_0_-1px_0_rgba(255,255,255,0.05)]">
            <motion.div
              className="mx-auto mt-[13px] h-2 w-[76%] rounded-full"
              animate={{
                backgroundColor: printing || complete
                  ? "oklch(0.79 0.14 214 / 0.34)"
                  : active
                    ? "oklch(0.79 0.14 214 / 0.18)"
                    : "rgba(0,0,0,0.62)",
                boxShadow: printing
                  ? "0 0 14px oklch(0.79 0.14 214 / 0.28)"
                  : active
                    ? "0 0 9px oklch(0.79 0.14 214 / 0.16)"
                    : "0 0 0 rgba(0,0,0,0)",
              }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="absolute left-1/2 top-[72px] z-[25] h-[28px] w-[78%] -translate-x-1/2 rounded-[10px] border border-black/55 bg-[linear-gradient(180deg,#02070b_0%,#06121a_52%,#102733_100%)] shadow-[inset_0_10px_18px_rgba(0,0,0,0.92),inset_0_-1px_0_rgba(255,255,255,0.07),0_1px_0_rgba(255,255,255,0.05)]" />
          <div className="absolute left-1/2 top-[80px] z-30 h-[16px] w-[70%] -translate-x-1/2 rounded-[7px] bg-[#010508] shadow-[inset_0_7px_10px_rgba(0,0,0,0.98),inset_0_-3px_8px_rgba(33,72,88,0.34)]" />

          <motion.div
            className="absolute left-1/2 top-[88px] z-[35] w-[70.8%] -translate-x-1/2 overflow-hidden"
            initial={false}
            animate={{
              height: complete
                ? ticketRevealHeight
                : printing
                ? [0, 2, 8, 42, 142, 320, ticketRevealHeight]
                : 0,
              x: "-50%",
            }}
            transition={
              complete
                ? { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
                : printing
                ? {
                    duration: 4.15,
                    times: [0, 0.08, 0.16, 0.32, 0.58, 0.82, 1],
                    ease: [0.33, 1, 0.68, 1],
                  }
                : { duration: 0.18, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <motion.div
              className="origin-top"
              initial={false}
              animate={{
                y: complete ? 0 : printing ? [0, 0, -1, 0, 2, 0] : 0,
                scaleY: complete ? 1 : printing ? [1, 1.002, 0.999, 1.001, 1] : 1,
              }}
              transition={{
                duration: complete ? 0.22 : printing ? 4.15 : 0.18,
                ease: [0.33, 1, 0.68, 1],
              }}
            >
              <PrintedTicket bet={bet} />
            </motion.div>
          </motion.div>

          <div className="absolute left-1/2 top-[88px] z-[45] h-[12px] w-[79%] -translate-x-1/2 rounded-b-[8px] border-x border-b border-white/8 bg-[linear-gradient(180deg,#15313d_0%,#0b1b24_62%,#050b10_100%)] shadow-[0_3px_7px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.13)]" />
          <div className="absolute left-1/2 top-[89px] z-50 h-px w-[68%] -translate-x-1/2 bg-cyan-100/16" />
          <div className="pointer-events-none absolute left-1/2 top-[97px] z-50 h-[5px] w-[65%] -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,rgba(0,0,0,0.14),rgba(0,0,0,0.055)_58%,transparent)] blur-[0.6px]" />
        </motion.div>

        <AnimatePresence>
          {status !== "accepted" ? (
            <motion.div
              className="absolute left-[calc(100%+2.25rem)] top-[22px] z-50 w-[11rem] max-[760px]:left-1/2 max-[760px]:top-[-58px] max-[760px]:w-[min(17rem,78vw)] max-[760px]:-translate-x-1/2"
              initial={{ opacity: 0, y: -4, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <BettingPanel status={status} onPlaceBet={onPlaceBet} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
