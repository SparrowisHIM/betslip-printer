import { AnimatePresence, motion } from "framer-motion";
import BettingPanel from "./BettingPanel";
import PrintedTicket from "./PrintedTicket";
import type { BetSlip, BetStatus } from "../types";

type TicketPrinterProps = {
  bet: BetSlip;
  status: BetStatus;
  onPlaceBet: () => void;
};

const loadedTicketHeight = 126;
const printedTicketHeight = 744;
const loadedTicketOffset = printedTicketHeight - loadedTicketHeight;
const ticketPrintDelay = 0.12;
const ticketPrintDuration = 4.45;
const printingTicketOffsetSteps = [
  -loadedTicketOffset,
  -loadedTicketOffset + 18,
  -390,
  -250,
  -96,
  8,
  0,
];
const printingTicketTimes = [0, 0.12, 0.48, 0.74, 0.92, 0.97, 1];

const ledLabels: Record<BetStatus, string> = {
  idle: "MULTI BET",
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
  const idle = status === "idle";
  const ticketVisible = true;
  const ledLabel = ledLabels[status];
  const ledPulse = accepted || complete;

  return (
    <section className="relative mx-auto flex h-[min(860px,calc(100svh-0.75rem))] min-h-[760px] items-start justify-center overflow-visible pt-0 max-[760px]:min-h-[720px]">
      <motion.div
        className="pointer-events-none absolute left-1/2 top-16 h-28 w-[22rem] -translate-x-1/2 rounded-full bg-stake-cyan/8 blur-3xl"
        animate={{
          opacity: printing ? 0.46 : active ? 0.32 : 0.17,
          scale: printing ? 1.02 : 1,
          x: "-50%",
        }}
        transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
      />

      <div className="relative w-full max-w-[440px] origin-top scale-[1.08] max-[760px]:scale-[0.96]">
        <motion.div
          className="pointer-events-none absolute left-1/2 top-[88px] z-0 h-10 w-[58%] -translate-x-1/2 rounded-full bg-black/28 blur-xl"
          initial={false}
          animate={{
            opacity: printing || complete ? (printing ? 0.24 : 0.16) : 0.08,
            x: "-50%",
            y: printing ? [34, 86, 178, 286] : complete ? 286 : 34,
            scaleX: printing ? [0.66, 0.78, 0.94, 1.06] : complete ? 1.06 : 0.66,
            scaleY: printing ? [0.46, 0.6, 0.76, 0.9] : complete ? 0.9 : 0.46,
          }}
          transition={
            ticketVisible
              ? {
                  delay: printing ? ticketPrintDelay : 0,
                  duration: printing ? ticketPrintDuration : 0.52,
                  ease: [0.33, 1, 0.68, 1],
                }
              : { duration: 0.2 }
          }
        />

        <motion.div
          className="relative z-30 mx-auto h-[112px] w-[96%] overflow-visible"
          animate={{
            y: complete ? [0.55, -0.18, 0] : printing ? [0, -1, 1, 0] : 0,
            scaleX: complete
              ? [1, 0.999, 1]
              : printing
                ? [1, 1.002, 0.999, 1]
                : 1,
          }}
          transition={{
            y: {
              duration: complete ? 0.46 : 0.74,
              repeat: printing ? 4 : 0,
              ease: complete ? [0.22, 1, 0.36, 1] : "easeInOut",
            },
            scaleX: {
              duration: complete ? 0.46 : 0.74,
              repeat: printing ? 4 : 0,
              ease: complete ? [0.22, 1, 0.36, 1] : "easeInOut",
            },
          }}
          aria-label="Ticket printer module"
        >
          <div className="absolute inset-x-0 top-0 z-10 h-[102px] rounded-[20px] border border-cyan-50/7 bg-[radial-gradient(circle_at_50%_0%,rgba(196,237,244,0.16),transparent_38%),linear-gradient(180deg,#416e79_0%,#254a56_48%,#0d2631_100%)] shadow-[0_20px_48px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-14px_22px_rgba(0,0,0,0.29)]" />
          <div className="absolute inset-x-8 top-[3px] z-20 h-px bg-white/14" />
          <div className="absolute inset-x-9 top-[36px] z-20 h-8 rounded-full bg-cyan-100/4 blur-xl" />
          <div className="absolute inset-x-8 bottom-[16px] z-20 h-px bg-cyan-100/7" />
          <div className="absolute inset-x-12 bottom-[7px] z-20 h-3 rounded-full bg-black/10 blur-sm" />

          <div className="absolute inset-x-8 top-[19px] z-20 flex items-center justify-between">
            <div className="h-1.5 w-14 rounded-full bg-white/8 shadow-inner" />
            <motion.div
              className="absolute left-1/2 top-[-10px] flex h-[34px] w-[174px] -translate-x-1/2 items-center justify-center overflow-hidden rounded-[8px] border border-cyan-100/16 bg-[#01070b] shadow-[0_6px_12px_rgba(0,0,0,0.24),inset_0_3px_9px_rgba(0,0,0,0.92),inset_0_-1px_0_rgba(255,255,255,0.07)]"
              animate={{
                borderColor: accepted || complete
                  ? "rgba(132, 220, 184, 0.17)"
                  : processing
                    ? "rgba(126, 226, 240, 0.18)"
                  : printing
                    ? "rgba(126, 222, 166, 0.17)"
                    : "rgba(132, 206, 224, 0.12)",
                boxShadow: accepted
                  ? "0 6px 12px rgba(0,0,0,0.22), inset 0 3px 9px rgba(0,0,0,0.92), inset 0 -1px 0 rgba(255,255,255,0.06), 0 0 9px rgba(124,255,184,0.075)"
                  : complete
                    ? "0 6px 12px rgba(0,0,0,0.22), inset 0 3px 9px rgba(0,0,0,0.92), inset 0 -1px 0 rgba(255,255,255,0.055), 0 0 7px rgba(124,255,184,0.05)"
                  : processing
                    ? "0 6px 12px rgba(0,0,0,0.22), inset 0 3px 9px rgba(0,0,0,0.92), inset 0 -1px 0 rgba(255,255,255,0.055), 0 0 8px rgba(105,226,240,0.065)"
                  : printing
                    ? "0 6px 12px rgba(0,0,0,0.22), inset 0 3px 9px rgba(0,0,0,0.92), inset 0 -1px 0 rgba(255,255,255,0.055), 0 0 8px rgba(74,255,163,0.06)"
                    : "0 6px 12px rgba(0,0,0,0.22), inset 0 3px 9px rgba(0,0,0,0.92), inset 0 -1px 0 rgba(255,255,255,0.05), 0 0 5px rgba(105,214,238,0.03)",
              }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
              aria-label={`Printer display: ${ledLabel}`}
            >
              <motion.div
                className="pointer-events-none absolute inset-0 z-0"
                animate={{
                  background: processing
                    ? "linear-gradient(180deg,rgba(126,226,240,0.06),transparent 42%,rgba(0,0,0,0.3)),repeating-linear-gradient(180deg,transparent 0,transparent 2px,rgba(126,226,240,0.034) 3px),repeating-linear-gradient(90deg,transparent 0,transparent 7px,rgba(126,226,240,0.022) 8px)"
                    : printing
                      ? "linear-gradient(180deg,rgba(142,255,190,0.052),transparent 42%,rgba(0,0,0,0.3)),repeating-linear-gradient(180deg,transparent 0,transparent 2px,rgba(134,255,190,0.032) 3px),repeating-linear-gradient(90deg,transparent 0,transparent 7px,rgba(134,255,190,0.02) 8px)"
                    : idle
                      ? "linear-gradient(180deg,rgba(105,214,238,0.045),transparent 42%,rgba(0,0,0,0.3)),repeating-linear-gradient(180deg,transparent 0,transparent 2px,rgba(105,214,238,0.026) 3px),repeating-linear-gradient(90deg,transparent 0,transparent 7px,rgba(105,214,238,0.018) 8px)"
                      : "linear-gradient(180deg,rgba(171,255,205,0.046),transparent 42%,rgba(0,0,0,0.3)),repeating-linear-gradient(180deg,transparent 0,transparent 2px,rgba(134,255,190,0.028) 3px),repeating-linear-gradient(90deg,transparent 0,transparent 7px,rgba(134,255,190,0.02) 8px)",
                }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="pointer-events-none absolute inset-x-1 top-0 z-10 h-px bg-white/10" />
              {printing ? (
                <motion.div
                  className="pointer-events-none absolute inset-y-[3px] -left-6 z-30 w-6 bg-[linear-gradient(90deg,transparent_0%,rgba(126,222,166,0.1)_30%,rgba(205,255,224,0.28)_50%,rgba(126,222,166,0.1)_70%,transparent_100%)] blur-[0.3px]"
                  animate={{ x: [-8, 196], opacity: [0, 0.82, 0.68, 0] }}
                  transition={{
                    delay: 0,
                    duration: 0.84,
                    ease: [0.4, 0, 0.2, 1],
                    repeat: Infinity,
                    repeatDelay: 0.16,
                  }}
                />
              ) : null}
              {printing ? (
                <motion.div
                  className="pointer-events-none absolute inset-x-2 top-1 z-30 h-px bg-[linear-gradient(90deg,transparent_0%,rgba(142,255,190,0.2)_34%,rgba(218,255,232,0.34)_50%,rgba(142,255,190,0.2)_66%,transparent_100%)]"
                  animate={{ opacity: [0.07, 0.26, 0.09], y: [0, 22] }}
                  transition={{
                    delay: 0.04,
                    duration: 0.7,
                    ease: [0.4, 0, 0.2, 1],
                    repeat: Infinity,
                    repeatDelay: 0.3,
                  }}
                />
              ) : null}
              {printing ? (
                <motion.div
                  className="pointer-events-none absolute inset-x-4 bottom-[5px] z-10 h-px bg-[linear-gradient(90deg,transparent,rgba(126,222,166,0.16),transparent)]"
                  animate={{ scaleX: [0.22, 0.86, 0.34], opacity: [0.05, 0.15, 0.06] }}
                  transition={{
                    delay: 0.08,
                    duration: 0.82,
                    ease: [0.33, 1, 0.68, 1],
                    repeat: Infinity,
                    repeatDelay: 0.24,
                  }}
                />
              ) : null}
              {ledPulse ? (
                <motion.div
                  key={`led-pulse-${status}`}
                  className={
                    accepted
                      ? "pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_50%_50%,rgba(140,234,181,0.14),transparent_64%)]"
                      : "pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_50%_50%,rgba(132,224,168,0.095),transparent_66%)]"
                  }
                  initial={{ opacity: 0, scaleX: accepted ? 0.76 : 0.72, scaleY: 0.78 }}
                  animate={{
                    opacity: accepted ? [0, 0.82, 0] : [0, 0.56, 0],
                    scaleX: accepted ? [0.76, 1.08, 1.16] : [0.82, 1, 1.06],
                    scaleY: accepted ? [0.78, 1.02, 1.08] : [0.9, 1, 1.02],
                  }}
                  transition={{
                    duration: accepted ? 0.54 : 0.66,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ) : null}
              <span className="relative z-20 grid min-w-[10.5ch] place-items-center text-center">
                <AnimatePresence initial={false} mode="sync">
                  <motion.span
                    key={ledLabel}
                    className="relative col-start-1 row-start-1 block justify-self-center text-[13px] font-black uppercase leading-none tracking-[0.16em] [font-family:'Courier_New',monospace]"
                    initial={{ opacity: 0, filter: "brightness(0.72)" }}
                    animate={{
                      opacity: accepted
                        ? [0.84, 1, 0.9]
                        : complete
                          ? [0.84, 0.92, 0.88]
                          : 0.9,
                      y: 0,
                      filter: accepted
                        ? ["brightness(0.92)", "brightness(1.2)", "brightness(1)"]
                        : complete
                          ? ["brightness(0.9)", "brightness(1.06)", "brightness(1)"]
                          : "brightness(1)",
                      color: accepted
                        ? [
                            "rgb(120, 210, 159)",
                            "rgb(178, 250, 207)",
                            "rgb(120, 210, 159)",
                          ]
                        : complete
                          ? "rgb(120, 210, 159)"
                        : processing
                          ? "rgb(92, 184, 196)"
                        : active
                          ? "rgb(114, 205, 151)"
                          : "rgb(76, 162, 178)",
                      textShadow: accepted
                        ? [
                            "0 0 3px rgba(74,255,163,0.26), 0 0 7px rgba(74,255,163,0.1)",
                            "0 0 4px rgba(124,255,184,0.42), 0 0 12px rgba(124,255,184,0.18)",
                            "0 0 3px rgba(74,255,163,0.26), 0 0 7px rgba(74,255,163,0.1)",
                          ]
                        : processing
                        ? "0 0 3px rgba(115,226,240,0.28), 0 0 8px rgba(115,226,240,0.1)"
                        : active
                        ? "0 0 3px rgba(74,255,163,0.26), 0 0 7px rgba(74,255,163,0.1)"
                        : "0 0 3px rgba(105,214,238,0.18), 0 0 6px rgba(105,214,238,0.07)",
                    }}
                    exit={{ opacity: 0, filter: "brightness(0.68)" }}
                    transition={{
                      duration: ledPulse ? (accepted ? 0.54 : 0.64) : 0.26,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {ledLabel}
                    {processing || idle ? (
                      <motion.span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 block bg-clip-text text-[13px] font-black uppercase leading-none tracking-[0.16em] text-transparent [font-family:'Courier_New',monospace] ${
                          processing
                            ? "bg-[linear-gradient(100deg,transparent_0%,transparent_28%,rgba(111,218,234,0.38)_39%,rgba(232,255,255,0.96)_50%,rgba(111,218,234,0.38)_61%,transparent_72%,transparent_100%)]"
                            : "bg-[linear-gradient(100deg,transparent_0%,transparent_30%,rgba(105,214,238,0.32)_40%,rgba(223,252,255,0.82)_50%,rgba(105,214,238,0.32)_60%,transparent_70%,transparent_100%)]"
                        }`}
                        initial={{ backgroundPosition: "160% 0%" }}
                        animate={{ backgroundPosition: ["160% 0%", "-60% 0%"] }}
                        transition={{
                          duration: idle ? 1.9 : 1.38,
                          ease: [0.45, 0, 0.55, 1],
                          repeat: Infinity,
                          repeatDelay: idle ? 0.32 : 0.12,
                        }}
                        style={{
                          backgroundSize: "255% 100%",
                          filter: processing
                            ? "drop-shadow(0 0 2px rgba(129, 230, 246, 0.2))"
                            : "drop-shadow(0 0 2px rgba(129, 230, 246, 0.18))",
                        }}
                      >
                        {ledLabel}
                      </motion.span>
                    ) : null}
                  </motion.span>
                </AnimatePresence>
              </span>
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

          <div className="absolute left-1/2 top-[58px] z-[25] h-[43px] w-[86%] -translate-x-1/2 rounded-[17px] bg-[radial-gradient(ellipse_at_50%_88%,rgba(0,3,7,0.98)_0%,rgba(2,9,14,0.96)_38%,rgba(11,33,42,0.84)_68%,rgba(28,73,85,0.5)_100%),linear-gradient(180deg,#1e4c58_0%,#071b24_44%,#010408_100%)] shadow-[inset_0_15px_20px_rgba(0,0,0,0.76),inset_0_-1px_0_rgba(255,255,255,0.08),inset_0_1px_0_rgba(199,245,255,0.075),0_1px_0_rgba(255,255,255,0.055)]" />
          <div className="absolute left-1/2 top-[60px] z-[26] h-px w-[77%] -translate-x-1/2 bg-cyan-100/10" />
          <div className="absolute left-1/2 top-[63px] z-[26] h-[18px] w-[79%] -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,rgba(164,221,231,0.055),rgba(0,0,0,0.22)_66%,transparent)] blur-[0.35px]" />
          <div className="absolute left-1/2 top-[77px] z-[31] h-[15px] w-[77%] -translate-x-1/2 rounded-t-[10px] bg-[linear-gradient(180deg,rgba(0,0,0,0.34),rgba(0,0,0,0.13)_54%,transparent)] blur-[0.2px]" />

          <motion.div
            className="absolute left-1/2 top-[84px] z-[35] h-[860px] w-[75%] -translate-x-1/2 overflow-hidden rounded-b-[6px]"
            initial={false}
            animate={{
              x: "-50%",
            }}
            transition={
              complete
                ? { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
                : printing
                ? {
                    delay: ticketPrintDelay,
                    duration: ticketPrintDuration,
                    ease: [0.33, 1, 0.68, 1],
                  }
                : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <motion.div
              className="origin-top"
              initial={false}
              animate={{
                y: complete
                  ? 0
                  : printing
                    ? printingTicketOffsetSteps
                    : -loadedTicketOffset,
                scaleY: 1,
              }}
              transition={{
                y: printing
                  ? {
                      delay: ticketPrintDelay,
                      duration: ticketPrintDuration,
                      times: printingTicketTimes,
                      ease: [0.33, 1, 0.68, 1],
                    }
                  : { duration: complete ? 0.18 : 0.18, ease: [0.33, 1, 0.68, 1] },
                scaleY: { duration: 0.18 },
              }}
            >
              <PrintedTicket bet={bet} />
            </motion.div>
          </motion.div>

          <div className="absolute left-1/2 top-[82px] z-[44] h-[7px] w-[84%] -translate-x-1/2 rounded-b-[7px] bg-[linear-gradient(180deg,#4c8793_0%,#285966_50%,#102b35_100%)] shadow-[0_1px_2px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(0,0,0,0.22)]" />
          <div className="pointer-events-none absolute left-1/2 top-[88px] z-50 h-[3px] w-[68%] -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,rgba(0,0,0,0.135),rgba(0,0,0,0.045)_66%,transparent)] blur-[0.32px]" />
          <div className="pointer-events-none absolute left-1/2 top-[83px] z-[51] h-px w-[70%] -translate-x-1/2 bg-cyan-50/16" />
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
