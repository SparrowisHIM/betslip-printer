import type { BetSlip } from "../types";

export const mockBet: BetSlip = {
  id: "SPORT:568996894",
  status: "open",
  placedAt: "Sun, Apr 26 8:02 AM",
  totalOdds: 755.87,
  stake: "NGN 21.99",
  estimatedPayout: "NGN 16,621.56",
  cashout: "NGN 18.96",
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
