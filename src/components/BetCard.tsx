import { BarChart3, CalendarDays, MonitorPlay } from "lucide-react";
import type { BetSlip, BetStatus } from "../types";

type BetCardProps = {
  bet: BetSlip;
  status: BetStatus;
};

export default function BetCard({ bet, status }: BetCardProps) {
  const accepted = status === "accepted";

  return (
    <article className="overflow-hidden rounded-[8px] bg-ink-850 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] ring-1 ring-white/6">
      <div className="flex items-center justify-between border-b border-stake-line/60 px-4 py-3">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.16em] text-stake-muted">
            Sportsbook
          </p>
          <p className="mt-0.5 text-sm font-bold text-white">{bet.placedAt}</p>
        </div>
        <span
          className={`rounded px-2.5 py-1 text-[11px] font-black uppercase tracking-[0.12em] ${
            accepted
              ? "bg-white/8 text-stake-muted"
              : "bg-stake-blue/15 text-stake-blue"
          }`}
        >
          {accepted ? "Accepted" : "Open"}
        </span>
      </div>

      <div>
        {bet.legs.map((leg) => (
          <div
            key={leg.id}
            className="border-b border-dashed border-[#17313f] px-4 py-4 last:border-b-0"
          >
            <div className="flex items-start gap-3">
              <SportIcon />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-5">
                  <h3 className="truncate text-[1.05rem] font-black leading-6 text-white">
                    {leg.event}
                  </h3>
                  <div className="flex shrink-0 items-center gap-3 text-stake-muted/85">
                    <MonitorPlay className="h-4 w-4" />
                    <BarChart3 className="h-4 w-4" />
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 text-sm font-bold text-stake-muted">
                  <CalendarDays className="h-4 w-4" />
                  {leg.startsAt}
                </div>

                <p className="mt-2 text-sm font-bold text-stake-muted">
                  {leg.market}
                </p>

                <div className="mt-2 flex items-end justify-between gap-5">
                  <p className="text-lg font-black text-white">{leg.selection}</p>
                  <p className="text-xl font-black text-white tabular-nums">
                    {leg.odds.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="px-4 py-5">
        <div className="mb-5 grid grid-cols-[1fr_auto_1fr] items-center gap-5">
          <div className="h-px bg-stake-line/90" />
          <StakeWordmark />
          <div className="h-px bg-stake-line/90" />
        </div>

        <div className="space-y-2.5 border-b border-stake-line/80 pb-5">
          <SummaryRow label="Odds" value={bet.totalOdds.toFixed(2)} accent />
          <SummaryRow label="Stake" value={bet.stake} flag />
          <SummaryRow label="Est. Payout" value={bet.estimatedPayout} flag />
          <SummaryRow label="Cashout" value={bet.cashout} flag />
        </div>

        <div className="mt-5 rounded-[8px] bg-[#3e6170]/70 px-4 py-4 text-center text-base font-black text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
          Cashout {bet.cashout} <NigeriaFlag />
        </div>
      </div>
    </article>
  );
}

function SportIcon() {
  return (
    <span
      className="mt-1 grid h-6 w-6 shrink-0 place-items-center text-stake-muted"
      aria-label="Soccer"
      role="img"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M12 2.25a9.75 9.75 0 1 0 0 19.5 9.75 9.75 0 0 0 0-19.5Zm3.38 3.15 1.94 1.2.43 2.28-1.58 1.4-2.22-.8-.58-2.34 2.01-1.74ZM8.62 5.4l2.01 1.74-.58 2.34-2.22.8-1.58-1.4.43-2.28 1.94-1.2Zm-3.1 9.64-1.1-2.16.86-2.2 2.22-.13 1.31 1.9-1.08 2.14-2.21.45Zm6.48 4.8-2.26-.98-.58-2.2L12 14.92l2.84 1.74-.58 2.2-2.26.98Zm6.48-4.8-2.21-.45-1.08-2.14 1.31-1.9 2.22.13.86 2.2-1.1 2.16Z" />
      </svg>
    </span>
  );
}

function SummaryRow({
  label,
  value,
  accent,
  flag,
}: {
  label: string;
  value: string;
  accent?: boolean;
  flag?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-base font-bold text-stake-muted">{label}</span>
      <span
        className={`text-lg font-black tabular-nums ${accent ? "text-stake-blue" : "text-white"}`}
      >
        {value} {flag ? <NigeriaFlag /> : null}
      </span>
    </div>
  );
}

export function StakeWordmark() {
  return (
    <span className="font-serif text-[2.55rem] font-black italic leading-none text-white">
      Stake
    </span>
  );
}

export function NigeriaFlag() {
  return (
    <span
      className="ml-1 inline-grid h-5 w-7 grid-cols-3 overflow-hidden rounded-[1px] align-[-3px] ring-1 ring-white/35"
      aria-label="Nigeria"
      role="img"
    >
      <span className="bg-[#14995f]" />
      <span className="bg-white" />
      <span className="bg-[#14995f]" />
    </span>
  );
}
