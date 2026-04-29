import type { BetSlip } from "../types";

export const mockBet: BetSlip = {
  id: "SPORT:568996894",
  status: "open",
  placedAt: "Sun, Apr 26 8:02 AM",
  totalOdds: 4.148725,
  stake: "NGN 1,000,000.00",
  estimatedPayout: "NGN 4,148,725.00",
  cashout: "NGN 1,000,000.00",
  legs: [
    {
      id: "leg-1",
      sport: "Soccer",
      event: "Genoa - Como",
      startsAt: "Sun, Apr 26 2:00 PM",
      market: "1x2",
      selection: "Como",
      odds: 1.75,
    },
    {
      id: "leg-2",
      sport: "Soccer",
      event: "Stuttgart - Werder Bremen",
      startsAt: "Sun, Apr 26 2:30 PM",
      market: "1x2",
      selection: "Stuttgart",
      odds: 1.57,
    },
    {
      id: "leg-3",
      sport: "Soccer",
      event: "Brentford - West Ham",
      startsAt: "Sat, May 02 3:00 PM",
      market: "1x2 (1up)",
      selection: "Brentford",
      odds: 1.51,
    },
  ],
};
