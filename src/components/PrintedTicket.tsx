import type { BetSlip } from "../types";

type PrintedTicketProps = {
  bet: BetSlip;
};

export default function PrintedTicket({ bet }: PrintedTicketProps) {
  return (
    <article
      className="printed-ticket-edge relative isolate overflow-visible rounded-b-[8px] bg-[#203d49] text-white antialiased shadow-[0_18px_32px_rgba(0,0,0,0.27),0_4px_10px_rgba(0,0,0,0.11),inset_0_-18px_26px_rgba(0,0,0,0.052)]"
      aria-label="Printed Stake betting ticket"
    >
      <div className="pointer-events-none absolute inset-0 rounded-b-[8px] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),transparent_14%,rgba(0,0,0,0.072)_100%),radial-gradient(ellipse_at_50%_0%,rgba(181,226,238,0.08),transparent_48%),linear-gradient(90deg,rgba(0,0,0,0.065),transparent_10%,transparent_88%,rgba(0,0,0,0.105))]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#9bc1cc]/38" />
      <div className="pointer-events-none absolute inset-x-3 bottom-2 h-10 rounded-full bg-black/7 blur-xl" />

      <div className="relative flex flex-col px-4 pb-[5.125rem] pt-[1.0625rem]">
        <div className="mb-[0.8125rem] flex items-start justify-between gap-5 border-b border-dashed border-[#112d36]/90 pb-[0.8125rem]">
          <div>
            <p className="text-[9.5px] font-black uppercase tracking-[0.22em] text-[#a8c1cb]">
              Multi Bet
            </p>
            <p className="mt-1.5 text-[11px] font-black leading-none text-white/95">
              {bet.id}
            </p>
          </div>
          <span className="pt-0.5 text-right text-[9.5px] font-black uppercase tracking-[0.18em] text-[#a8c1cb]">
            {bet.legs.length} Legs
          </span>
        </div>

        <div>
          {bet.legs.map((leg) => (
            <div
              key={leg.id}
              className="border-b border-dashed border-[#112d36]/90 py-[0.8125rem]"
            >
              <div className="grid grid-cols-[16px_minmax(0,1fr)_3.25rem] gap-2.5">
                <TicketSportIcon />
                <div className="min-w-0">
                  <h3 className="truncate text-[14px] font-extrabold leading-[1.22] text-white">
                    {leg.event}
                  </h3>
                  <p className="mt-1.5 text-[10px] font-semibold uppercase leading-[1.2] tracking-[0.04em] text-[#9fb9c4]">
                    {leg.startsAt}
                  </p>
                  <p className="mt-1 text-[10.5px] font-medium leading-[1.2] text-[#aec5ce]">
                    {leg.market}
                  </p>
                  <p className="mt-1.5 truncate text-[13px] font-extrabold leading-[1.2] text-white/96">
                    {leg.selection}
                  </p>
                </div>
                <div className="flex h-full flex-col items-end justify-between">
                  <div className="flex w-full translate-y-[1px] items-center justify-end gap-1.5 text-[#c3d3d9]/82">
                    <ComputerPlayIcon />
                    <ChartIcon />
                  </div>
                  <p className="min-w-[2.75rem] rounded-[3px] bg-[#152f39]/42 px-1.5 py-1 text-right text-[13.5px] font-black tabular-nums leading-none text-[#eaf8fc] shadow-[inset_0_0_0_1px_rgba(139,190,205,0.11)] [font-variant-numeric:tabular-nums]">
                    {leg.odds.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="my-[0.9375rem] grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <div className="h-px bg-[#6f94a1]/72" />
          <span className="font-serif text-[1.8rem] font-black italic leading-none text-white/95 drop-shadow-[0_1px_0_rgba(0,0,0,0.16)]">
            Stake
          </span>
          <div className="h-px bg-[#6f94a1]/72" />
        </div>

        <div className="space-y-1.5 border-y border-[#6f94a1]/54 py-[0.9375rem]">
          <TicketSummaryRow label="Odds" value={bet.totalOdds.toFixed(2)} accent />
          <TicketSummaryRow label="Stake" value={bet.stake} flag />
          <TicketSummaryRow
            label="Est. Payout"
            value={bet.estimatedPayout}
            flag
          />
        </div>

        <div className="mt-5 flex items-center justify-between text-[8px] font-black uppercase tracking-[0.18em] text-[#86a6b1]">
          <span>Printed slip</span>
          <span>{bet.placedAt}</span>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-5 bottom-[-5px] h-3 rounded-full bg-black/16 blur-md" />
    </article>
  );
}

function TicketSummaryRow({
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
    <div className="grid grid-cols-[minmax(0,1fr)_9.25rem] items-baseline gap-4 py-[3px]">
      <span className="text-[11.5px] font-semibold uppercase leading-none tracking-[0.05em] text-[#9fb8c2]">
        {label}
      </span>
      <span
        className={`inline-flex items-center justify-end gap-[0.3125rem] whitespace-nowrap text-right text-[13.5px] font-black leading-none tabular-nums [font-variant-numeric:tabular-nums] ${
          accent ? "text-[#83d0ff]" : flag ? "text-white/96" : "text-white"
        }`}
      >
        <span>{value}</span>
        {flag ? <NigeriaFlag /> : null}
      </span>
    </div>
  );
}

function ComputerPlayIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M24 0V24H0V0H24Z" fill="currentColor" fillOpacity="0.01" />
      <path
        d="M10 17V20M14 17V20M16 20H8M4 4H20V17H4V4Z"
        stroke="currentColor"
        strokeLinecap="square"
      />
      <path
        d="M10 8.25L15 10.95L10 13.65V8.25Z"
        stroke="currentColor"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M24 0V24H0V0H24Z" fill="currentColor" fillOpacity="0.01" />
      <path
        d="M4 5V19H20M8 12V15M12 7V15M16 10V15"
        stroke="currentColor"
        strokeLinecap="square"
      />
    </svg>
  );
}

function TicketSportIcon() {
  return (
    <span
      className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#294c59]/44 text-[#b2cbd4] ring-1 ring-[#6f94a1]/18"
      aria-label="Soccer"
      role="img"
    >
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
        <path d="M24 0V24H0V0H24Z" fill="currentColor" fillOpacity="0.01" />
        <path d="M14.2042 15.0338V15.5338C14.4208 15.5338 14.6128 15.3943 14.6797 15.1883L14.2042 15.0338ZM9.79582 15.0338L9.32029 15.1883C9.38723 15.3943 9.57921 15.5338 9.79582 15.5338V15.0338ZM11.7061 8.65451L15.2726 11.2457L15.8604 10.4367L12.2939 7.84549L11.7061 8.65451ZM15.0909 10.6867L13.7287 14.8793L14.6797 15.1883L16.042 10.9957L15.0909 10.6867ZM14.2042 14.5338L9.79582 14.5338L9.79582 15.5338L14.2042 15.5338V14.5338ZM10.2713 14.8793L8.90908 10.6867L7.95802 10.9957L9.32029 15.1883L10.2713 14.8793ZM8.72745 11.2457L12.2939 8.65451L11.7061 7.84549L8.13966 10.4367L8.72745 11.2457ZM20.5 12C20.5 16.6944 16.6944 20.5 12 20.5V21.5C17.2467 21.5 21.5 17.2467 21.5 12H20.5ZM12 20.5C7.30558 20.5 3.5 16.6944 3.5 12H2.5C2.5 17.2467 6.75329 21.5 12 21.5V20.5ZM3.5 12C3.5 7.30558 7.30558 3.5 12 3.5V2.5C6.75329 2.5 2.5 6.75329 2.5 12H3.5ZM12 3.5C16.6944 3.5 20.5 7.30558 20.5 12H21.5C21.5 6.75329 17.2467 2.5 12 2.5V3.5ZM11.5 6L11.5 8.25L12.5 8.25L12.5 6L11.5 6ZM8.42561 4.02109L11.7061 6.40451L12.2939 5.59549L9.01339 3.21207L8.42561 4.02109ZM12.2939 6.40451L15.5744 4.02109L14.9866 3.21207L11.7061 5.59549L12.2939 6.40451ZM17.5518 9.67036L15.412 10.3657L15.721 11.3167L17.8609 10.6214L17.5518 9.67036ZM18.4838 6.13492L17.2308 9.99137L18.1819 10.3004L19.4349 6.44393L18.4838 6.13492ZM17.4124 10.5504L20.6929 12.9338L21.2807 12.1248L18.0002 9.74137L17.4124 10.5504ZM15.9312 16.5602L14.6093 14.7408L13.8003 15.3285L15.1222 17.148L15.9312 16.5602ZM19.5816 16.3541H15.5267V17.3541H19.5816V16.3541ZM15.0512 16.6996L13.7981 20.556L14.7492 20.8651L16.0022 17.0086L15.0512 16.6996ZM8.87779 17.148L10.1997 15.3286L9.39067 14.7408L8.06878 16.5603L8.87779 17.148ZM10.2019 20.5561L8.94881 16.6996L7.99776 17.0087L9.2508 20.8651L10.2019 20.5561ZM8.47329 16.3541H4.41837V17.3541H8.47329V16.3541ZM6.13916 10.6215L8.27906 11.3167L8.58804 10.3657L6.44814 9.67045L6.13916 10.6215ZM3.30704 12.9339L6.58754 10.5505L5.99975 9.74148L2.71925 12.1249L3.30704 12.9339ZM6.76917 9.99148L5.51614 6.13502L4.56508 6.44404L5.81812 10.3005L6.76917 9.99148Z" />
      </svg>
    </span>
  );
}

function NigeriaFlag() {
  return (
    <span
      className="inline-grid h-[0.8125rem] w-[1.125rem] shrink-0 grid-cols-3 overflow-hidden rounded-[1px] opacity-80 saturate-[0.9] shadow-[0_0_0_1px_rgba(255,255,255,0.18),0_1px_1px_rgba(0,0,0,0.12)]"
      aria-label="Nigeria"
      role="img"
    >
      <span className="bg-[#15895a]" />
      <span className="bg-white" />
      <span className="bg-[#15895a]" />
    </span>
  );
}
