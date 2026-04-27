import { BarChart3, Check, MonitorPlay } from "lucide-react";
import { NigeriaFlag } from "./BetCard";
import type { BetSlip, BetStatus } from "../types";

type PrintedTicketProps = {
  bet: BetSlip;
  status: BetStatus;
};

export default function PrintedTicket({ bet, status }: PrintedTicketProps) {
  const accepted = status === "accepted";

  return (
    <article
      className="relative h-[492px] overflow-hidden rounded-b-[7px] border-x border-white/8 bg-[#142f3c] text-white shadow-[0_24px_58px_rgba(0,0,0,0.46)]"
      aria-label="Physical dark Stake betting ticket"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.052),transparent_18%),radial-gradient(circle_at_50%_0%,oklch(0.78_0.105_238_/_0.1),transparent_42%)]" />
      <div className="absolute inset-y-0 left-0 w-px bg-white/8" />
      <div className="absolute inset-y-0 right-0 w-px bg-black/25" />
      <div className="absolute inset-x-0 top-0 h-px bg-white/10" />
      <div className="relative px-4 pb-6 pt-3">
        <div className="mb-2 flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stake-muted">
              Multi Bet
            </p>
            <p className="mt-1 text-[11px] font-black text-white">{bet.id}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded bg-white/8 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-stake-muted">
            3 Legs
          </span>
        </div>

        <div className="space-y-0">
          {bet.legs.map((leg) => (
            <div
              key={leg.id}
              className="border-b border-dashed border-[#315466]/75 py-1 first:border-t"
            >
              <div className="flex items-start gap-2.5">
                <TicketSportIcon />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="truncate text-[12.5px] font-black leading-4 text-white">
                      {leg.event}
                    </h3>
                    <div className="flex shrink-0 items-center gap-2 text-stake-muted/80">
                      <MonitorPlay className="h-3 w-3" />
                      <BarChart3 className="h-3 w-3" />
                    </div>
                  </div>
                  <p className="text-[10px] font-bold leading-3 text-stake-muted">
                    {leg.startsAt}
                  </p>
                  <p className="text-[10px] font-bold leading-3 text-stake-muted">
                    {leg.market}
                  </p>
                  <div className="mt-0.5 grid grid-cols-[minmax(0,1fr)_4.5rem] items-end gap-4">
                    <p className="truncate text-[12.5px] font-black leading-4 text-white">
                      {leg.selection}
                    </p>
                    <p className="text-right text-sm font-black tabular-nums leading-4 text-white">
                      {leg.odds.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="my-2 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <div className="h-px bg-stake-line/90" />
          <span className="font-serif text-[1.45rem] font-black italic leading-none text-white">
            Stake
          </span>
          <div className="h-px bg-stake-line/90" />
        </div>

        <div className="space-y-0.5 border-b border-stake-line/75 pb-2">
          <TicketSummaryRow label="Odds" value={bet.totalOdds.toFixed(2)} accent />
          <TicketSummaryRow label="Stake" value={bet.stake} flag />
          <TicketSummaryRow
            label="Est. Payout"
            value={bet.estimatedPayout}
            flag
            emphasis={accepted}
          />
          <TicketSummaryRow label="Cashout" value={bet.cashout} flag />
        </div>

        <div
          className={`mt-2 flex items-center justify-center gap-2 rounded-[8px] px-3 py-2 text-center text-[12.5px] font-black shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ${
            accepted
              ? "bg-emerald-400/12 text-emerald-100 ring-1 ring-emerald-300/15"
              : "bg-[#3d6170]/58 text-white/88"
          }`}
        >
          {accepted ? (
            <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-300/16 ring-1 ring-emerald-200/25">
              <Check className="h-3.5 w-3.5" />
            </span>
          ) : null}
          {accepted ? "Bet Accepted" : "Awaiting Confirmation"}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-5 bg-[linear-gradient(135deg,transparent_8px,#142f3c_0),linear-gradient(225deg,transparent_8px,#142f3c_0)] bg-[length:16px_16px] bg-bottom" />
      <div className="absolute inset-x-0 bottom-[16px] h-px bg-white/7" />
    </article>
  );
}

function TicketSummaryRow({
  label,
  value,
  accent,
  flag,
  emphasis,
}: {
  label: string;
  value: string;
  accent?: boolean;
  flag?: boolean;
  emphasis?: boolean;
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-5">
      <span className="text-[12px] font-bold text-stake-muted">{label}</span>
      <span
        className={`text-right font-black tabular-nums ${
          emphasis
            ? "text-[14px] text-stake-blue"
            : `text-[12px] ${accent ? "text-stake-blue" : "text-white"}`
        }`}
      >
        {value} {flag ? <NigeriaFlag /> : null}
      </span>
    </div>
  );
}

function TicketSportIcon() {
  return (
    <span
      className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center text-stake-muted"
      aria-label="Soccer"
      role="img"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <path d="M12 2.25a9.75 9.75 0 1 0 0 19.5 9.75 9.75 0 0 0 0-19.5Zm3.38 3.15 1.94 1.2.43 2.28-1.58 1.4-2.22-.8-.58-2.34 2.01-1.74ZM8.62 5.4l2.01 1.74-.58 2.34-2.22.8-1.58-1.4.43-2.28 1.94-1.2Zm-3.1 9.64-1.1-2.16.86-2.2 2.22-.13 1.31 1.9-1.08 2.14-2.21.45Zm6.48 4.8-2.26-.98-.58-2.2L12 14.92l2.84 1.74-.58 2.2-2.26.98Zm6.48-4.8-2.21-.45-1.08-2.14 1.31-1.9 2.22.13.86 2.2-1.1 2.16Z" />
      </svg>
    </span>
  );
}
