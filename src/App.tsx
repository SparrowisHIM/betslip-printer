import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import TicketPrinter from "./components/TicketPrinter";
import { mockBet } from "./data/mockBet";
import type { BetStatus } from "./types";

const PROCESSING_DURATION_MS = 850;
const ACCEPTED_DURATION_MS = 720;
const PRINTING_DURATION_MS = 5020;

export default function App() {
  const [status, setStatus] = useState<BetStatus>("idle");

  useEffect(() => {
    if (status === "processing") {
      const timer = window.setTimeout(
        () => setStatus("accepted"),
        PROCESSING_DURATION_MS,
      );
      return () => window.clearTimeout(timer);
    }

    if (status === "accepted") {
      const timer = window.setTimeout(
        () => setStatus("printing"),
        ACCEPTED_DURATION_MS,
      );
      return () => window.clearTimeout(timer);
    }

    if (status === "printing") {
      const timer = window.setTimeout(
        () => setStatus("complete"),
        PRINTING_DURATION_MS,
      );
      return () => window.clearTimeout(timer);
    }
  }, [status]);

  const placeBet = () => {
    if (status === "idle") {
      setStatus("processing");
      return;
    }

    if (status === "complete") {
      setStatus("idle");
    }
  };

  return (
    <main className="h-screen overflow-hidden bg-ink-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_4%,oklch(0.79_0.14_214_/_0.16),transparent_34%),radial-gradient(circle_at_18%_72%,oklch(0.36_0.045_218_/_0.35),transparent_34%),linear-gradient(180deg,oklch(0.18_0.028_232),oklch(0.125_0.022_235))]" />
      <div className="absolute inset-x-0 top-0 h-px bg-cyan-100/20" />

      <div className="fixed left-4 top-4 z-40 sm:left-6 sm:top-5">
        <p className="text-[8px] font-black uppercase tracking-[0.2em] text-stake-muted/55">
          Sportsbook
        </p>
        <h1 className="mt-0.5 font-serif text-xl font-black italic leading-none text-white/70">
          Stake
        </h1>
      </div>

      <section className="relative mx-auto flex h-screen w-full max-w-6xl items-center justify-center px-4 py-5 sm:px-8">
        <motion.div
          className="flex w-full flex-col items-center"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="w-full max-w-[600px]">
            <TicketPrinter
              status={status}
              bet={mockBet}
              onPlaceBet={placeBet}
            />
          </div>
        </motion.div>
      </section>
    </main>
  );
}
