# Betslip Printer Handoff

## Current State

This is a premium Stake-inspired betslip printer prototype. The final interaction is centered on a physical printer mouth holding a partially fed betslip. The ticket is already visible at rest, then the same slip continues feeding downward when the user places the bet.

The printer LED owns the state storytelling. The ticket stays realistic and calm.

## Interaction Sequence

State is defined in `src/types.ts` and timed in `src/App.tsx`.

1. `idle`
   - LED label: `MULTI BET`
   - The slip is partially fed out at rest.
   - The LED has a slow, subtle shimmer.
2. `processing`
   - LED label: `PROCESSING`
   - A visible but restrained text shimmer suggests thinking/calculation.
3. `accepted`
   - LED label: `ACCEPTED`
   - One short confirmation pulse, then it transitions onward.
4. `printing`
   - LED label: `PRINTING`
   - Mechanical panel scan plays while the ticket feeds.
5. `complete`
   - LED label: `COMPLETE`
   - One soft final pulse, then stable/static.
   - The printer/ticket settle into the final state.

Current timings:

- `PROCESSING_DURATION_MS = 850`
- `ACCEPTED_DURATION_MS = 720`
- `PRINTING_DURATION_MS = 5020`

## Important Constraints

- Keep one printer, one LED display, one ticket element, and one button.
- Do not duplicate the ticket for final/rest states.
- Do not use opacity fade as the primary ticket reveal.
- Preserve the partially fed rest state.
- Preserve the LED-on-printer state storytelling.
- Do not add status chips, toast messages, success banners, or ticket state badges.
- Keep the ticket content calm: detailed bet legs, odds, summary, and understated footer only.
- Keep the printer and ticket outer proportions unless explicitly asked to change them.

## Key Files

- `src/App.tsx`
  - Owns the state transition timers.
- `src/components/TicketPrinter.tsx`
  - Printer body, LED display, mouth anatomy, contact shadow, ticket reveal animation, and betting panel placement.
- `src/components/PrintedTicket.tsx`
  - Printed betslip design, typography, summary rows, Nigerian flag marker, supplied bet-leg SVG icons, footer, and material treatment.
- `src/styles.css`
  - Global CSS and the real masked serrated ticket edge.
- `src/data/mockBet.ts`
  - Mock bet data shown on the ticket.
- `src/components/PlaceBetButton.tsx`
  - Button state labels and disabled behavior.
- `src/components/BettingPanel.tsx`
  - Lightweight wrapper around the action button.

## Visual Details To Preserve

- Printer mouth should feel like a recessed exit channel, not a flat black bar.
- Only a small top portion of the ticket should feel tucked into the printer mouth.
- The body of the ticket should remain readable and free once printed.
- The LED should feel embedded, not like a floating web UI.
- `PROCESSING` and `MULTI BET` use text shimmer; `PRINTING` uses panel scan.
- `ACCEPTED` and `COMPLETE` pulse once only.
- The serration is part of the ticket silhouette via CSS mask, not a dashed line or decorative overlay.
- The bet-leg icons use custom SVGs supplied during the design pass.

## Public Repo Notes

This is an unofficial visual prototype for design/interaction exploration. It is not affiliated with or endorsed by Stake.

No license has been added. If the repo is intended for reuse beyond viewing and learning, add an explicit license.

## Validation

Run:

```powershell
npm.cmd run build
```

The build should complete with TypeScript and Vite.
