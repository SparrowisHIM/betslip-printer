export type BetStatus =
  | "idle"
  | "processing"
  | "accepted"
  | "printing"
  | "complete";

export type BetLeg = {
  id: string;
  sport: string;
  event: string;
  startsAt: string;
  market: string;
  selection: string;
  odds: number;
  live?: boolean;
};

export type BetSlip = {
  id: string;
  status: "open" | "accepted";
  placedAt: string;
  legs: BetLeg[];
  totalOdds: number;
  stake: string;
  estimatedPayout: string;
  cashout: string;
};
