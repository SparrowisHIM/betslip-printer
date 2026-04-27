import { AnimatePresence, motion } from "framer-motion";
import BettingPanel from "./BettingPanel";
import PrintedTicket from "./PrintedTicket";
import type { BetSlip, BetStatus } from "../types";

type TicketPrinterProps = {
  bet: BetSlip;
  status: BetStatus;
  onPlaceBet: () => void;
  onReset: () => void;
};

const fullTicketHeight = 492;

export default function TicketPrinter({
  bet,
  status,
  onPlaceBet,
  onReset,
}: TicketPrinterProps) {
  const active = status !== "idle";
  const processing = status === "processing";
  const printing = status === "printing";
  const accepted = status === "accepted";
  const ticketVisible = printing || accepted;

  return (
    <section className="relative mx-auto flex h-[min(690px,calc(100svh-2.5rem))] min-h-[610px] items-start justify-center overflow-visible pt-12">
      <motion.div
        className="pointer-events-none absolute left-1/2 top-20 h-32 w-[24rem] -translate-x-1/2 rounded-full bg-stake-cyan/10 blur-3xl"
        animate={{
          opacity: printing ? 0.68 : active ? 0.44 : 0.22,
          scale: printing ? 1.04 : 1,
          x: "-50%",
        }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      />

      <div className="relative w-full max-w-[440px]">
        <motion.div
          className="pointer-events-none absolute left-1/2 top-[82px] z-0 h-12 w-[62%] -translate-x-1/2 rounded-full bg-black/45 blur-2xl"
          initial={false}
          animate={{
            opacity: ticketVisible ? (printing ? 0.42 : 0.28) : 0,
            x: "-50%",
            y: ticketVisible ? [0, 80, 176, 300] : 0,
            scaleX: ticketVisible ? [0.62, 0.78, 0.98, 1.14] : 0.62,
            scaleY: ticketVisible ? [0.48, 0.68, 0.84, 0.96] : 0.48,
          }}
          transition={
            ticketVisible
              ? { duration: printing ? 3.35 : 0.52, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0.2 }
          }
        />

        <motion.div
          className="relative z-30 mx-auto h-[92px] w-[82%] overflow-visible"
          animate={{
            y: printing ? [0, -1, 1, 0] : 0,
            scaleX: printing ? [1, 1.003, 0.999, 1] : 1,
          }}
          transition={{
            y: { duration: 0.66, repeat: printing ? 4 : 0, ease: "easeInOut" },
            scaleX: { duration: 0.66, repeat: printing ? 4 : 0, ease: "easeInOut" },
          }}
          aria-label="Ticket printer module"
        >
          <div className="absolute inset-x-0 top-0 z-10 h-[76px] rounded-[10px] border border-white/10 bg-gradient-to-b from-[#345a6b] via-[#183847] to-[#08151d] shadow-[0_24px_62px_rgba(0,0,0,0.54)]" />
          <div className="absolute inset-x-5 top-1 z-20 h-px bg-white/12" />

          <div className="absolute inset-x-7 top-4 z-20 flex items-center justify-between">
            <div className="h-1.5 w-14 rounded-full bg-white/10 shadow-inner" />
            <motion.div
              className="h-2.5 w-2.5 rounded-full"
              animate={{
                backgroundColor:
                  processing || printing || accepted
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

          <div className="absolute inset-x-7 top-[38px] z-20 h-[36px] rounded-[8px] border border-black/45 bg-[linear-gradient(180deg,#010508_0%,#02080c_42%,#071a22_100%)] shadow-[inset_0_4px_13px_rgba(0,0,0,0.96),inset_0_-1px_0_rgba(255,255,255,0.05)]">
            <motion.div
              className="mx-auto mt-[12px] h-2 w-[78%] rounded-full"
              animate={{
                backgroundColor: printing
                  ? "oklch(0.79 0.14 214 / 0.42)"
                  : active
                    ? "oklch(0.79 0.14 214 / 0.22)"
                    : "rgba(0,0,0,0.62)",
                boxShadow: printing
                  ? "0 0 20px oklch(0.79 0.14 214 / 0.42)"
                  : active
                    ? "0 0 12px oklch(0.79 0.14 214 / 0.22)"
                    : "0 0 0 rgba(0,0,0,0)",
              }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <motion.div
            className="absolute left-1/2 top-[62px] z-40 w-[90%] -translate-x-1/2 overflow-hidden"
            initial={false}
            animate={{
              height: accepted
                ? [fullTicketHeight, fullTicketHeight + 6, fullTicketHeight]
                : printing
                  ? [0, 3, 10, 72, 226, 386, fullTicketHeight]
                  : 0,
              x: "-50%",
            }}
            transition={
              accepted
                ? { duration: 0.58, ease: [0.22, 1, 0.36, 1] }
                : printing
                  ? {
                      duration: 3.35,
                      times: [0, 0.07, 0.14, 0.3, 0.62, 0.87, 1],
                      ease: [0.42, 0, 0.18, 1],
                    }
                  : { duration: 0.18, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <motion.div
              className="origin-top"
              initial={false}
              animate={{
                y: accepted ? [0, 4, 0] : printing ? [0, -2, 0, -1, 0] : 0,
                scaleY: accepted
                  ? [1, 1.003, 1]
                  : printing
                    ? [1, 1.004, 0.998, 1.002, 1]
                    : 1,
              }}
              transition={{
                duration: accepted ? 0.58 : 3.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <PrintedTicket bet={bet} status={status} />
            </motion.div>
          </motion.div>

          <div className="absolute left-1/2 top-[63px] z-30 h-[16px] w-[82%] -translate-x-1/2 rounded-b-[8px] border-x border-b border-white/8 bg-[linear-gradient(180deg,#102833_0%,#07151d_58%,#03080c_100%)] shadow-[0_7px_12px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.12)]" />
          <div className="absolute left-1/2 top-[64px] z-30 h-px w-[74%] -translate-x-1/2 bg-cyan-100/20" />
          <div className="pointer-events-none absolute left-1/2 top-[76px] z-50 h-2 w-[72%] -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,rgba(0,0,0,0.22),rgba(0,0,0,0.07)_58%,transparent)] blur-[1px]" />
        </motion.div>

        <AnimatePresence>
          {(status === "idle" || status === "processing") ? (
            <motion.div
              className="absolute left-1/2 top-[124px] z-50 w-[min(20rem,80vw)]"
              initial={{ opacity: 0, x: "-50%", y: -4, scale: 0.98 }}
              animate={{ opacity: 1, x: "-50%", y: 0, scale: 1 }}
              exit={{ opacity: 0, x: "-50%", y: 10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <BettingPanel status={status} onPlaceBet={onPlaceBet} />
            </motion.div>
          ) : null}
        </AnimatePresence>

        <AnimatePresence>
          {accepted ? (
            <motion.div
              className="absolute left-1/2 top-[622px] z-50 w-[min(12rem,60vw)]"
              initial={{ opacity: 0, x: "-50%", y: -6, scale: 0.98 }}
              animate={{ opacity: 1, x: "-50%", y: 0, scale: 1 }}
              exit={{ opacity: 0, x: "-50%", y: -4, scale: 0.98 }}
              transition={{ delay: 0.1, duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <BettingPanel status={status} onPlaceBet={onReset} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
